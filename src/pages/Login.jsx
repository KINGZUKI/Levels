import SectionTitle from "../components/SectionTitle";
import DashboardCard from "../components/DashboardCard";


const roles = [

{
title:"Player",
description:"Build your football profile, track progress and showcase your ability."
},

{
title:"Scout",
description:"Discover talent, create reports and find future stars."
},

{
title:"Manager",
description:"Manage squads, analyse performances and build your team."
}

];



function Login(){


return(

<div className="
min-h-screen
bg-[#020617]
text-white
px-8
py-32
">


<div className="
max-w-5xl
mx-auto
">



<SectionTitle

label="LEVELS ACCOUNT"

title={
<>
Enter Your
<br/>
Football World
</>
}

description="
Sign in to access your football dashboard and continue your journey.
"

/>





<div className="
grid
md:grid-cols-3
gap-8
mt-16
">


{

roles.map((role)=>(


<DashboardCard key={role.title}>


<h2 className="
text-3xl
font-bold
">

{role.title}

</h2>



<p className="
text-gray-400
mt-5
leading-relaxed
">

{role.description}

</p>



<button className="
mt-8
w-full
bg-white
text-black
py-3
rounded-full
font-semibold
">

Continue

</button>



</DashboardCard>


))


}


</div>







{/* Login Box */}


<div className="
mt-20
max-w-xl
mx-auto
bg-white/[0.04]
border
border-white/10
rounded-3xl
p-10
">


<h2 className="
text-3xl
font-bold
">

Sign In

</h2>



<div className="
mt-8
space-y-5
">



<input

placeholder="Email"

className="
w-full
bg-black/20
border
border-white/10
rounded-xl
px-5
py-4
outline-none
"

/>




<input

placeholder="Password"

type="password"

className="
w-full
bg-black/20
border
border-white/10
rounded-xl
px-5
py-4
outline-none
"

/>



<button className="
w-full
bg-blue-600
py-4
rounded-xl
font-bold
">

Login

</button>



</div>



<p className="
text-gray-400
text-center
mt-6
">

Don't have an account?
<span className="
text-white
ml-2
cursor-pointer
">

Create one

</span>

</p>



</div>







</div>


</div>

)

}


export default Login;