// src/components/sections/founder/FounderContent.jsx

import { motion } from "framer-motion";

import {
  ArrowRight,
  CheckCircle2,
} from "lucide-react";

import FadeUp from "../../../animations/FadeUp";
import AnimatedText from "../../../animations/AnimatedText";
import ScaleIn from "../../../animations/ScaleIn";

import {
  buttonHover,
} from "../../../utils/animationVariants";



/**
 * ==========================================================
 * FounderContent
 * ==========================================================
 *
 * Production Ready Founder Section Content
 *
 * Features
 * ----------
 * ✅ Leadership introduction
 * ✅ Founder vision message
 * ✅ Experience highlights
 * ✅ CTA interaction
 * ✅ Scroll animations
 *
 */



const highlights = [

  "Building technology-driven education solutions",

  "Focused on student success and innovation",

  "Creating opportunities through digital learning",

  "Developing future-ready skills ecosystem",

];





export default function FounderContent(){



  return (

    <div>







      {/* Badge */}



      <FadeUp>


        <span


          className="
          inline-flex
          rounded-full
          bg-indigo-100
          px-4
          py-2
          text-sm
          font-semibold
          text-indigo-700
          "


        >


          Meet Our Founder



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

          Leading With Vision,

        </AnimatedText>





        <span


          className="
          block
          bg-gradient-to-r
          from-indigo-600
          via-blue-600
          to-cyan-500
          bg-clip-text
          text-transparent
          "


        >


          Building The Future



        </span>





      </h2>









      {/* Founder Message */}



      <FadeUp delay={0.25}>


        <p


          className="
          mt-6
          max-w-xl
          text-lg
          leading-8
          text-slate-600
          "


        >



          The journey of TOPIQ started with a vision to
          transform the way students learn and prepare
          for their future. By combining education,
          technology, and innovation, we aim to create
          a smarter and more accessible learning
          ecosystem for everyone.



        </p>



      </FadeUp>









      {/* Highlights */}



      <FadeUp delay={0.4}>


        <div


          className="
          mt-8
          space-y-4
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




                  viewport={{


                    once:true,


                  }}




                  transition={{


                    delay:index*0.12,


                  }}




                  className="
                  flex
                  items-center
                  gap-3
                  "



                >




                  <CheckCircle2


                    size={22}


                    className="
                    text-indigo-600
                    "


                  />





                  <span


                    className="
                    font-medium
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









      {/* CTA */}



      <ScaleIn delay={0.7}>


        <motion.button



          {...buttonHover}




          className="
          founder-read-cta
          inline-flex
          items-center
          gap-3
          rounded-2xl
          bg-indigo-600
          px-7
          py-4
          font-bold
          text-white
          shadow-lg
          shadow-indigo-200
          "



        >




          Read Founder Message




          <ArrowRight size={20}/>




        </motion.button>



      </ScaleIn>







    </div>


  );

}
