// src/components/sections/about/AboutContent.jsx

import { motion } from "framer-motion";

import FadeUp from "../../../animations/FadeUp";
import AnimatedText from "../../../animations/AnimatedText";
import ScaleIn from "../../../animations/ScaleIn";

import {
  ArrowRight,
  CheckCircle2,
} from "lucide-react";

import {
  buttonHover,
} from "../../../utils/animationVariants";


const highlights = [
  "AI-powered exam preparation",
  "Personalized learning roadmap",
  "Smart performance tracking",
];


export default function AboutContent() {


  return (

    <div>


      {/* Badge */}

      <FadeUp>

        <span
          className="
          inline-flex
          rounded-full
          bg-blue-100
          px-4
          py-2
          text-sm
          font-semibold
          text-blue-700
          "
        >

          About TOPIQ

        </span>

      </FadeUp>




      {/* Heading */}

      <h2
        className="
        mt-6
        text-4xl
        font-extrabold
        leading-tight
        text-slate-900
        md:text-5xl
        "
      >

        <AnimatedText>

          Learn Smarter

        </AnimatedText>


        <span
          className="
          block
          bg-gradient-to-r
          from-blue-600
          via-cyan-500
          to-indigo-600
          bg-clip-text
          text-transparent
          "
        >

          Crack Exams Faster

        </span>


      </h2>





      {/* Description */}

      <FadeUp delay={0.3}>


        <p
          className="
          mt-6
          text-lg
          leading-8
          text-slate-600
          "
        >

          TOPIQ is an AI-powered competitive exam
          preparation platform designed to help students
          prepare effectively for SSC, Banking, Railway,
          UPSC, MPSC and other government examinations.


        </p>


      </FadeUp>





      {/* Highlights */}

      <FadeUp delay={0.45}>


        <div
          className="
          mt-8
          space-y-6
          "
        >

          {
            highlights.map(
              (item,index)=>(

                <motion.div

                  key={index}

                  initial={{
                    opacity:0,
                    x:-20,
                  }}

                  whileInView={{
                    opacity:1,
                    x:0,
                  }}

                  transition={{
                    delay:index*0.1,
                  }}

                  viewport={{
                    once:true,
                  }}

                  className="
                  flex
                  items-center
                  gap-3
                  "

                >

                  <CheckCircle2
                    size={22}
                    className="text-green-500"
                  />


                  <span
                    className="
                    font-medium
                    leading-7
                    text-slate-700
                    "
                  >

                    {item}

                  </span>


                </motion.div>

              )
            )
          }


        </div>


      </FadeUp>





      {/* Button */}

      <ScaleIn delay={0.6}>


        <motion.button

          {...buttonHover}

          className="
          mt-10
          inline-flex
          items-center
          gap-3
          rounded-2xl
          bg-blue-600
          px-7
          py-4
          font-bold
          text-white
          shadow-lg
          shadow-blue-200
          "

        >

          Explore TOPIQ

          <ArrowRight size={20}/>


        </motion.button>


      </ScaleIn>



    </div>

  );

}
