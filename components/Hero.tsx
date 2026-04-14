"use client";

import Link from "next/link";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="relative min-h-[calc(100vh-64px)] flex items-center px-6 lg:px-12 py-24 overflow-hidden">
      {/* Ambient glow */}
      <div className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] bg-accent/5 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-[10%] left-[-10%] w-[300px] h-[300px] bg-accent/3 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-4xl relative z-10">
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="text-5xl md:text-6xl lg:text-7xl font-black tracking-tight leading-[1.05] break-words"
        >
          Know Your Overdrives.
          <br />
          <span className="text-accent">Protect Your Clock.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.15 }}
          className="text-xl md:text-2xl text-text-muted font-normal max-w-2xl leading-relaxed mt-6"
        >
          These aren&apos;t suggestions. They&apos;re the rules that keep
          elite entertainment coach drivers safe, sharp, and paid right.
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.3 }}
          className="text-text-muted/80 max-w-xl mt-6 leading-relaxed"
        >
          Tour bus driving isn&apos;t freight hauling. You&apos;re not moving
          pallets — you&apos;re moving artists, athletes, and VIPs who expect
          to arrive on time, every time, in one piece. That means the rules are
          different. Higher. And if you don&apos;t know them, someone will take
          advantage of that.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.45 }}
          className="mt-10"
        >
          <Link
            href="/rules"
            className="inline-block bg-accent hover:bg-accent/90 text-text font-semibold px-8 py-4 rounded-xl text-lg transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_8px_30px_rgba(192,57,43,0.3)]"
          >
            Learn the Rules
          </Link>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="w-5 h-8 rounded-full border-2 border-text-muted/30 flex justify-center pt-1.5"
        >
          <div className="w-1 h-2 rounded-full bg-text-muted/50" />
        </motion.div>
      </motion.div>
    </section>
  );
}
