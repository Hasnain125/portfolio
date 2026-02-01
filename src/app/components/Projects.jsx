"use client";

import { motion } from "framer-motion";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";




const projects = [
  {
    title: "E-Commerce Store",
    description: "Modern e-commerce platform with auth, cart & dashboard.",
    tech: ["Next.js", "MongoDB", "Tailwind"],
    image: "https://market-resized.envatousercontent.com/previews/files/389376219/01_preview_carce.png?w=590&h=300&cf_fit=crop&crop=top&format=auto&q=85&s=89fdd624b527d5c2a8570fabb8a2b1d11262c52c096037007c110238514e84fd",
   repo: "https://github.com/Hasnain125/Task-Manager-App",
   live: "https://hasnain125.github.io/Task-Manager-App/",
  },
  {
    title: "Realtime Chat App",
    description: "Firebase powered realtime chat with clean UI.",
    tech: ["Next.js", "Firebase", "Framer Motion"],
    image: "https://krify.co/wp-content/uploads/2021/04/How-to-develop-a-Real-Time-Chat-App-With-Socket.io_.jpg",
    repo: "https://github.com/Hasnain125/Firebase-tudo-project.gitt",
    live: "https://hasnain125.github.io/Firebase-tudo-project/",
  },
{
  title: "Task Manager App",
  description: "Organize your tasks with categories, deadlines, and priority tags. Fully responsive and interactive UI.",
  tech: ["Next.js", "Firebase", "Tailwind CSS", "Framer Motion"],
  image: "https://i.ytimg.com/vi/kPKXmEp_wfU/hq720.jpg?sqp=-oaymwEhCK4FEIIDSFryq4qpAxMIARUAAAAAGAElAADIQj0AgKJD&rs=AOn4CLBJZwXBUZacuLbE4wPtwVU8BnAQbg",  // aap apni project image import karke yahan use kar sakte ho
  repo: "https://github.com/Hasnain125/Task-Manager-App",
  live: "https://hasnain125.github.io/Task-Manager-App/",
}


 
];

export default function Projects() {
  return (
    <section
      id="projects"
      className="py-20 px-6 bg-gradient-to-b from-black via-orange-950 to-black"
    >
      <h2 className="text-4xl font-bold text-center text-orange-400 mb-14">
        Featured Projects
      </h2>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10 max-w-6xl mx-auto">
        {projects.map((project, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            whileHover={{ scale: 1.04 }}
            transition={{ duration: 0.4 }}
            viewport={{ once: true }}
            className="group relative bg-zinc-900 rounded-2xl overflow-hidden border border-orange-500/20 shadow-lg shadow-orange-500/10"
          >
            {/* IMAGE */}
            <div className="overflow-hidden">
              <img
                src={project.image}
                alt={project.title}
                className="h-48 w-full object-cover group-hover:scale-110 transition duration-500"
              />
            </div>

            {/* CONTENT */}
            <div className="p-6">
              <h3 className="text-2xl font-semibold text-orange-400 mb-2">
                {project.title}
              </h3>

              <p className="text-gray-400 text-sm mb-4">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2 mb-6">
                {project.tech.map((tech, i) => (
                  <span
                    key={i}
                    className="text-xs bg-orange-500/10 text-orange-400 px-3 py-1 rounded-full"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* HOVER BUTTONS */}
            <div className="absolute inset-0 bg-black/70 flex items-center justify-center gap-6 opacity-0 group-hover:opacity-100 transition">
              <a
                href={project.repo}
                target="_blank"
                className="px-5 py-3 rounded-full bg-orange-500 text-black font-semibold flex items-center gap-2 hover:bg-orange-400"
              >
                <FaGithub /> Repo
              </a>

              <a
                href={project.live}
                target="_blank"
                className="px-5 py-3 rounded-full border border-orange-400 text-orange-400 flex items-center gap-2 hover:bg-orange-500 hover:text-black"
              >
                <FaExternalLinkAlt /> Live
              </a>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
