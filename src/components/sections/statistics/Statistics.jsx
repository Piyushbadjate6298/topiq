// src/components/sections/statistics/Statistics.jsx

import FadeUp from "../../../animations/FadeUp";
import StaggerContainer from "../../../animations/StaggerContainer";

import StatisticCard from "./StatisticCard";


import {
  Users,
  Trophy,
  BookOpen,
  Target,
} from "lucide-react";



const statisticsData = [

  {
    id:1,
    value:50000,
    suffix:"+",
    title:"Active Students",
    description:
      "Students preparing with TOPIQ",
    icon:Users,
  },


  {
    id:2,
    value:10000,
    suffix:"+",
    title:"Successful Selections",
    description:
      "Students achieved their goals",
    icon:Trophy,
  },


  {
    id:3,
    value:500,
    suffix:"+",
    title:"Mock Tests",
    description:
      "Exam-level practice tests",
    icon:BookOpen,
  },


  {
    id:4,
    value:95,
    suffix:"%",
    title:"Success Rate",
    description:
      "Improved student performance",
    icon:Target,
  },

];



export default function Statistics(){

return (

<section
id="statistics"
className="
py-20
bg-slate-50
"
>


<div
className="
container
mx-auto
max-w-7xl
px-6
lg:px-8
"
>


{/* Header */}

<FadeUp>

<div
className="
mx-auto
max-w-3xl
text-center
ui-section-header
"
>

<span
className="
inline-block
rounded-full
bg-blue-100
px-4
py-2
text-sm
font-semibold
text-blue-700
"
>

TOPIQ Achievements

</span>



<h2
className="
mt-6
text-4xl
font-extrabold
text-slate-900
md:text-5xl
"
>

Trusted By Thousands Of

<span
className="
block
bg-gradient-to-r
from-blue-600
to-cyan-500
bg-clip-text
text-transparent
"
>

Successful Aspirants

</span>


</h2>



<p
className="
mt-5
text-lg
text-slate-600
"
>

Our smart learning ecosystem helps students
improve preparation, accuracy and confidence.

</p>


</div>

</FadeUp>




{/* Cards */}

<StaggerContainer

className="
mt-14
grid
gap-8
sm:grid-cols-2
lg:grid-cols-4
ui-card-grid
"

>


{
statisticsData.map(
(item)=>(

<StatisticCard

key={item.id}

{...item}

/>

)

)
}


</StaggerContainer>



</div>


</section>

);

}
