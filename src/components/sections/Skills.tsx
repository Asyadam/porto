import skills from "../../data/skills";
import Card from "../common/card";
import Reveal from "../common/Reveal";
import SectionTitle from "../common/SectionTitle";
import Container from "../layout/Container";

const rotations = [-1, 1, -1, 1];

export default function Skills() {
  return (
    <section id="skills" className="py-24">
      <Container>
        <Reveal>
          <SectionTitle title="Skills" />
        </Reveal>

        <Reveal delay={100}>
          <p className="mb-12 max-w-2xl text-lg leading-8 text-gray-700 dark:text-gray-300">
            Teknologi dan tools yang biasa saya pakai sehari-hari untuk
            membangun aplikasi dari backend sampai frontend.
          </p>
        </Reveal>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {skills.map((group, i) => (
            <Reveal key={group.category} delay={i * 100}>
              <Card
                baseRotate={rotations[i % rotations.length]}
                className="flex h-full flex-col"
              >
                <div
                  className={`mb-4 inline-flex w-fit items-center gap-2 rounded-xl border-4 border-black ${group.color} px-4 py-2 font-black text-black shadow-[4px_4px_0_black]`}
                >
                  <span className="text-xl">{group.emoji}</span>
                  {group.category}
                </div>

                <ul className="flex flex-1 flex-col gap-2">
                  {group.skills.map((skill) => (
                    <li
                      key={skill}
                      className="rounded-lg border-2 border-black/80 bg-[#FFF8E7] px-3 py-2 text-sm font-bold text-black transition-transform duration-150 hover:translate-x-1 dark:border-neutral-700 dark:bg-neutral-800 dark:text-white"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </Card>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
