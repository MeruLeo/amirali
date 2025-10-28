import { Link } from "@heroui/link";
import { Snippet } from "@heroui/snippet";
import { Code } from "@heroui/code";
import { button as buttonStyles } from "@heroui/theme";

import { siteConfig } from "@/config/site";
import { title, subtitle, superTitle } from "@/components/primitives";
import { GithubIcon } from "@/components/icons";

export default function Home() {
  return (
    <section className="flex flex-col items-center justify-center gap-4">
      <div className="inline-block text-center justify-center">
        <span
          className={`${superTitle({ color: "foreground", size: "lg" })} font-osturi`}
        >
          {/*AMIRALI-ALLAHVERDI*/}
          امیرعلی الله وردی
        </span>
      </div>
    </section>
  );
}
