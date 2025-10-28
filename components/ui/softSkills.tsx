import {
  BookOpen,
  Handshake,
  Lightbulb,
  LineSquiggle,
  PencilRuler,
  SquareChartGantt,
} from "lucide-react";
import { ReactNode } from "react";

interface SoftSkillsProps {
  title: string;
  icon: ReactNode;
  side: "left" | "right";
  rotate: string;
  margin: string;
}

const SoftSkill = ({ title, icon, side, rotate, margin }: SoftSkillsProps) => {
  return (
    <li
      className={`bg-thired ${margin} ${rotate} border absolute ${side}-24 border-border pl-4 p-1 items-center rounded-full flex gap-2`}
    >
      <span className="bg-accent text-thired p-2 rounded-full">{icon}</span>
      <p className="text-secondary">{title}</p>
    </li>
  );
};

export const SoftSkills = () => {
  const softSkillsArray: SoftSkillsProps[] = [
    {
      title: "همیشه درحال یادگیری",
      icon: <BookOpen />,
      margin: "mb-56",
      rotate: "-rotate-12",
      side: "right",
    },
    {
      title: "عاشق ترکیب هنر و تکنولوژی",
      icon: <LineSquiggle />,
      margin: "",
      rotate: "rotate-3",
      side: "right",
    },
    {
      title: "دقت بالا در جزئیات طراحی و کدنویسی",
      icon: <PencilRuler />,
      margin: "mt-44",
      rotate: "rotate-12",
      side: "right",
    },
    {
      title: "منظم و مسئول در انجام پروژه ها",
      icon: <SquareChartGantt />,
      margin: "mb-56",
      rotate: "rotate-[24deg]",
      side: "left",
    },
    {
      title: "اهل تجربه و امتحان ایده های تازه",
      icon: <Lightbulb />,
      margin: "",
      rotate: "-rotate-3",
      side: "left",
    },
    {
      title: "متعهد به کیفیت و نتیجه نهایی",
      icon: <Handshake />,
      margin: "mt-44",
      rotate: "rotate-12",
      side: "left",
    },
  ];

  return (
    <>
      {softSkillsArray.map((softSkill, i) => (
        <SoftSkill key={i} {...softSkill} />
      ))}
    </>
  );
};
