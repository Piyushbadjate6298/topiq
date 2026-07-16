import { useState } from "react";
import { Link, useLocation } from "react-router-dom";

import {
  ChevronDown,
  X,
} from "lucide-react";

import {
  motion,
  AnimatePresence,
} from "framer-motion";


import {
  navigation,
  resourcesMenu,
  companyMenu,
} from "../../data/navigation";



export default function MobileMenu({
  isOpen,
  onClose,
}) {


const [openDropdown,setOpenDropdown]=useState(null);


const location = useLocation();



const dropdownData={

resources:resourcesMenu,

company:companyMenu,

};



const toggleDropdown=(type)=>{


setOpenDropdown(

openDropdown===type
?
null
:
type

);


};



const closeAll=()=>{

setOpenDropdown(null);

onClose();

};




return (


<AnimatePresence>


{
isOpen &&

<>


{/* Backdrop */}

<motion.div

initial={{opacity:0}}

animate={{opacity:1}}

exit={{opacity:0}}

onClick={onClose}


className="
fixed
inset-0

bg-black/30

backdrop-blur-sm

z-40

lg:hidden
"

/>



{/* Drawer */}

<motion.aside


initial={{
x:"100%"
}}

animate={{
x:0
}}

exit={{
x:"100%"
}}


transition={{
type:"spring",
stiffness:260,
damping:25
}}


className="
fixed
right-0
top-0

h-screen

w-[330px]

bg-white/95

backdrop-blur-xl

shadow-2xl

z-50

p-6

overflow-y-auto

lg:hidden
"


>


{/* Header */}

<div
className="
flex
items-center
justify-between
mb-8
"
>


<div>

<h2
className="
text-2xl
font-bold
text-[#01295A]
"
>

TOP<span className="text-[#FE7C02]">
IQ
</span>

</h2>


<p
className="
text-xs
text-slate-500
"
>

Smart Learning Platform

</p>


</div>



<button

onClick={onClose}

className="
w-10
h-10

rounded-full

bg-slate-100

flex
items-center
justify-center

hover:bg-slate-200

transition
"

>

<X size={20}/>

</button>


</div>





{/* Menu */}

<div
className="
flex
flex-col
gap-2
"
>


{
navigation.map((item)=>{


/* Dropdown */

if(item.dropdown){


const opened =
openDropdown===item.type;



return(


<div

key={item.name}

className="
rounded-2xl
overflow-hidden
"

>


<button

onClick={()=>toggleDropdown(item.type)}

className="
w-full

flex
items-center
justify-between

px-4
py-3

rounded-2xl

text-sm
font-semibold

text-[#01295A]

hover:bg-orange-50

transition
"

>

{item.name}


<ChevronDown

size={17}

className={`
transition-transform

${
opened
?
"rotate-180"
:
""
}

`}

/>


</button>





<AnimatePresence>


{
opened &&

<motion.div


initial={{
height:0,
opacity:0
}}

animate={{
height:"auto",
opacity:1
}}

exit={{
height:0,
opacity:0
}}


className="
pl-3
space-y-1
"


>


{
dropdownData[item.type].map((menu)=>{


const Icon=menu.icon;



return(


<Link

key={menu.name}

to={menu.path}

onClick={closeAll}


className="
flex
items-center
gap-3

p-3

rounded-xl

text-sm

text-slate-600

hover:bg-orange-50

hover:text-[#FE7C02]

transition
"

>


<div>

<Icon size={18}/>

</div>



<div>

<p
className="
font-semibold
"
>

{menu.name}

</p>


<p
className="
text-xs
text-slate-400
"
>

{menu.description}

</p>


</div>



</Link>


)


})

}


</motion.div>

}


</AnimatePresence>


</div>


)


}




/* Normal Link */


const active =
location.pathname===item.path;



return(


<Link

key={item.name}

to={item.path}

onClick={closeAll}


className={`

px-4
py-3

rounded-2xl

text-sm

font-semibold

transition


${
item.highlight

?

"bg-[#FE7C02] text-white"

:

active

?

"bg-orange-50 text-[#FE7C02]"

:

"text-[#01295A] hover:bg-orange-50"

}


`}

>


{item.name}


</Link>


)


})


}



</div>






{/* Bottom CTA */}

<div

className="
mt-8

pt-6

border-t

border-slate-200

flex
flex-col
gap-3
"

>


<Link

to="/login"

onClick={closeAll}


className="
w-full

text-center

py-3

rounded-full

border

border-[#01295A]

text-[#01295A]

font-semibold
"

>

Login

</Link>



<Link

to="/register"

onClick={closeAll}


className="
w-full

text-center

py-3

rounded-full

bg-[#FE7C02]

text-white

font-semibold

shadow-lg

shadow-orange-200
"

>

Start Learning

</Link>


</div>



</motion.aside>


</>

}


</AnimatePresence>


)

}