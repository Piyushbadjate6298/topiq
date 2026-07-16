import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import logo from "../../assets/images/logos/logo.png";

export default function Logo() {
  return (
    <Link
      to="/"
      aria-label="TOPIQ Home"
      className="flex items-center shrink-0"
    >
      <motion.div
        whileHover={{
          scale: 1.03,
        }}
        whileTap={{
          scale: 0.98,
        }}
        transition={{
          duration: 0.2,
        }}
        className="flex items-center gap-3"
      >
        {/* Logo */}

        <div
          className="
            relative
            flex
            h-20
            w-20
            items-center
            justify-center
            overflow-hidden
            rounded-2xl
            bg-white
            shadow-md
            ring-1
            ring-slate-200
          "
        >
          <img
            src={logo}
            alt="TOPIQ Logo"
            className="
              h-30
              w-30
              object-contain
              select-none
            "
            draggable="false"
          />
        </div>

        {/* Brand */}

        {/* Brand Name */}
<div className="flex flex-col leading-none">

  <span
    className="
      text-[45px]
      font-extrabold
      tracking-tight
    "
  >

    <span className="text-[#01295A]">
      TOP
    </span>

    <span className="text-[#FE7C02]">
      -IQ
    </span>

  </span>


  <span
    className="
      text-[9px]
      uppercase
      tracking-[0.25em]
      text-slate-500
      mt-1
    "
  >
    Learn. Compete. Excel.
  </span>

</div>
      </motion.div>
    </Link>
  );
}