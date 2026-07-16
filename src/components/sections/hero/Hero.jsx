// src/components/sections/Hero.jsx

import { motion } from "framer-motion";
import { Link } from "react-router-dom";

import FadeUp from "../../../animations/FadeUp";
import SlideRight from "../../../animations/SlideRight";

import { floatingAnimation, buttonHover } from "../../../utils/animationVariants";

import { ArrowRight, Play, Sparkles, CheckCircle } from "lucide-react";

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden pt-28 pb-16 lg:pt-32 lg:pb-24">
      <div className="absolute left-1/2 top-10 h-[420px] w-[620px] -translate-x-1/2 rounded-full bg-blue-100/50 blur-[120px]" />
      <div className="absolute bottom-0 right-0 h-[260px] w-[260px] rounded-full bg-orange-100/50 blur-[100px]" />

      <div className="container mx-auto max-w-[1280px] px-6 lg:px-8">
        <div className="grid items-center gap-14 lg:grid-cols-[1.02fr_0.98fr] lg:gap-16">
          <div className="hero-copy pt-2 lg:pt-4">
            <FadeUp>
              <div className="inline-flex items-center gap-2 rounded-full border border-blue-100 bg-white/80 px-4 py-2 text-sm font-semibold text-[#01295A] shadow-sm backdrop-blur-md">
                <Sparkles size={13} />
                India&apos;s Smart Exam Preparation Platform
              </div>
            </FadeUp>

            <h1 className="mt-10 text-4xl font-extrabold leading-[1.08] tracking-tight text-slate-900 md:text-5xl lg:text-[56px]">
              Prepare Smarter
              <span className="mt-3 block bg-gradient-to-r from-[#01295A] via-blue-600 to-[#FE7C02] bg-clip-text text-transparent">
                <FadeUp delay={0.6}>
                  </FadeUp>Achieve Faster
              </span>
            </h1>

            <FadeUp delay={0.4}>
              <p className="mt-8 max-w-xl text-lg leading-8 text-slate-600">
                TOPIQ helps students crack SSC, Banking, Railway, UPSC, MPSC, and other competitive exams with AI-powered learning, personalized study plans, and smart performance analytics.
              </p>
            </FadeUp>

            <FadeUp delay={0.6}>
              <div className="hero-actions mt-10 flex flex-col gap-4 sm:flex-row">
                <Link to="/register">
                  <motion.button {...buttonHover} className="btn-primary h-12 px-6 text-sm font-semibold">
                    Start Learning
                    <ArrowRight size={17} />
                  </motion.button>
                </Link>

                <motion.button {...buttonHover} className="btn-secondary h-12 px-6 text-sm font-semibold">
                  <Play size={16} />
                  Watch Demo
                </motion.button>
              </div>
            </FadeUp>

            <FadeUp delay={0.8}>
              <div className="hero-trust mt-10 flex flex-wrap gap-4 text-sm text-slate-600">
                <div className="flex items-center gap-2 rounded-full border border-emerald-100 bg-emerald-50/80 px-3 py-2">
                  <CheckCircle size={15} className="text-emerald-500" />
                  AI Powered Learning
                </div>
                <div className="flex items-center gap-2 rounded-full border border-emerald-100 bg-emerald-50/80 px-3 py-2">
                  <CheckCircle size={15} className="text-emerald-500" />
                  Smart Analytics
                </div>
              </div>
            </FadeUp>
          </div>

          <SlideRight>
            <motion.div className="hero-visual relative mx-auto w-full max-w-[560px]">
              <div className="absolute inset-8 rounded-full bg-blue-200/45 blur-3xl" />
              <div className="relative overflow-hidden rounded-[32px] border border-white/80 bg-white/75 p-3 shadow-[0_24px_70px_rgba(1,41,90,0.16)] backdrop-blur-xl">
                <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-br from-blue-500/12 via-transparent to-transparent" />
                <motion.div animate="animate" variants={floatingAnimation} className="hero-dashboard" aria-hidden="true">
                  <div className="hero-dashboard__sidebar"><span className="hero-dashboard__logo" /><span /><span /><span /><span /></div>
                  <div className="hero-dashboard__content">
                    <div className="hero-dashboard__topbar"><span /><i /><i /></div>
                    <div className="hero-dashboard__welcome"><div><span /><span /></div><i /></div>
                    <div className="hero-dashboard__metrics"><div><i /><span /><span /></div><div><i /><span /><span /></div><div><i /><span /><span /></div></div>
                    <div className="hero-dashboard__lower"><div className="hero-dashboard__chart"><span /><span /><span /><span /><span /><span /></div><div className="hero-dashboard__progress"><i /><i /><i /></div></div>
                  </div>
                </motion.div>
                <div className="absolute bottom-4 left-4 rounded-2xl border border-white/70 bg-white/95 px-4 py-3 shadow-xl sm:bottom-5 sm:left-5">
                  <div className="flex items-center gap-2 text-sm font-semibold text-slate-800">
                    <Sparkles size={15} className="text-[#FE7C02]" />
                    Personalized plans
                  </div>
                  <p className="mt-1 text-xs text-slate-500">Adaptive study routines in real time</p>
                </div>
                <div className="absolute right-4 top-4 rounded-2xl border border-orange-100 bg-orange-50/95 px-3 py-2 shadow-lg sm:right-5 sm:top-5">
                  <div className="text-[10px] font-semibold uppercase tracking-[0.25em] text-orange-600">Live</div>
                  <div className="text-lg font-semibold text-slate-900">98.4%</div>
                </div>
              </div>
            </motion.div>
          </SlideRight>
        </div>
      </div>
    </section>
  );
}
