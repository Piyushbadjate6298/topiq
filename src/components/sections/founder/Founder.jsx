// src/components/sections/founder/Founder.jsx

import AnimatedSection from "../../../animations/AnimatedSection";

import FounderContent from "./FounderContent";
import FounderImage from "./FounderImage";
import FounderCard from "./FounderCard";

import founderData from "./founderData";

/**
 * ==========================================================
 * Founder
 * ==========================================================
 *
 * Complete Founder Section
 *
 * Includes:
 * ----------
 * ✅ Founder Introduction
 * ✅ Founder Illustration
 * ✅ Founder Profile Card
 * ✅ Scroll Animations
 * ✅ Responsive Layout
 *
 */

export default function Founder() {
  return (
    <section
      id="founder"
      className="
        relative
        overflow-hidden
        bg-white
        py-20
        lg:py-28
      "
    >
      {/* Background Decorations */}

      <div
        className="
          absolute
          -left-40
          top-20
          h-96
          w-96
          rounded-full
          bg-indigo-100/40
          blur-3xl
        "
      />

      <div
        className="
          absolute
          -right-40
          bottom-20
          h-96
          w-96
          rounded-full
          bg-cyan-100/40
          blur-3xl
        "
      />

      <div
        className="
          container
          relative
          z-10
          mx-auto
          max-w-7xl
          px-6
          lg:px-8
        "
      >
        <AnimatedSection animation="fadeUp">
          {/* Hero Section */}

          <div
            className="
              grid
              items-center
              gap-16
              lg:grid-cols-2
            "
          >
            <FounderContent />

            <FounderImage />
          </div>

          {/* Founder Profile Card */}

          <div className="founder-profile-block">
            <FounderCard
              name={founderData.name}
              role={`${founderData.designation} • ${founderData.company}`}
              description={founderData.description}
              achievements={founderData.achievements}
              accent={founderData.accent}
            />
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
