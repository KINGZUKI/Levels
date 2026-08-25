import SectionTitle from "../components/SectionTitle";
import DashboardCard from "../components/DashboardCard";
import StatBox from "../components/StatBox";


const prospects = [

{
name:"Ethan Williams",
position:"ST",
age:17,
potential:92,
status:"High Priority"
},

{
name:"Noah Carter",
position:"CAM",
age:18,
potential:90,
status:"Watching"
},

{
name:"Daniel Smith",
position:"RW",
age:16,
potential:94,
status:"Recommended"
}

];



function Scouting(){


return(

<div className="
min-h-screen
bg-[#020617]
text-white
px-8
py-32
">


<div className="
max-w-7xl
mx-auto
">


<SectionTitle

label="SCOUT CENTRE"

title={
<>
Find The Next
<br/>
Football Star
</>
}

description="
Analyse talent, create reports and discover players before they reach the spotlight.
"

/>





{/* Scout Overview */}


<div className="
grid
lg:grid-cols-3
gap-8
mt-16
">


<DashboardCard>


<p className="
text-gray-400
uppercase
tracking-widest
text-sm
">

Active Scouting

</p>


<h2 className="
text-5xl
font-bold
mt-5
">

128

</h2>


<p className="
text-blue-400
mt-3
">

Players monitored

</p>


</DashboardCard>





<DashboardCard>


<p className="
text-gray-400
uppercase
tracking-widest
text-sm
">

Reports Created

</p>


<h2 className="
text-5xl
font-bold
mt-5
">

46

</h2>


<p className="
text-blue-400
mt-3
">

This season

</p>


</DashboardCard>





<DashboardCard>


<p className="
text-gray-400
uppercase
tracking-widest
text-sm
">

Top Potential

</p>


<h2 className="
text-5xl
font-bold
mt-5
">

94

</h2>


<p className="
text-blue-400
mt-3
">

Highest rating found

</p>


</DashboardCard>



</div>








{/* Search Area */}


<div className="
mt-20
bg-white/[0.04]
border
border-white/10
rounded-3xl
p-8
">


<h2 className="
text-3xl
font-bold
">

Talent Search

</h2>



<div className="
grid
md:grid-cols-4
gap-5
mt-8
">


<div className="
bg-white/5
border
border-white/10
rounded-xl
p-5
">

Position

</div>



<div className="
bg-white/5
border
border-white/10
rounded-xl
p-5
">

Age Range

</div>



<div className="
bg-white/5
border
border-white/10
rounded-xl
p-5
">

Potential

</div>



<div className="
bg-white/5
border
border-white/10
rounded-xl
p-5
">

Location

</div>



</div>


</div>







{/* Prospects */}


<div className="
mt-20
">


<h2 className="
text-4xl
font-bold
">

Recommended Prospects

</h2>




<div className="
grid
md:grid-cols-3
gap-8
mt-10
">


{
prospects.map((player)=>(


<DashboardCard key={player.name}>


<h3 className="
text-2xl
font-bold
">

{player.name}

</h3>



<p className="
text-blue-400
mt-2
">

{player.position}

</p>



<div className="
mt-6
space-y-3
text-gray-300
">


<p>
Age: {player.age}
</p>


<p>
Potential: {player.potential}
</p>


<p>
Status: {player.status}
</p>



</div>




<button className="
mt-6
bg-white
text-black
w-full
py-3
rounded-full
font-semibold
">

Create Report

</button>



</DashboardCard>


))

}



</div>



</div>






{/* Analytics */}

<div className="
mt-20
">


<SectionTitle

label="SCOUTING ANALYTICS"

title="Make Better Decisions"

description="
Turn observations into structured reports and identify the right players for your club.
"

/>



<div className="
grid
md:grid-cols-4
gap-6
mt-10
">


<StatBox

title="Reports"
value="46"

/>


<StatBox

title="Shortlisted"
value="18"

/>


<StatBox

title="Matches Watched"
value="73"

/>


<StatBox

title="Success Rate"
value="91%"

/>


</div>


</div>






</div>


</div>

)

}


export default Scouting;