import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Link, useLocation } from "react-router-dom";

import {
  navigation,
  resourcesMenu,
  companyMenu,
} from "../../data/navigation";


export default function DesktopMenu() {


  const [activeDropdown, setActiveDropdown] = useState(null);

  const location = useLocation();


  const dropdownData = {

    resources: resourcesMenu,

    company: companyMenu,

  };


  const isDropdownActive = (type)=>{

    const pages =
    dropdownData[type]?.map(
      item=>item.path
    );

    return pages?.includes(
      location.pathname
    );

  };



return (

<nav
className="
hidden
lg:flex
items-center
gap-3
xl:gap-5
"
>


{
navigation.map((item)=>{


/* =========================
   Dropdown Menu
========================= */


if(item.dropdown){


const open =
activeDropdown === item.type;


const active =
isDropdownActive(item.type);



return (

<div

key={item.name}

className="relative"

onMouseEnter={()=>
setActiveDropdown(item.type)
}

onMouseLeave={()=>
setActiveDropdown(null)
}

>


<button

className={`
flex
items-center
gap-1

px-4
py-2.5

rounded-full

text-sm
font-semibold

transition-all
duration-300


${
open || active

?

"text-[#FE7C02] bg-orange-50"

:

"text-[#01295A] hover:bg-slate-50"

}

`}

>


{item.name}


<ChevronDown

size={15}

className={`
transition-transform
duration-300

${
open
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
open &&

(

<motion.div


initial={{
opacity:0,
y:15,
scale:.97
}}


animate={{
opacity:1,
y:0,
scale:1
}}


exit={{
opacity:0,
y:15,
scale:.97
}}


transition={{
duration:.25
}}


className="
absolute
top-14
left-1/2
-translate-x-1/2

w-[650px]

p-5

rounded-3xl

bg-white/95

backdrop-blur-xl

border
border-slate-200

shadow-xl

z-50
"

>


<div
className="
grid
grid-cols-2
gap-3
"
>


{
dropdownData[item.type].map(
(menu)=>{


const Icon = menu.icon;


return (

<Link

key={menu.name}

to={menu.path}


className="
group
flex
gap-4

p-4

rounded-2xl

hover:bg-orange-50

transition-all
duration-300
"


>


<div

className="
w-11
h-11

rounded-xl

flex
items-center
justify-center

bg-blue-50

text-[#01295A]

group-hover:bg-[#01295A]

group-hover:text-white

transition-all

"

>

<Icon size={20}/>

</div>



<div>


<div
className="
flex
items-center
gap-2
"
>

<h4
className="
text-sm
font-semibold
text-[#01295A]
"
>

{menu.name}

</h4>



{
menu.badge &&

<span

className="
text-[10px]

px-2
py-1

rounded-full

bg-orange-100

text-orange-600

font-bold

"

>

{menu.badge}

</span>

}


</div>



<p
className="
text-xs
text-slate-500
mt-1
"
>

{menu.description}

</p>


</div>



</Link>


)


}

)

}


</div>


</motion.div>

)

}

</AnimatePresence>


</div>


)


}




/* =========================
 Normal Navigation
========================= */


const active =
location.pathname === item.path;



return (

<Link

key={item.name}

to={item.path}


className={`

px-4
py-2.5

rounded-full

text-sm

font-semibold

transition-all

duration-300


${
item.highlight

?

"bg-[#FE7C02] text-white shadow-lg shadow-orange-200 hover:scale-105"

:

active

?

"text-[#FE7C02] bg-orange-50"

:

"text-[#01295A] hover:bg-slate-50"

}


`}


>


{item.name}


</Link>


)



})

}



</nav>


);


}