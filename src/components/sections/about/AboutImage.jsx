// src/components/sections/about/AboutImage.jsx

import { motion } from "framer-motion";

import SlideLeft from "../../../animations/SlideLeft";

import useParallax from "../../../hooks/useParallax";

import {
  floatingAnimation,
  imageHover,
} from "../../../utils/animationVariants";

/**
 * ==========================================================
 * AboutImage
 * ==========================================================
 *
 * Production Ready
 *
 * Features
 * ----------
 * ✅ Slide-in animation
 * ✅ Parallax movement
 * ✅ Floating background blobs
 * ✅ Image hover effect
 * ✅ Decorative cards
 * ✅ Responsive
 *
 * NOTE:
 * Replace the image path with your final illustration.
 *
 */

export default function AboutImage() {
  const { ref, style } = useParallax({
    speed: 0.08,
    direction: "up",
  });

  return (
    <SlideLeft>
      <div className="relative mx-auto flex max-w-xl items-center justify-center">
        {/* Background Blob 1 */}
        <motion.div
          variants={floatingAnimation}
          animate="animate"
          className="absolute -left-10 top-8 h-52 w-52 rounded-full bg-blue-200/40 blur-3xl"
        />

        {/* Background Blob 2 */}
        <motion.div
          variants={floatingAnimation}
          animate="animate"
          transition={{ delay: 1 }}
          className="absolute -right-6 bottom-0 h-60 w-60 rounded-full bg-cyan-200/40 blur-3xl"
        />

        {/* Decorative Card */}
        <motion.div
          animate={{
            y: [0, -10, 0],
          }}
          transition={{
            duration: 5,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute -left-6 top-8 z-20 rounded-2xl border border-white/50 bg-white/90 px-5 py-4 shadow-xl backdrop-blur-xl"
        >
          <p className="text-xs font-medium text-slate-500">
            Success Rate
          </p>

          <h3 className="mt-1 text-2xl font-bold text-blue-600">
            95%
          </h3>
        </motion.div>

        {/* Decorative Card */}
        <motion.div
          animate={{
            y: [0, 10, 0],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute -right-6 bottom-12 z-20 rounded-2xl border border-white/50 bg-white/90 px-5 py-4 shadow-xl backdrop-blur-xl"
        >
          <p className="text-xs font-medium text-slate-500">
            Active Students
          </p>

          <h3 className="mt-1 text-2xl font-bold text-emerald-600">
            50K+
          </h3>
        </motion.div>

        {/* Main Illustration */}
        <motion.div
          ref={ref}
          style={style}
          {...imageHover}
          className="relative z-10 overflow-hidden rounded-[2rem]"
        >
          <img
            src="public\logo.png"
            alt="TOPIQ AI learning platform dashboard"
            className="w-full max-w-lg rounded-[2rem] object-cover drop-shadow-2xl"
            loading="lazy"
          />
        </motion.div>
      </div>
    </SlideLeft>
  );
}