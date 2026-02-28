"use client";

import { SpecialistAvatar } from "./specialist-avatar";

const specialists = [
  { name: "Анна М.", image: "https://i.pravatar.cc/150?u=anna", online: true, active: true },
  { name: "Игорь К.", image: "https://i.pravatar.cc/150?u=igor", online: false },
  { name: "Мария С.", image: "https://i.pravatar.cc/150?u=maria", online: true },
  { name: "Дмитрий П.", image: "https://i.pravatar.cc/150?u=dima", online: true },
  { name: "Елена В.", image: "https://i.pravatar.cc/150?u=elena", online: false },
  { name: "Ольга Н.", image: "https://i.pravatar.cc/150?u=olga", online: true },
];

export function SpecialistsRow() {
  return (
    <div className="flex overflow-x-auto pb-4 pt-2 gap-4 no-scrollbar scroll-smooth">
      <div className="pl-4 flex gap-4">
        {specialists.map((spec, i) => (
          <SpecialistAvatar key={i} {...spec} />
        ))}
      </div>
      <div className="min-w-[16px]" />
    </div>
  );
}
