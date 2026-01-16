import { motion } from "framer-motion";

export default function App() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-[#050505] text-white">

      {/* COLOR BLOBS */}
      <div className="absolute -top-32 -left-32 w-125 h-125 bg-cyan-500/30 rounded-full blur-[140px]" />
      <div className="absolute top-1/3 -right-32 w-125 h-125 bg-fuchsia-500/30 rounded-full blur-[140px]" />

      {/* HUGE BACK TEXT */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[14rem] font-black opacity-[0.035] select-none">
        CODE
      </div>

      {/* HERO */}
      <section className="relative min-h-screen flex flex-col items-center justify-center text-center px-6">
        <motion.h1
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9 }}
          className="text-[4.5rem] md:text-[6.5rem] font-black leading-none"
        >
          ATHARVA <br />
          <span className="bg-linear-to-r from-cyan-400 to-fuchsia-500 bg-clip-text text-transparent">
            TYAGI
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mt-6 text-xl text-white/70 max-w-2xl"
        >
          Backend-focused Full-Stack Developer building
          scalable systems & modern web experiences.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mt-10 flex gap-6"
        >
          <a
            href="https://github.com/AtharvaZen"
            target="_blank"
            className="px-8 py-4 text-lg font-semibold rounded-xl bg-linear-to-r from-cyan-500 to-fuchsia-500 text-black"
          >
            GitHub
          </a>

          <a
            href="https://www.linkedin.com/in/atharvatyagi01"
            target="_blank"
            className="px-8 py-4 text-lg font-semibold rounded-xl border border-white/30 hover:bg-white hover:text-black transition"
          >
            LinkedIn
          </a>
        </motion.div>
      </section>

      {/* PROJECTS */}
      <section className="relative max-w-6xl mx-auto px-6 py-32">
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-6xl font-extrabold text-center mb-24"
        >
          Featured Work
        </motion.h2>

        {/* PROJECT CARD */}
        <motion.div
          whileHover={{ scale: 1.02 }}
          className="mb-20 p-12 rounded-3xl bg-linear-to-br from-white/6 to-white/1 border border-white/20"
        >
          <h3 className="text-4xl font-bold">Flux</h3>
          <p className="mt-4 text-lg text-white/75 max-w-3xl">
            YouTube-like backend system with authentication,
            subscriptions, tweets, likes, and watch history.
          </p>

          <ul className="mt-6 grid grid-cols-2 gap-4 text-white/80 text-lg">
            <li>✔ 10+ REST APIs</li>
            <li>✔ JWT Authentication</li>
            <li>✔ MongoDB Aggregations</li>
            <li>✔ Role-based access</li>
          </ul>

          <a
            href="https://github.com/AtharvaZen/flux-app-backend"
            target="_blank"
            className="inline-block mt-8 text-cyan-400 text-xl"
          >
            View on GitHub →
          </a>
        </motion.div>

        {/* PROJECT 2 */}
        <motion.div
          whileHover={{ scale: 1.02 }}
          className="p-12 rounded-3xl bg-linear-to-br from-white/6 to-white/1 border border-white/20"
        >
          <h3 className="text-4xl font-bold">Redux Toolkit Todo</h3>
          <p className="mt-4 text-lg text-white/75 max-w-3xl">
            Modern React application focused on scalable
            state management using Redux Toolkit.
          </p>

          <ul className="mt-6 grid grid-cols-2 gap-4 text-white/80 text-lg">
            <li>✔ Redux Toolkit slices</li>
            <li>✔ Predictable state flow</li>
            <li>✔ Clean architecture</li>
            <li>✔ Modern UI</li>
          </ul>

          <a
            href="https://github.com/AtharvaZen/ReduxToolkit_TodoApp"
            target="_blank"
            className="inline-block mt-8 text-fuchsia-400 text-xl"
          >
            View on GitHub →
          </a>
        </motion.div>
      </section>

      {/* CONTACT */}
      <section className="relative min-h-screen flex flex-col justify-center items-center text-center px-6">
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="text-6xl font-extrabold mb-6"
        >
          Let’s Build Something
        </motion.h2>

        <p className="text-xl text-white/70 mb-10">
          Open to backend & full-stack roles
        </p>

        <a
          href="mailto:atharvatyagi.dev@gmail.com"
          className="text-3xl font-bold bg-linear-to-r from-cyan-400 to-fuchsia-500 bg-clip-text text-transparent"
        >
          tyagiatharva04@gmail.com
        </a>
      </section>

    </div>
  );
}
