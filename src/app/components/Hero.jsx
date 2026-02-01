"use client"


import { motion } from "framer-motion"


export default function Hero() {
return (
<section className="relative flex flex-col md:flex-row items-center justify-center gap-20 py-36 px-6 bg-gradient-to-b from-black via-orange-950 to-black overflow-hidden">

  {/* LEFT TEXT */}
  <motion.div
    initial={{ opacity: 0, y: 50 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.7, ease: "easeOut" }}
    className="text-center md:text-left max-w-2xl flex flex-col items-center md:items-start"
  >
    <motion.h2
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.2 }}
      className="text-6xl md:text-7xl font-extrabold mb-6 text-white"
    >
      Hi, I’m{" "}
      <motion.span
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="text-orange-400 inline-block"
      >
        Hasnain Saleem
      </motion.span>
    </motion.h2>

    <motion.p
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.6 }}
      className="text-xl text-gray-400 leading-relaxed mb-8"
    >
      I am a highly motivated MERN Stack Developer building scalable and high-performance web apps using MongoDB, Express.js, React.js, and Node.js.
    </motion.p>

    {/* BUTTONS */}
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.8 }}
      className="flex flex-col sm:flex-row gap-5 justify-center md:justify-start"
    >
      <a
        href="#projects"
        className="px-8 py-4 rounded-full bg-orange-500 text-black font-semibold shadow-lg shadow-orange-500/30 hover:bg-orange-400 transition"
      >
        View Projects 🚀
      </a>

      <a
        href="#contact"
        className="px-8 py-4 rounded-full border border-orange-400 text-orange-400 font-semibold hover:bg-orange-500 hover:text-black transition"
      >
        Contact Me 🤝
      </a>
    </motion.div>
  </motion.div>

  {/* RIGHT IMAGE */}
  <motion.div
    initial={{ opacity: 0, scale: 0.85 }}
    animate={{ opacity: 1, scale: 1 }}
    transition={{ duration: 0.6, delay: 0.4 }}
    className="relative"
  >
    <div className="w-[22rem] h-[28rem] md:w-[28rem] md:h-[34rem] overflow-hidden rounded-2xl border border-orange-500/30 shadow-xl shadow-orange-500/30">
      <img
        src="https://res.cloudinary.com/do9u1b4xx/image/upload/v1769898726/avatars/697162279f1e148f9baf624c.png"
        alt="Profile"
        className="w-full h-full object-cover hover:scale-105 transition duration-500"
      />
    </div>

    {/* soft glow */}
    <div className="absolute -inset-4 bg-orange-500/10 blur-2xl -z-10" />
  </motion.div>

</section>



)
}