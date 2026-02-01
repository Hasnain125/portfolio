"use client";

import { motion } from "framer-motion";
import {
  FaReact,
  FaNodeJs,
  FaGitAlt,
  FaGithub,
  FaFigma,
  FaServer,
} from "react-icons/fa";
import {
  SiNextdotjs,
  SiTailwindcss,
  SiMongodb,
  SiExpress,
  SiJavascript,
  SiTypescript,
  SiVercel,
  SiFirebase,
  SiDocker,
} from "react-icons/si";

const skills = [
  {
    category: "Frontend Technologies",
    icon: <FaReact />,
    items: [
      { name: "HTML5 / CSS3", level: 95 },
      { name: "JavaScript (ES6+)", level: 90 },
      { name: "TypeScript", level: 50 },
      { name: "React.js", level: 90 },
      { name: "Next.js (App Router)", level: 90 },
      { name: "Tailwind CSS", level: 95 },
      { name: "Framer Motion", level: 80 },
    ],
  },
  {
    category: "Backend & Servers",
    icon: <FaServer />,
    items: [
      { name: "Node.js", level: 85 },
      { name: "Express.js", level: 85 },
      { name: "REST APIs", level: 90 },
      { name: "MongoDB", level: 85 },
      { name: "Mongoose", level: 85 },
      { name: "Firebase", level: 80 },
      { name: "Docker (Basics)", level: 70 },
    ],
  },
  {
    category: "AI & Modern Tooling",
    icon: <SiVercel />,
    items: [
      { name: "Agentic AI Systems", level: 80 },
      { name: "Generative AI Workflows", level: 80 },
      { name: "Prompt Engineering", level: 85 },
    ],
  },
  {
    category: "Developer Tools",
    icon: <FaGitAlt />,
    items: [
      { name: "Git", level: 90 },
      { name: "GitHub", level: 90 },
      { name: "Vercel Deployment", level: 85 },
      { name: "npm / pnpm", level: 90 },
    ],
  },
];

export default function TechStack() {
  return (
    <section
      id="skills"
      className="py-24 px-6 bg-gradient-to-b from-black via-orange-950 to-black"
    >
      <h2 className="text-4xl font-bold text-center text-orange-400 mb-6">
       Skills & Technologies
      </h2>

      <p className="text-center text-gray-400 max-w-3xl mx-auto mb-16">
        A comprehensive toolkit of modern technologies, servers, and AI systems
        I use to build scalable & high-performance web applications.
      </p>

      <div className="grid md:grid-cols-2 gap-10 max-w-6xl mx-auto">
        {skills.map((group, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="bg-zinc-900/80 p-8 rounded-2xl border border-orange-500/20 shadow-lg shadow-orange-500/10"
          >
            <div className="flex items-center gap-3 mb-6 text-orange-400 text-xl font-semibold">
              {group.icon}
              {group.category}
            </div>

            <div className="space-y-4">
              {group.items.map((skill, i) => (
                <div key={i}>
                  <div className="flex justify-between text-sm text-gray-300 mb-1">
                    <span>{skill.name}</span>
                    <span>{skill.level}%</span>
                  </div>

                  <div className="w-full h-2 bg-black rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.level}%` }}
                      transition={{ duration: 0.8 }}
                      className="h-full bg-gradient-to-r from-orange-500 to-orange-300"
                    />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
