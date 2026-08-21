import about from "../../data/about";
import Card from "../common/card";
import Reveal from "../common/Reveal";
import SectionTitle from "../common/SectionTitle";
import Container from "../layout/Container";

export default function About() {
  return (
    <section id="about" className="py-24">
      <Container>
        <Reveal>
          <SectionTitle title="About Me" />
        </Reveal>

        <Reveal delay={100}>
          <p className="mb-12 max-w-3xl text-lg leading-8 text-gray-700 dark:text-gray-300">
            {about.description}
          </p>
        </Reveal>

        <div className="grid gap-6 md:grid-cols-2">
          {about.cards.map((item, i) => (
            <Reveal key={item.title} delay={i * 100}>
              <Card baseRotate={i % 2 === 0 ? -1 : 1}>
                <div className="space-y-3">
                  <div className="text-4xl">{item.emoji}</div>

                  <h3 className="text-2xl font-bold text-black dark:text-white">
                    {item.title}
                  </h3>

                  <p className="whitespace-pre-line text-gray-700 dark:text-gray-300">
                    {item.value}
                  </p>
                </div>
              </Card>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
