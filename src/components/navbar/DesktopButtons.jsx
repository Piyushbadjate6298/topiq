import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";


export default function DesktopButtons() {


return (

<div

className="
flex
items-center
gap-3
"

>


{/* =====================
    LOGIN BUTTON
===================== */}


<Link to="/login">


<motion.button

whileHover={{
y:-2
}}

whileTap={{
scale:0.97
}}

className="

h-11

px-6


rounded-xl


text-sm

font-semibold


text-[#01295A]


bg-white/80


border

border-slate-200


shadow-sm


hover:border-[#01295A]


hover:shadow-md


transition-all

duration-300


whitespace-nowrap

"

>

Login

</motion.button>


</Link>






{/* =====================
    START LEARNING
===================== */}


<Link to="/register">


<motion.button

whileHover={{
y:-2,
scale:1.02
}}

whileTap={{
scale:0.97
}}

className="

group


h-11

px-6


rounded-xl



flex

items-center

gap-2



text-sm

font-semibold



text-white



bg-[#01295A]



shadow-lg

shadow-blue-900/20



hover:bg-[#013A80]



transition-all

duration-300



whitespace-nowrap

"

>


<span>
Start Learning
</span>



<motion.span

className="
flex
items-center
"

whileHover={{
x:3
}}

>

<ArrowRight
size={16}
/>

</motion.span>



</motion.button>


</Link>



</div>

);

}