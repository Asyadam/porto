export interface SkillGroup {
  category: string;
  emoji: string;
  color: string;
  skills: string[];
}

const skills: SkillGroup[] = [
  {
    category: "Frontend",
    emoji: "🎨",
    color: "bg-pink-300",
    skills: ["React", "TypeScript", "Tailwind CSS", "JavaScript"],
  },
  {
    category: "Backend",
    emoji: "⚙️",
    color: "bg-sky-300",
    skills: ["Golang", "Laravel", "PHP", "REST API"],
  },
  {
    category: "Database",
    emoji: "🗄️",
    color: "bg-green-300",
    skills: ["PostgreSQL", "MySQL", "Redis"],
  },
  {
    category: "Tools & DevOps",
    emoji: "🛠️",
    color: "bg-yellow-300",
    skills: ["Docker", "Git", "Linux", "CI/CD"],
  },
];

export default skills;
