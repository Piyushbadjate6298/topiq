import AnimatedSection from "../../../animations/AnimatedSection";

import FranchiseHero from "./FranchiseHero";
import FranchiseStats from "./FranchiseStats";
import FranchiseBenefits from "./FranchiseBenefits";
import FranchiseProcess from "./FranchiseProcess";
import FranchiseForm from "./FranchiseForm";

/**
 * ==========================================================
 * Franchise
 * ==========================================================
 *
 * Complete Franchise Section
 *
 * Includes
 * ----------
 * ✅ Hero
 * ✅ Statistics
 * ✅ Benefits
 * ✅ Process Timeline
 * ✅ Franchise Enquiry Form
 * ✅ Background Effects
 * ✅ Responsive Layout
 * *
 */

export default function Franchise() {
  return (
    <section
      id="franchise"
      className="
        relative
        overflow-hidden
        bg-gradient-to-b
        from-slate-50
        via-white
        to-slate-100
        py-20
        lg:py-28
      "
    >
      {/* Background Glow */}

      <div
        className="
          absolute
          -left-40
          top-0
          h-[420px]
          w-[420px]
          rounded-full
          bg-blue-200/30
          blur-3xl
        "
      />

      <div
        className="
          absolute
          -right-40
          bottom-0
          h-[420px]
          w-[420px]
          rounded-full
          bg-indigo-200/30
          blur-3xl
        "
      />

      {/* Decorative Grid */}

      <div
        className="
          absolute
          inset-0
          opacity-[0.04]
          [background-image:linear-gradient(to_right,#0f172a_1px,transparent_1px),linear-gradient(to_bottom,#0f172a_1px,transparent_1px)]
          [background-size:42px_42px]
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
          {/* Hero */}

          <FranchiseHero />

          {/* Statistics */}

          <div className="franchise-stats-section mt-16">
            <FranchiseStats />
          </div>

          {/* Benefits */}

          <div className="franchise-benefits-section mt-24">
            <FranchiseBenefits />
          </div>

          {/* Process + Form */}

          <div
            className="
              franchise-journey-section
              mt-24
              grid
              gap-16
              lg:grid-cols-2
              lg:items-start
            "
          >
            <FranchiseProcess />

            <FranchiseForm />
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
