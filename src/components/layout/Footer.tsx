import { FaGithub, FaLinkedin } from "react-icons/fa";
import Container from "./Container";

export default function Footer() {
  return (
    <footer className="py-10">
      <Container>
        <div className="flex flex-col items-center justify-between gap-4 rounded-2xl border-4 border-black bg-white px-6 py-5 shadow-[6px_6px_0_black] dark:bg-neutral-900 sm:flex-row">
          <p className="font-bold dark:text-white">
            © {new Date().getFullYear()} Aidil Syadam. All rights reserved.
          </p>

          <div className="flex items-center gap-4">
            <a
              href="https://github.com/Asyadam"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="rounded-full border-2 border-black bg-yellow-300 p-2 transition hover:-translate-y-1"
            >
              <FaGithub size={18} />
            </a>

            <a
              href="https://www.linkedin.com/in/syadam"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="rounded-full border-2 border-black bg-sky-300 p-2 transition hover:-translate-y-1"
            >
              <FaLinkedin size={18} />
            </a>
          </div>
        </div>
      </Container>
    </footer>
  );
}
