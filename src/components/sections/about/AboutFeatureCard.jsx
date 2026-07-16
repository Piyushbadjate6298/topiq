// src/components/sections/about/AboutFeatureCard.jsx

import { motion } from "framer-motion";

import ScaleIn from "../../../animations/ScaleIn";

import {
  cardHover,
  iconHover,
} from "../../../utils/animationVariants";


export default function AboutFeatureCard({
  icon: Icon,
  title,
  description,
}) {


  return (

    <ScaleIn className="h-full">


      <motion.div

        {...cardHover}

        className="
        group h-full
        flex
        gap-5
        rounded-2xl
        border
        border-slate-100
        bg-white
        p-5
        shadow-sm
        transition-all
        duration-300
        hover:shadow-xl
        "

      >


        {/* Icon */}

        <motion.div

          {...iconHover}

          className="
          flex
          h-14
          w-14
          shrink-0
          items-center
          justify-center
          rounded-xl
          bg-blue-100
          text-blue-600
          "

        >

          <Icon size={26}/>

        </motion.div>



        {/* Content */}

        <div>


          <h3
            className="
            text-lg
            font-bold
            text-slate-900
            "
          >

            {title}

          </h3>



          <p
            className="
            mt-2
            text-sm
            leading-6
            text-slate-600
            "
          >

            {description}

          </p>


        </div>



      </motion.div>


    </ScaleIn>

  );

}
