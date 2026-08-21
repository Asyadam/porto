import Badge from "../common/badge";
import Button from "../common/button";
import Card from "../common/card";
import Reveal from "../common/Reveal";
import Container from "../layout/Container";
import { FaGithub, FaLinkedin, FaReact } from "react-icons/fa";
import { SiGo, SiLaravel } from "react-icons/si";
import { Folder, Briefcase, Code2 } from "lucide-react";
import profilePlaceholder from "../../assets/profile-placeholder.webp";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-[calc(100svh-4.5rem)] flex-col justify-center overflow-hidden py-4 sm:py-6 lg:min-h-[calc(100vh-5rem)] lg:py-6"
    >
      {/* Background Decoration */}
      <div className="pointer-events-none absolute -left-10 -top-10 h-40 w-40 animate-float rounded-full bg-pink-400 opacity-80" />

      <div
        className="pointer-events-none absolute left-8 top-28 h-20 w-20 animate-spin-slow opacity-30"
        style={{
          backgroundImage:
            "radial-gradient(circle, black 1.5px, transparent 1.5px)",
          backgroundSize: "14px 14px",
        }}
      />

      <div
        className="pointer-events-none absolute right-12 bottom-16 hidden h-20 w-20 animate-spin-slow opacity-30 lg:block"
        style={{
          backgroundImage:
            "radial-gradient(circle, black 1.5px, transparent 1.5px)",
          backgroundSize: "14px 14px",
        }}
      />

      <svg
        viewBox="0 0 100 40"
        className="pointer-events-none absolute right-8 top-12 hidden h-9 w-20 rotate-6 animate-float-delay lg:block"
      >
        <path
          d="M0 25 L20 10 L40 35 L60 10 L80 35 L100 20"
          stroke="black"
          strokeWidth="8"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M0 25 L20 10 L40 35 L60 10 L80 35 L100 20"
          stroke="#ffd93d"
          strokeWidth="4"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>

      <div className="pointer-events-none absolute -bottom-16 -right-16 h-48 w-48 animate-float-delay rounded-full bg-sky-400 opacity-80" />

      <Container className="relative z-10 flex flex-1 flex-col justify-center py-6 lg:py-10">
        <div className="relative z-10 grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          {/* LEFT */}

          <Reveal direction="left" className="relative z-10">
            <div className="mb-6 inline-flex rounded-full border-4 border-black bg-green-300 px-5 py-2 text-sm font-black text-black shadow-[5px_5px_0_black] animate-pulse-soft sm:text-base">
              👋 Available for Work
            </div>

            <h1 className="font-['Space_Grotesk'] text-5xl font-black leading-none text-black dark:text-white md:text-6xl lg:text-7xl">
              Hi, I'm
            </h1>

            <h1 className="relative mt-2 block font-['Space_Grotesk'] text-5xl font-black leading-none text-black dark:text-white md:text-6xl lg:text-7xl">
              <span className="relative inline-block">
                <span className="absolute inset-x-0 bottom-1 -z-10 h-1/3 bg-yellow-300 dark:bg-yellow-400/40 md:bottom-2" />
                Aidil Syadam
              </span>
            </h1>

            <div className="mt-6">
              <div className="inline-block rounded-xl border-4 border-black bg-pink-400 px-5 py-2.5 text-black shadow-[6px_6px_0_black]">
                <h2 className="text-lg font-black text-black sm:text-xl">
                  Software Engineer
                </h2>
              </div>
            </div>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-gray-700 dark:text-gray-300 sm:text-lg sm:leading-8">
              Passionate about building scalable backend systems and modern web
              applications using React, Golang, Laravel, PostgreSQL, Redis,
              Docker and cloud technologies.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href="https://www.linkedin.com/in/syadam"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button className="flex items-center gap-2 bg-yellow-300 px-6 py-3 text-base text-black shadow-[5px_5px_0_black]">
                  <FaLinkedin size={20} />
                  View LinkedIn
                </Button>
              </a>

              <a
                href="https://github.com/Asyadam"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button className="flex items-center gap-2 bg-sky-400 px-6 py-3 text-base text-black shadow-[5px_5px_0_black]">
                  <FaGithub size={20} />
                  View GitHub
                </Button>
              </a>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <Badge text="React" className="bg-green-300 text-sm font-bold text-black" />
              <Badge text="TypeScript" className="bg-green-300 text-sm font-bold text-black" />
              <Badge text="Golang" className="bg-green-300 text-sm font-bold text-black" />
              <Badge text="Laravel" className="bg-green-300 text-sm font-bold text-black" />
              <Badge text="PostgreSQL" className="bg-green-300 text-sm font-bold text-black" />
            </div>
          </Reveal>

          {/* RIGHT */}

          <Reveal direction="right" delay={150} className="relative flex justify-center">
            <div className="w-full max-w-md lg:max-w-lg">
              <Card baseRotate={2} className="bg-white dark:bg-neutral-900">
                <div className="relative flex aspect-square items-center justify-center rounded-2xl bg-yellow-300 dark:bg-yellow-400">
                  <img
                    src={profilePlaceholder}
                    alt="Profile"
                    className="h-full w-full object-contain"
                    loading="eager"
                    fetchPriority="high"
                    decoding="async"
                    width="800"
                    height="1132"
                  />

                  <div className="absolute bottom-24 left-4 flex items-center gap-2 rounded-xl border-4 border-black bg-sky-400 px-5 py-3 font-bold text-black shadow-[5px_5px_0_black]">
                    <FaReact size={24} />
                    <span>React</span>
                  </div>

                  <div className="absolute bottom-12 left-16 flex items-center gap-2 rounded-xl border-4 border-black bg-green-400 px-5 py-3 font-bold text-black shadow-[5px_5px_0_black]">
                    <SiGo size={24} />
                    <span>Golang</span>
                  </div>

                  <div className="absolute bottom-0 left-28 flex items-center gap-2 rounded-xl border-4 border-black bg-pink-400 px-5 py-3 font-bold text-black shadow-[5px_5px_0_black]">
                    <SiLaravel size={24} />
                    <span>Laravel</span>
                  </div>
                </div>
              </Card>
            </div>
          </Reveal>
        </div>

        {/* STATS */}

        <div className="relative mt-12 border-t-4 border-black pt-8 dark:border-neutral-700 lg:mt-16 lg:pt-10">
          <div className="grid gap-6 md:grid-cols-3">
            <Reveal delay={0}>
              <Card baseRotate={-1} className="flex items-center gap-4 bg-yellow-300 p-5 text-black dark:border-black dark:bg-yellow-300">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border-4 border-black bg-white text-black">
                  <Folder size={24} />
                </div>
                <div>
                  <h2 className="text-3xl font-black text-black sm:text-4xl">4+</h2>
                  <p className="font-semibold text-black">Projects Completed</p>
                </div>
              </Card>
            </Reveal>

            <Reveal delay={150}>
              <Card baseRotate={1} className="flex items-center gap-4 bg-green-300 p-5 text-black dark:border-black dark:bg-green-300">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border-4 border-black bg-white text-black">
                  <Briefcase size={24} />
                </div>
                <div>
                  <h2 className="text-3xl font-black text-black sm:text-4xl">2+</h2>
                  <p className="font-semibold text-black">Years Experience</p>
                </div>
              </Card>
            </Reveal>

            <Reveal delay={300}>
              <Card baseRotate={-1} className="flex items-center gap-4 bg-sky-300 p-5 text-black dark:border-black dark:bg-sky-300">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border-4 border-black bg-white text-black">
                  <Code2 size={24} />
                </div>
                <div>
                  <h2 className="text-3xl font-black text-black sm:text-4xl">10+</h2>
                  <p className="font-semibold text-black">Technologies Mastered</p>
                </div>
              </Card>
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}
