import { siteConfig } from "@/config/site";
import { title, subtitle, superTitle } from "@/components/primitives";
import Image from "next/image";
import { Button } from "@heroui/button";
import {
  BookOpen,
  Box,
  BriefcaseBusiness,
  CircuitBoard,
  Component,
  Download,
  Handshake,
  Lightbulb,
  LineSquiggle,
  Pen,
  PenBox,
  PencilRuler,
  PersonStanding,
  SquareChartGantt,
  User,
  Zap,
} from "lucide-react";
import { Position } from "@/components/position";
import { Spotlight } from "@/components/ui/spotlight-new";
import { Headline } from "@/components/titles/headline";
import { Section } from "@/components/titles/section";
import { SoftSkills } from "@/components/ui/softSkills";
import { Skills, skillsArray } from "@/components/skills/skills";

export default function Home() {
  return (
    <section className="flex flex-col items-center justify-center gap-4">
      {/* hero section */}
      <div className="flex flex-col text-center items-center justify-center">
        <Headline title="خالق وبسایت های مدرن" icon={<CircuitBoard />} />
        <header
          className={`${superTitle({ color: "foreground", size: "lg" })} font-osturi`}
        >
          امیرعلی الله وردی
        </header>
        <div className="flex items-center">
          <section className="flex flex-col gap-6">
            <h3 className={`${title({ size: "sm" })}`}>خلاصه ای از من</h3>
            <p className="w-52 text-secondary">
              برنامه نویس وبسایت با سابقه 3 ساله در فرانت اند و نمونه کار های
              واقعی ، و سابقه 1 ساله در بک اند.
            </p>
            <div className="flex gap-2 flex-col">
              <Button
                radius="full"
                variant="flat"
                className="bg-primary text-background"
                startContent={<Download />}
              >
                دانلود رزومه
              </Button>
              <Button
                radius="full"
                variant="faded"
                startContent={<BriefcaseBusiness />}
              >
                {" "}
                پروژه ها
              </Button>
            </div>
          </section>
          <section className="relative w-fit">
            <Image
              src="/imgs/hero.png"
              alt="Hero Image"
              width={400}
              height={400}
              className="relative z-10"
            />

            <div className="absolute bottom-0 left-0 w-full h-24 bg-gradient-to-t from-background via-background to-transparent z-20" />
            <div className="absolute left-0 top-0 w-24 h-full bg-gradient-to-r from-background via-background to-transparent z-20" />
            <div className="absolute right-0 top-0 w-24 h-full bg-gradient-to-l from-background via-background to-transparent z-20" />

            {/*<div className="bg-accent w-72 h-72 blur-xl absolute rounded-full top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />*/}
          </section>
          <section className="flex flex-col gap-6">
            <h3 className={`${title({ size: "sm" })}`}>حالت های من</h3>
            <ul className="flex flex-col gap-2">
              <Position title="فرانت اند" isActive />
              <Position title="بک اند" isActive={false} />
            </ul>
          </section>
        </div>
      </div>

      <div>
        <span className={`${title()} text-accent`}>
          ᛈᚢᛋᚴ ᛏᛟ ᛈᚱᛟᛞ, ᚠᛖᚨᚱ ᚾᛟᛏᚻᛁᚾᚷ
        </span>
        <p className="text-center text-secondary">
          به پروداکشن برو ، از چیزی نترس
        </p>
      </div>

      {/* about me */}
      <div className="flex flex-col text-center items-center justify-center">
        <SoftSkills />
        <Section
          headline={<Headline title="درباره من" icon={<User />} />}
          title="من کی هستم ؟"
          content="
          من امیرعلی‌ام، کسی که عاشق ترکیب خلاقیت و تکنولوژی‌ه. برام کدنویسی فقط نوشتن دستور نیست، یه جور طراحی و خلق کردنه؛ مثل وقتی رنگ و منطق کنار هم قرار می‌گیرن تا یه تجربه‌ی زنده بسازن.
با Next.js، React، Tailwind CSS، Express.js و MongoDB کار می‌کنم و از ساخت رابط‌های کاربری گرفته تا طراحی ساختار بک‌اند، دنبال خلق چیزایی‌ام که هم قشنگ باشن، هم درست کار کنن.
اینجا دنیای کوچیکی از مسیر یادگیری، پروژه‌ها و ایده‌هامه.
          "
        />
      </div>

      {/* skills */}
      <div className="flex flex-col text-center items-center justify-center">
        <Section
          headline={<Headline title="مهارت ها" icon={<Component />} />}
          title="من چیکارا میکنم ؟"
          content={skillsArray.map((skills, i) => (
            <Skills key={i} {...skills} />
          ))}
        />
      </div>
    </section>
  );
}
