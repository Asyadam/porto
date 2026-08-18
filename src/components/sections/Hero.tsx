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
      className="relative overflow-hidden py-10"
    >
      {/* Background Decoration */}
      <div className="pointer-events-none absolute -left-10 -top-10 h-40 w-40 animate-float rounded-full bg-pink-400" />

      <div
        className="pointer-events-none absolute left-10 top-32 h-24 w-24 animate-spin-slow opacity-40"
        style={{
          backgroundImage:
            "radial-gradient(circle, black 1.5px, transparent 1.5px)",
          backgroundSize: "14px 14px",
        }}
      />

      <div
        className="pointer-events-none absolute right-16 bottom-20 hidden h-24 w-24 animate-spin-slow opacity-40 lg:block"
        style={{
          backgroundImage:
            "radial-gradient(circle, black 1.5px, transparent 1.5px)",
          backgroundSize: "14px 14px",
        }}
      />

      <svg
        viewBox="0 0 100 40"
        className="pointer-events-none absolute right-10 top-16 hidden h-10 w-24 rotate-6 animate-float-delay lg:block"
      >
        <path
          d="M0 25 L20 10 L40 35 L60 10 L80 35 L100 20"
          stroke="black"
          strokeWidth="9"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M0 25 L20 10 L40 35 L60 10 L80 35 L100 20"
          stroke="#ffd93d"
          strokeWidth="5"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>

      <div className="pointer-events-none absolute -bottom-16 -right-16 h-56 w-56 animate-float-delay rounded-full bg-sky-400" />

      <Container>
        <div className="relative z-10 grid items-center gap-16 lg:grid-cols-2">
          {/* LEFT */}

          <Reveal direction="left" className="relative z-10">

            <div className="mb-8 inline-flex rounded-full border-4 border-black bg-green-300 px-5 py-2 font-bold shadow-[5px_5px_0_black] animate-pulse-soft">
              👋 Available for Work
            </div>

            <h1 className="font-['Space_Grotesk'] text-5xl font-black leading-none md:text-6xl lg:text-7xl">
              Hi, I'm
            </h1>

            <h1 className="relative mt-2 inline-block font-['Space_Grotesk'] text-5xl font-black leading-none md:text-6xl lg:text-7xl">
              <span className="absolute inset-x-0 bottom-1 -z-10 h-1/3 bg-yellow-300 md:bottom-2" />
              Aidil Syadam
            </h1>

            <div className="mt-8 inline-block rounded-xl border-4 border-black bg-pink-400 px-5 py-3 shadow-[6px_6px_0_black]">

              <h2 className="text-xl font-black">
                Software Engineer
              </h2>

            </div>

            <p className="mt-8 max-w-xl text-lg leading-9 text-gray-700">
              Passionate about building scalable backend systems and modern web
              applications using React, Golang, Laravel, PostgreSQL, Redis,
              Docker and cloud technologies.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">

              <a
                href="https://www.linkedin.com/in/syadam"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button className="flex items-center gap-2 bg-yellow-300">
                  <FaLinkedin size={20} />
                  View LinkedIn
                </Button>
              </a>

              <a
                href="https://github.com/Asyadam"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button className="flex items-center gap-2 bg-sky-400">
                  <FaGithub size={20} />
                  View GitHub
                </Button>
              </a>

            </div>

            <div className="mt-10 flex flex-wrap gap-3">

              <Badge text="React" className="bg-green-300" />
              <Badge text="TypeScript" className="bg-green-300" />
              <Badge text="Golang" className="bg-green-300" />
              <Badge text="Laravel" className="bg-green-300" />
              <Badge text="PostgreSQL" className="bg-green-300" />

            </div>
          </Reveal>

          {/* RIGHT */}

          <Reveal direction="right" delay={150} className="relative">

            <Card baseRotate={2} className="bg-white">

              <div className="relative flex aspect-square items-center justify-center rounded-2xl bg-yellow-300">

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

                <div className="absolute bottom-24 left-4 rounded-xl border-4 border-black bg-sky-400 px-5 py-3 font-bold shadow-[5px_5px_0_black]">
                  <FaReact size={24} />
                  <span>React</span>
                </div>

                <div className="absolute bottom-12 left-16 rounded-xl border-4 border-black bg-green-400 px-5 py-3 font-bold shadow-[5px_5px_0_black]">
                  <SiGo size={24} />
                  <span>Golang</span>
                </div>

                <div className="absolute bottom-0 left-28 flex items-center gap-2 rounded-xl border-4 border-black bg-pink-400 px-5 py-3 font-bold shadow-[5px_5px_0_black]">
                 <SiLaravel size={24} />
                 <span>Laravel</span>
          </div>

              </div>

            </Card>

          </Reveal>
        </div>

        {/* STATS */}

<div className="relative mt-20 border-t-4 border-black pt-10">

          <div className="grid gap-6 md:grid-cols-3">

            <Reveal delay={0}>
            <Card baseRotate={-1} className="flex items-center gap-4 bg-yellow-300">

              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border-4 border-black bg-white">
                <Folder size={24} />
              </div>

              <div>
                <h2 className="text-4xl font-black">4+</h2>
                <p className="mt-1 font-semibold">Projects Completed</p>
              </div>

            </Card>
            </Reveal>

            <Reveal delay={150}>
            <Card baseRotate={1} className="flex items-center gap-4 bg-green-300">

              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border-4 border-black bg-white">
                <Briefcase size={24} />
              </div>

              <div>
                <h2 className="text-4xl font-black">2+</h2>
                <p className="mt-1 font-semibold">Years Experience</p>
              </div>

            </Card>
            </Reveal>

            <Reveal delay={300}>
            <Card baseRotate={-1} className="flex items-center gap-4 bg-sky-300">

              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border-4 border-black bg-white">
                <Code2 size={24} />
              </div>

              <div>
                <h2 className="text-4xl font-black">10+</h2>
                <p className="mt-1 font-semibold">Technologies Mastered</p>
              </div>

            </Card>
            </Reveal>

          </div>
        </div>
      </Container>
    </section>
  );
}
