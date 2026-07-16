import { FilteredGrid } from "@/components/sections/filtered-grid";
import { competitions, projects } from "@/app/projects";
import { HeroSection } from "@/components/sections/hero-section";
import { HeroBackground } from "@/components/sections/hero-background";
import { LogoMarquee } from "@/components/sections/logo-marquee";
import { HomeScrollRestore } from "@/components/ui/home-scroll-restore";
import { AccentHeading } from "@/components/ui/accent-heading";

export default function Home() {
  return (
    <>
      <HomeScrollRestore />
      <HeroBackground />
      <HeroSection />
      {/* <LogoMarquee /> */}

      {/* Opaque sheet: everything below the hero rides above the fixed
          background image (z-10) on a solid page background, so it scrolls up
          "on top of" the pinned hero image. The sheet's top edge sits at the
          hero's bottom, so the image fills the full first screen and the solid
          color isn't visible until you scroll. */}
      <div className="relative z-10 bg-[var(--background)]">
      {/* About sits on the main page background below the hero image. */}
      <section
        id="about"
        className="relative z-10 mx-auto w-full max-w-6xl scroll-mt-24 px-6 pt-24 sm:pt-32"
      >
        <div className="mb-6">
          <AccentHeading>A little about me</AccentHeading>
          {/* <p className="mt-2 text-sm text-zinc-600 dark:text-neutral-400">
            A little about me and what I work on.
          </p> */}
        </div>
        <div className="flex flex-col gap-8 sm:flex-row sm:items-start">
          <div className="max-w-2xl space-y-4 text-base leading-7 text-zinc-600 dark:text-neutral-400">
            <p>
              I'm a software engineer interested in building thoughtful, technically challenging applications. My interests
              span full-stack development, machine learning, and system design, with a focus on turning complex ideas into
              practical software.
            </p>
            <p>
              I enjoy working across disciplines, from designing user-facing experiences and backend systems to developing
              AI solutions. Outside of work, I spend time competing in machine learning competitions,
              where difficult problems, imperfect data, and open-ended solution spaces create opportunities for experimentation
              and creative problem-solving.
            </p>
            <p>
              Below are a few projects that reflect the kinds of problems I enjoy tackling.
            </p>
          </div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/Nick_Pokemon_Sprite.png"
            alt="Pixel-art sprite of Nick"
            width={125}
            height={190}
            className="mx-auto w-32 shrink-0 self-center sm:mx-0 sm:w-40"
            style={{ imageRendering: "pixelated" }}
          />
        </div>
      </section>

      <div className="mx-auto w-full max-w-6xl px-6">
        <FilteredGrid
          id="competitions"
          title="Competitions"
          description="" // "Public leaderboards and challenges I've entered."
          items={competitions}
        />

        <FilteredGrid
          id="projects"
          title="Projects"
          description="" // "A selection of things I've built."
          items={projects}
        />
        </div>
      </div>
    </>
  );
}
