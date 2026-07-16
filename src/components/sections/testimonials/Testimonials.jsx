// src/components/sections/testimonials/Testimonials.jsx

import AnimatedSection from "../../../animations/AnimatedSection";

import TestimonialsContent from "./TestimonialsContent";
import TestimonialsGrid from "./TestimonialsGrid";
import TestimonialsNavigation from "./TestimonialsNavigation";

/**
 * ==========================================================
 * Testimonials
 * ==========================================================
 *
 * Complete Testimonials Section
 *
 * Includes:
 * ----------
 * ✅ Section Heading
 * ✅ Student Testimonials
 * ✅ Navigation Controls
 * ✅ Scroll Animations
 * ✅ Fully Responsive Layout
 *
 */

export default function Testimonials() {
  return (
    <section
      id="testimonials"
      className="
        relative
        overflow-hidden
        bg-slate-50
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
          bg-blue-100/40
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
          bg-indigo-100/40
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
          {/* Section Heading */}

          <TestimonialsContent />

          {/* Testimonials */}

          <div className="mt-16">
            <TestimonialsGrid />
          </div>

          {/* Navigation */}

          <div className="mt-12 flex justify-center">
            <TestimonialsNavigation />
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}