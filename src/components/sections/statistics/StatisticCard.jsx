// src/components/sections/statistics/StatisticCard.jsx

import { motion } from "framer-motion";

import ScaleIn from "../../../animations/ScaleIn";

import {
  cardHover,
} from "../../../utils/animationVariants";

import CountUpNumber from "./CountUpNumber";


export default function StatisticCard({
  icon: Icon,
  value,
  suffix,
  title,
  description,
}) {


  return (

    <ScaleIn>

      <motion.div

        {...cardHover}

        className="
        group
        rounded-3xl
        border
        border-slate-100
        bg-white
        p-8
        text-center
        shadow-lg
        transition
        "

      >


        {/* Icon */}

        <div
          className="
          mx-auto
          flex
          h-16
          w-16
          items-center
          justify-center
          rounded-2xl
          bg-blue-100
          text-blue-600
          transition
          duration-300
          group-hover:scale-110
          "
        >

          <Icon size={30}/>

        </div>



        {/* Number */}

        <h3
          className="
          mt-6
          text-4xl
          font-extrabold
          text-slate-900
          "
        >

          <CountUpNumber
            value={value}
            suffix={suffix}
          />

        </h3>



        {/* Title */}

        <h4
          className="
          mt-3
          text-lg
          font-bold
          text-slate-800
          "
        >

          {title}

        </h4>



        {/* Description */}

        <p
          className="
          mt-2
          text-sm
          leading-6
          text-slate-500
          "
        >

          {description}

        </p>



      </motion.div>


    </ScaleIn>

  );

}