"use client";

import { motion } from "framer-motion";
import emailjs from "@emailjs/browser";
import { useRef } from "react";

export default function Contact() {
  const formRef = useRef();

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs
      .sendForm(
        "service_o8om7ke",
        "template_sf4ezbq",
        formRef.current,
        "7jRwOoCr2p7uj3Crt"
      )
      .then(
        () => {
          alert("Message sent successfully 🚀");
          formRef.current.reset();
        },
        () => {
          alert("Something went wrong ❌");
        }
      );
  };

  return (
    <section
      id="contact"
      className="py-24 px-6 bg-gradient-to-b from-black via-orange-950 to-black text-center"
    >
      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-4xl font-bold mb-12 text-orange-400"
      >
        Contact Me
      </motion.h2>

      <motion.form
        ref={formRef}
        onSubmit={sendEmail}
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-xl mx-auto space-y-5 bg-zinc-900/80 p-8 rounded-2xl border border-orange-500/20 shadow-lg shadow-orange-500/10"
      >
        <input
          type="text"
          name="user_name"
          placeholder="Your Name"
          required
          className="w-full p-3 rounded-xl bg-black text-white border border-orange-500/20 focus:outline-none focus:border-orange-400"
        />

        <input
          type="email"
          name="user_email"
          placeholder="Email Address"
          required
          className="w-full p-3 rounded-xl bg-black text-white border border-orange-500/20 focus:outline-none focus:border-orange-400"
        />

        <textarea
          name="message"
          rows={4}
          placeholder="Your Message"
          required
          className="w-full p-3 rounded-xl bg-black text-white border border-orange-500/20 focus:outline-none focus:border-orange-400"
        />

        <button
          type="submit"
          className="w-full bg-orange-500 hover:bg-orange-400 text-black font-semibold rounded-xl p-3 transition"
        >
          Send Message 🚀
        </button>
      </motion.form>
    </section>
  );
}
