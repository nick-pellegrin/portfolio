"use client";

import { useState, type FormEvent } from "react";
import { ArrowRight } from "lucide-react";

export function HeroSection() {
  const [question, setQuestion] = useState("");

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    // TODO: wire this up to the "ask about me" LLM endpoint.
  }

  return (
    <section className="relative -mt-16 h-screen w-full">
      {/* Background image lives in <HeroBackground>, a fixed full-viewport layer
          rendered at the page root so it stays pinned while content scrolls. */}
      <div className="flex h-full w-full items-center justify-center px-6 pb-32">
        <div className="hero-card flex w-full max-w-xl flex-col items-start gap-6 rounded-3xl border border-white/20 bg-white/5 p-8 shadow-2xl backdrop-blur-md sm:p-10">
          <div className="flex flex-col gap-2">
            {/* <p className="text-base font-medium text-zinc-100 drop-shadow sm:text-lg">
              Hi, I&apos;m Nick
            </p> */}
            <h1 className="text-left text-[2rem] font-normal leading-tight tracking-[-0.04em] text-white drop-shadow-lg md:text-[4rem]">
              Building software systems
            </h1>
          </div>

          <form onSubmit={handleSubmit} className="w-full">
            <div className="relative w-full rounded-2xl border border-white/20 bg-white/5 backdrop-blur-md">
              <input
                type="text"
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
                placeholder="What technologies does Nick know?"
                aria-label="Ask a question about Nick"
                className="w-full rounded-2xl bg-transparent py-4 pl-5 pr-14 text-base text-white placeholder:text-zinc-300 focus:outline-none"
              />
              <button
                type="submit"
                aria-label="Ask"
                style={{ backgroundColor: "var(--primary-color)" }}
                className="absolute bottom-3 right-3 inline-flex h-9 w-9 items-center justify-center rounded-full text-white transition-opacity hover:opacity-90"
              >
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
