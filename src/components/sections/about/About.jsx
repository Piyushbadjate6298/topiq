// src/components/sections/about/About.jsx

import AnimatedSection from "../../../animations/AnimatedSection";

import AboutImage from "./AboutImage";
import AboutContent from "./AboutContent";
import AboutFeatures from "./AboutFeatures";


export default function About() {


  return (

    <section
      id="about"

      className="
      relative
      overflow-hidden
      bg-white
      py-20
      lg:py-28
      "
    >


      {/* Background Decoration */}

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
        bottom-10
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



        <AnimatedSection
          animation="fadeUp"
        >


          <div
            className="
            grid
            items-center
            gap-14
            lg:grid-cols-2
            "
          >



            {/* Image */}

            <AboutImage />




            {/* Content */}

            <AboutContent />



          </div>

          <AboutFeatures />

        </AnimatedSection>



      </div>



    </section>

  );

}
