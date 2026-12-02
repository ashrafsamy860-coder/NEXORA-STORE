import { NextResponse } from "next/server";
import { z } from "zod";
import { Prisma } from "@prisma/client";
import { prisma } from "@/lib/prisma";

export const runtime = "nodejs";

const orderSchema = z.object({
  customer: z.object({
    name: z.string().trim().min(2).max(80),
    email: z.string().trim().email().max(120),
    phone: z.string().trim().min(7).max(24),
    address: z.string().trim().min(8).max(300),
  }),
  items: z.array(z.object({
    productId: z.number().int().positive(),
    quantity: z.number().int().min(1).max(20),
  })).min(1).max(50),
}).strict();

const money = (value: number) => new Prisma.Decimal(value.toFixed(2));

export async function POST(request: Request) {
  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON request." }, { status: 400 });
  }

  const parsed = orderSchema.safeParse(payload);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Please check the customer and cart details.", details: parsed.error.flatten() },
      { status: 422 },
    );
  }

  try {
    const quantities = new Map<number, number>();
    for (const item of parsed.data.items) {
      quantities.set(item.productId, (quantities.get(item.productId) ?? 0) + item.quantity);
    }

    const ids = [...quantities.keys()];
    const products = await prisma.product.findMany({
      where: { id: { in: ids }, isActive: true },
    });
    if (products.length !== ids.length) {
      return NextResponse.json({ error: "One or more products are unavailable. Refresh your cart." }, { status: 409 });
    }

    const productById = new Map(products.map((product) => [product.id, product]));
    let subtotal = 0;
    const orderItems = ids.map((productId) => {
      const product = productById.get(productId)!;
      const quantity = quantities.get(productId)!;
      if (product.stock < quantity) throw new Error(`INSUFFICIENT_STOCK:${product.title}`);
      const unitPrice = Number(product.price) * (1 - Number(product.discountPercentage) / 100);
      const lineTotal = Number((unitPrice * quantity).toFixed(2));
      subtotal += lineTotal;
      return {
        productId,
        titleSnapshot: product.title,
        thumbnailSnapshot: product.thumbnail,
        unitPrice: money(unitPrice),
        quantity,
        lineTotal: money(lineTotal),
      };
    });

    subtotal = Number(subtotal.toFixed(2));
    const shipping = subtotal === 0 || subtotal >= 100 ? 0 : 7.5;
    const total = Number((subtotal + shipping).toFixed(2));
    const orderNumber = `NX-${Date.now().toString(36).toUpperCase()}`;

    const order = await prisma.$transaction(async (tx) => {
      for (const item of orderItems) {
        const updated = await tx.product.updateMany({
          where: { id: item.productId, isActive: true, stock: { gte: item.quantity } },
          data: { stock: { decrement: item.quantity } },
        });
        if (updated.count !== 1) throw new Error(`INSUFFICIENT_STOCK:${item.titleSnapshot}`);
      }
      return tx.order.create({
        data: {
          orderNumber,
          customerName: parsed.data.customer.name,
          customerEmail: parsed.data.customer.email.toLowerCase(),
          customerPhone: parsed.data.customer.phone,
          shippingAddress: parsed.data.customer.address,
          subtotal: money(subtotal),
          shipping: money(shipping),
          total: money(total),
          items: { create: orderItems },
        },
        select: { orderNumber: true, status: true, total: true, createdAt: true },
      });
    });

    return NextResponse.json({
      orderNumber: order.orderNumber,
      status: order.status,
      total: Number(order.total),
      createdAt: order.createdAt,
      message: "Order created. Payment is not configured yet.",
    }, { status: 201 });
  } catch (error) {
    if (error instanceof Error && error.message.startsWith("INSUFFICIENT_STOCK:")) {
      return NextResponse.json({ error: error.message.split(":")[1] + " does not have enough stock." }, { status: 409 });
    }
    console.error("Order creation failed:", error);
    return NextResponse.json({ error: "We couldn't create your order. Please try again." }, { status: 500 });
  }
}
