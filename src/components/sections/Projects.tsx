import { useMemo, useState } from "react";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";
import projects from "../../data/projects";
import Card from "../common/card";
import Badge from "../common/badge";
import Reveal from "../common/Reveal";
import SectionTitle from "../common/SectionTitle";
import Container from "../layout/Container";

const rotations = [-1, 1, -1, 1];

export default function Projects() {
  const categories = useMemo(() => {
    const unique = new Set<string>();
    projects.forEach((p) => p.tags.forEach((t) => unique.add(t)));
    return ["All", ...Array.from(unique)];
  }, []);

  const [activeCategory, setActiveCategory] = useState("All");

  const filtered = useMemo(() => {
    if (activeCategory === "All") return projects;
    return projects.filter((p) => p.tags.includes(activeCategory));
  }, [activeCategory]);

  return (
    <section id="projects" className="py-24">
      <Container>
        <Reveal>
          <SectionTitle title="Projects" />
        </Reveal>

        {/* Category filter */}

        <Reveal delay={100}>
          <div className="mb-10 flex flex-wrap gap-3">
            {categories.map((cat) => {
              const isActive = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className={`rounded-full border-2 px-4 py-2 text-sm font-bold transition-all duration-200 ${
                    isActive
                      ? "border-black bg-yellow-300 text-black shadow-[3px_3px_0_black] -translate-y-0.5"
                      : "border-black/60 bg-white text-black hover:-translate-y-0.5 hover:shadow-[3px_3px_0_black] dark:border-neutral-700 dark:bg-neutral-800 dark:text-white"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </Reveal>

        <div className="grid gap-8 md:grid-cols-2">
          {filtered.map((project, i) => (
            <Reveal key={project.title} delay={(i % 2) * 100}>
              <Card
                baseRotate={rotations[i % rotations.length]}
                className="flex h-full flex-col"
              >
                {project.image ? (
                  <div className="mb-4 flex h-48 w-full items-center justify-center overflow-hidden rounded-xl border-4 border-black bg-white">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="h-full w-full object-cover transition-transform duration-300 hover:scale-105"
                    />
                  </div>
                ) : (
                  <div
                    className={`mb-4 flex h-32 items-center justify-center rounded-xl border-4 border-black ${project.color} text-4xl font-black text-black`}
                  >
                    {project.title
                      .split(" ")
                      .map((w) => w[0])
                      .join("")
                      .slice(0, 2)
                      .toUpperCase()}
                  </div>
                )}

                <h3 className="mb-2 text-2xl font-black text-black dark:text-white">
                  {project.title}
                </h3>

                <p className="mb-4 flex-1 text-gray-700 dark:text-gray-300">
                  {project.description}
                </p>

                <div className="mb-5 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <Badge
                      key={tag}
                      text={tag}
                      className="text-sm"
                    />
                  ))}
                </div>

                <div className="flex gap-3">
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 rounded-xl border-4 border-black bg-white px-4 py-2 font-bold text-black shadow-[4px_4px_0_black] transition-all hover:-translate-y-1 hover:shadow-[6px_6px_0_black] active:translate-x-1 active:translate-y-1 active:shadow-none dark:border-neutral-700 dark:bg-neutral-800 dark:text-white"
                    >
                      <FaGithub size={18} />
                      Code
                    </a>
                  )}

                  {project.demo && (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 rounded-xl border-4 border-black bg-sky-400 px-4 py-2 font-bold text-black shadow-[4px_4px_0_black] transition-all hover:-translate-y-1 hover:shadow-[6px_6px_0_black] active:translate-x-1 active:translate-y-1 active:shadow-none"
                    >
                      <FaExternalLinkAlt size={16} />
                      Demo
                    </a>
                  )}
                </div>
              </Card>
            </Reveal>
          ))}
        </div>

        {filtered.length === 0 && (
          <p className="mt-10 text-center font-bold text-gray-500">
            Belum ada project dengan kategori ini.
          </p>
        )}
      </Container>
    </section>
  );
}
