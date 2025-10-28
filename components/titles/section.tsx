import { ReactNode } from "react";
import { title as titleClass } from "../primitives";

interface SectionProps {
  headline: ReactNode;
  title: string;
  content: ReactNode;
}

export const Section = ({ headline, title, content }: SectionProps) => {
  return (
    <section className="flex mt-32 flex-col justify-center items-center gap-4">
      <header>{headline}</header>
      <h3 className={`${titleClass({ color: "foreground", size: "lg" })}`}>
        {title}
      </h3>
      <div className="max-w-[25rem] p-4 rounded-4xl border border-border bg-thired">
        {content}
      </div>
    </section>
  );
};
