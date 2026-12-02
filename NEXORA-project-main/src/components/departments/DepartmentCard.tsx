import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Department } from "@/lib/departments";

export default function DepartmentCard({ department, index = 0 }: { department: Department; index?: number }) {
  return (
    <Link href={`/departments/${department.slug}`} className={`department-card group department-card-${index % 3}`}>
      <div className="department-card-image">
        <Image src={department.image} alt={department.name} fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" className="object-cover transition-transform duration-700 group-hover:scale-[1.04]" />
        <div className="department-card-shade" />
        <span className="department-card-index">0{index + 1}</span>
        <span className="department-card-arrow"><ArrowUpRight size={18} /></span>
        <div className="department-card-copy">
          <span>{department.eyebrow}</span>
          <h3>{department.name}</h3>
          <p>{department.countLabel}</p>
        </div>
      </div>
    </Link>
  );
}
