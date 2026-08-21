import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";
import Card from "../common/card";
import Reveal from "../common/Reveal";
import Container from "../layout/Container";

export default function Contact() {
  return (
    <section id="contact" className="py-24">
      <Container>
        <Reveal>
          <Card className="relative overflow-hidden bg-pink-400 text-center text-black dark:border-black dark:bg-pink-400">
            <div className="absolute -left-10 -top-10 h-40 w-40 rounded-full bg-yellow-300 opacity-40 blur-2xl" />
            <div className="absolute -bottom-10 -right-10 h-40 w-40 rounded-full bg-sky-300 opacity-40 blur-2xl" />

            <div className="relative mx-auto max-w-2xl py-8">
              <h2 className="font-['Space_Grotesk'] text-4xl font-black text-black md:text-5xl">
                Let's Work Together
              </h2>

              <p className="mx-auto mt-4 max-w-lg text-lg font-medium text-black">
                Terbuka untuk kerja sama, kolaborasi project, atau sekadar
                ngobrol soal teknologi. Hubungi saya lewat salah satu kanal di
                bawah ini.
              </p>

              <div className="mt-8 flex flex-wrap justify-center gap-4">
                <a
                  href="mailto:syadamaidil@gmail.com"
                  className="flex items-center gap-2 rounded-xl border-4 border-black bg-yellow-300 px-6 py-3 font-bold text-black shadow-[6px_6px_0_black] transition-all hover:-translate-y-1 hover:shadow-[8px_8px_0_black] active:translate-x-1 active:translate-y-1 active:shadow-none"
                >
                  <FaEnvelope size={20} />
                  Email Me
                </a>

                <a
                  href="https://github.com/Asyadam"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 rounded-xl border-4 border-black bg-white px-6 py-3 font-bold text-black shadow-[6px_6px_0_black] transition-all hover:-translate-y-1 hover:shadow-[8px_8px_0_black] active:translate-x-1 active:translate-y-1 active:shadow-none"
                >
                  <FaGithub size={20} />
                  GitHub
                </a>

                <a
                  href="https://www.linkedin.com/in/syadam"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 rounded-xl border-4 border-black bg-sky-400 px-6 py-3 font-bold text-black shadow-[6px_6px_0_black] transition-all hover:-translate-y-1 hover:shadow-[8px_8px_0_black] active:translate-x-1 active:translate-y-1 active:shadow-none"
                >
                  <FaLinkedin size={20} />
                  LinkedIn
                </a>
              </div>
            </div>
          </Card>
        </Reveal>
      </Container>
    </section>
  );
}
