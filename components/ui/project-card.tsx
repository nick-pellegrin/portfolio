"use client";

import Link from "next/link";
import type { Project } from "@/app/projects";

const SCROLL_KEY = "home-scroll-y";

export function ProjectCard({ project }: { project: Project }) {
  const saveScroll = () => {
    try {
      sessionStorage.setItem(SCROLL_KEY, String(window.scrollY));
    } catch {}
  };

  return (
    <article className="group relative flex flex-col transition duration-200 hover:scale-[1.03]">
      <Link
        href={`/${project.slug}`}
        aria-label={project.title}
        onClick={saveScroll}
        className="absolute inset-0 z-10 rounded-3xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-500"
      />

      {/* Image: rounded square floating on the page surface. */}
      <div className="aspect-square w-full shrink-0 overflow-hidden rounded-xl bg-zinc-100 dark:bg-neutral-800">
        {project.image && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={project.image}
            alt=""
            aria-hidden
            className="h-full w-full object-cover"
          />
        )}
      </div>

      {/* Content sits directly on the page background — no card surface. */}
      <div className="flex flex-1 flex-col pt-3.5">
        <h3 className="text-base font-medium leading-snug tracking-tight text-zinc-900 dark:text-neutral-50">
          {project.title}
        </h3>
        <p className="mt-1.5 text-sm leading-6 text-zinc-600 dark:text-neutral-400">
          {project.description}
        </p>
        <ul className="mt-auto flex flex-wrap gap-2 pt-4">
          {project.tags.map((tag) => (
            <li
              key={tag}
              className="rounded-full border border-zinc-200 bg-white px-3 py-1 text-xs text-zinc-600 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-400"
            >
              {tag}
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}
