import { useState } from "react";
import { motion } from "framer-motion";

import {
  User,
  Phone,
  Mail,
  MapPin,
  GraduationCap,
  BookOpen,
  Send,
  MessageCircle,
  CheckCircle,
} from "lucide-react";


import ScaleIn from "../../../animations/ScaleIn";

import {
  buttonHover,
} from "../../../utils/animationVariants";

import studentEnquiryData from "./studentEnquiryData";



/**
 * ==========================================================
 * StudentEnquiryForm
 * ==========================================================
 *
 * Lead Generation Form
 *
 * Features:
 * ----------
 * ✅ Data driven fields
 * ✅ Validation
 * ✅ API ready
 * ✅ Success state
 * ✅ Premium UI
 *
 */



export default function StudentEnquiryForm(){


const initialState={

studentName:"",
parentName:"",
mobile:"",
email:"",
class:"",
exam:"",
medium:"",
learningMode:"",
city:"",
message:"",

};



const [formData,setFormData]=useState(initialState);

const [loading,setLoading]=useState(false);

const [success,setSuccess]=useState(false);



const handleChange=(e)=>{


setFormData({

...formData,

[e.target.name]:e.target.value,

});


};




const handleSubmit=async(e)=>{

e.preventDefault();



if(formData.mobile.length!==10){

alert("Please enter valid 10 digit mobile number");

return;

}



setLoading(true);



try{


/*

Future Backend API

await fetch(
studentEnquiryData.api.endpoint,
{
method:studentEnquiryData.api.method,
headers:{
"Content-Type":"application/json"
},
body:JSON.stringify(formData)
}
)

*/


console.log(
"Student Enquiry:",
formData
);



setSuccess(true);

setFormData(initialState);



}

catch(error){

console.log(error);

}

finally{

setLoading(false);

}


};




const inputClass=`

w-full

rounded-xl

border

border-slate-200

bg-white

px-4

py-3

text-sm

text-slate-700

outline-none

transition

focus:border-blue-500

focus:ring-2

focus:ring-blue-100

`;





return(


<ScaleIn>


<div

id="student-enquiry-form"

className="
rounded-3xl
border
border-slate-200
bg-white
p-6
shadow-xl
md:p-8
"

>



{/* Header */}


<div className="mb-8">


<div
className="
flex
items-center
gap-3
"
>


<div

className="
flex
h-12
w-12
items-center
justify-center
rounded-xl
bg-blue-50
text-blue-600
"

>

<MessageCircle size={24}/>

</div>



<div>


<h2
className="
text-2xl
font-extrabold
text-slate-900
"
>

Student Enquiry

</h2>


<p
className="
text-sm
text-slate-500
"
>

Get personalized counselling from TOPIQ experts

</p>


</div>


</div>


</div>





{/* Success */}


{
success &&

<div
className="
mb-6
flex
items-center
gap-3
rounded-xl
bg-green-50
p-4
text-sm
font-semibold
text-green-700
"
>


<CheckCircle size={20}/>


{studentEnquiryData.successMessage}


</div>


}






<form

onSubmit={handleSubmit}

className="
space-y-5
"

>






{/* Student Name */}

<div>


<label className="mb-2 block text-sm font-semibold text-slate-700">

Student Name

</label>



<div className="enquiry-field relative">


<User

size={18}

className="
absolute
left-3
top-3.5
text-slate-400
"

/>


<input

required

name="studentName"

value={formData.studentName}

onChange={handleChange}

placeholder="Enter student name"

className={`${inputClass} pl-10`}

/>



</div>


</div>







{/* Parent + Mobile */}


<div

className="
grid
gap-5
md:grid-cols-2
"

>


<div className="enquiry-field relative">
<User size={18} className="absolute left-3 top-3.5 text-slate-400" />
<input name="parentName" value={formData.parentName} onChange={handleChange} placeholder="Parent Name" className={`${inputClass} pl-10`} />
</div>




<div className="enquiry-field relative">


<Phone

size={18}

className="
absolute
left-3
top-3.5
text-slate-400
"

/>


<input

required

type="tel"

name="mobile"

value={formData.mobile}

onChange={handleChange}

placeholder="Mobile Number"

className={`${inputClass} pl-10`}

/>


</div>


</div>







{/* Email */}


<div className="enquiry-field relative">


<Mail

size={18}

className="
absolute
left-3
top-3.5
text-slate-400
"

/>



<input

type="email"

name="email"

value={formData.email}

onChange={handleChange}

placeholder="Email Address"

className={`${inputClass} pl-10`}

/>


</div>







{/* Class */}


<div className="enquiry-field relative">


<GraduationCap

size={18}

className="
absolute
left-3
top-3.5
text-slate-400
"

/>


<select

required

name="class"

value={formData.class}

onChange={handleChange}

className={`${inputClass} pl-10`}

>


<option value="">

Select Class

</option>


{
studentEnquiryData.classes.map(item=>(

<option key={item}>

{item}

</option>

))

}


</select>


</div>








{/* Exam + Medium */}



<div

className="
grid
gap-5
md:grid-cols-2
"

>


<div className="enquiry-field relative">
<BookOpen size={18} className="absolute left-3 top-3.5 text-slate-400" />
<select

name="exam"

value={formData.exam}

onChange={handleChange}

className={`${inputClass} pl-10`}

>

<option value="">

Select Exam

</option>


{
studentEnquiryData.exams.map(item=>(

<option key={item}>

{item}

</option>

))

}


</select>
</div>





<div className="enquiry-field relative">
<BookOpen size={18} className="absolute left-3 top-3.5 text-slate-400" />
<select

name="medium"

value={formData.medium}

onChange={handleChange}

className={`${inputClass} pl-10`}

>


<option value="">

Select Medium

</option>


{
studentEnquiryData.mediums.map(item=>(

<option key={item}>

{item}

</option>

))

}


</select>
</div>



</div>








{/* Learning Mode */}



<div className="enquiry-field relative">
<GraduationCap size={18} className="absolute left-3 top-3.5 text-slate-400" />
<select

name="learningMode"

value={formData.learningMode}

onChange={handleChange}

className={`${inputClass} pl-10`}

>


<option value="">

Preferred Learning Mode

</option>


{
studentEnquiryData.learningModes.map(item=>(

<option key={item}>

{item}

</option>

))

}


</select>
</div>







{/* City */}



<div className="enquiry-field relative">


<MapPin

size={18}

className="
absolute
left-3
top-3.5
text-slate-400
"

/>


<input

name="city"

value={formData.city}

onChange={handleChange}

placeholder="City / District"

className={`${inputClass} pl-10`}

/>


</div>








{/* Message */}


<div className="enquiry-field enquiry-message relative">
<MessageCircle size={18} className="absolute left-3 top-4 text-slate-400" />
<textarea

rows="4"

name="message"

value={formData.message}

onChange={handleChange}

placeholder="Your Message"

className={`${inputClass} pl-10`}

/>
</div>







{/* Button */}



<motion.button

{...buttonHover}

disabled={loading}

className="
flex
w-full
items-center
justify-center
gap-3
rounded-xl
bg-gradient-to-r
from-blue-600
via-indigo-600
to-cyan-500
px-6
py-4
font-semibold
text-white
shadow-lg
shadow-blue-200
disabled:opacity-60
"

>


{
loading
?
"Submitting..."
:
"Submit Enquiry"
}


<Send size={20}/>


</motion.button>





</form>



</div>


</ScaleIn>


)

}
