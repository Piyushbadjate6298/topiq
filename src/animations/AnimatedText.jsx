// src/animations/AnimatedText.jsx

import { motion, useReducedMotion } from "framer-motion";

/**
 * ==========================================================
 * AnimatedText
 * ==========================================================
 *
 * Premium text reveal animation component.
 *
 * Features
 * ----------
 * ✅ Word-by-word reveal
 * ✅ Character reveal option
 * ✅ Delay support
 * ✅ Duration control
 * ✅ Reduced motion support
 * ✅ SEO friendly (renders normal text)
 * ✅ Production ready
 *
 *
 * Usage:
 *
 * <AnimatedText>
 *   Prepare Smarter Achieve Faster
 * </AnimatedText>
 *
 *
 * Word Animation:
 *
 * <AnimatedText type="word">
 *   Crack Your Dream Exam
 * </AnimatedText>
 *
 */


export default function AnimatedText({
  children,

  className = "",

  type = "word",

  delay = 0,

  duration = 0.5,

  stagger = 0.08,

  once = true,
}) {

  const reduceMotion =
    useReducedMotion();


  const text =
    String(children);



  if (reduceMotion) {

    return (
      <span className={className}>
        {text}
      </span>
    );

  }



  const items =
    type === "character"
      ? text.split("")
      : text.split(" ");



  const containerVariants = {

    hidden:{},

    visible:{
      transition:{
        delayChildren:delay,
        staggerChildren:stagger,
      },
    },

  };



  const itemVariants = {

    hidden:{
      opacity:0,
      y:30,
      filter:"blur(6px)",
    },


    visible:{
      opacity:1,
      y:0,
      filter:"blur(0px)",

      transition:{
        duration,
        ease:[
          0.22,
          1,
          0.36,
          1
        ],
      },
    },

  };



  return (

    <motion.span

      className={className}

      variants={containerVariants}

      initial="hidden"

      whileInView="visible"

      viewport={{
        once,
        amount:0.8,
      }}

      aria-label={text}

    >

      {items.map(
        (item,index)=>(

          <motion.span

            key={`${item}-${index}`}

            variants={itemVariants}

            className={
              type==="word"
                ? "inline-block mr-[0.36em]"
                : "inline-block"
            }

          >

            {item}

          </motion.span>

        )
      )}

    </motion.span>

  );
}
