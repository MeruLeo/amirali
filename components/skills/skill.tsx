import { ReactNode } from "react";

export interface SkillProps {
  icon: ReactNode;
  title: string;
}

export const Skill = ({ icon, title }: SkillProps) => {
  return (
    <li className="bg-border p-2 rounded-2xl">
      <span>{icon}</span>
      <h5>{title}</h5>
    </li>
  );
};
