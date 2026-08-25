import SectionTitle from "../components/SectionTitle";
import DashboardCard from "../components/DashboardCard";
import StatBox from "../components/StatBox";


function ScoutLearn(){


return(

<div className="
min-h-screen
bg-[#020617]
text-white
px-8
py-32
overflow-hidden
">


<div className="
max-w-7xl
mx-auto
">



<SectionTitle

label="SCOUT NETWORK"

title={
<>
Discover The Next
<br/>
Generation Of Talent
</>
}

description="
Levels helps scouts find players, analyse performances and create detailed football reports using data-driven insights.
"

/>





{/* Scout Dashboard */}

<div className="
mt-20
grid
lg:grid-cols-3
gap-8
">


<DashboardCard>


<p className="
text-gray-400
uppercase
tracking-widest
text-sm
">

Scout Dashboard

</p>



<h2 className="
text-4xl
font-bold
mt-6
">

Talent Search

</h2>



<p className="
text-gray-400
mt-4
">

Search thousands of players using football attributes, performance and potential.

</p>



<button className="
mt-8
bg-white
text-black
px-6
py-3
rounded-full
font-semibold
">

Explore Players

</button>


</DashboardCard>





<DashboardCard>


<h3 className="
text-xl
font-bold
">

Player Filters

</h3>



<div className="
mt-8
space-y-4
">


<div className="
bg-white/5
rounded-xl
p-4
">

Position

<span className="
float-right
text-blue-400
">

ST

</span>

</div>




<div className="
bg-white/5
rounded-xl
p-4
">

Age

<span className="
float-right
text-blue-400
">

16-21

</span>

</div>




<div className="
bg-white/5
rounded-xl
p-4
">

Potential

<span className="
float-right
text-blue-400
">

90+

</span>

</div>



</div>



</DashboardCard>





<DashboardCard>


<h3 className="
text-xl
font-bold
">

Shortlist

</h3>


<div className="
mt-8
space-y-5
">


<p>
⭐ Ethan Williams
</p>


<p>
⭐ Noah Carter
</p>


<p>
⭐ Daniel Smith
</p>



</div>


</DashboardCard>


</div>






{/* Analytics */}

<div className="
mt-20
">


<SectionTitle

label="SCOUTING DATA"

title="Analyse Every Detail"

description="
Turn observations into professional reports and make better recruitment decisions.
"

/>



<div className="
grid
md:grid-cols-4
gap-6
mt-10
">


<StatBox

title="Players Found"

value="2,540"

/>


<StatBox

title="Reports"

value="184"

/>


<StatBox

title="Shortlisted"

value="32"

/>


<StatBox

title="Success Rate"

value="94%"

/>


</div>


</div>






{/* Reports */}

<div className="
mt-20
bg-white/[0.04]
border
border-white/10
rounded-3xl
p-10
">


<h2 className="
text-4xl
font-bold
">

Professional Scouting Reports

</h2>



<div className="
grid
md:grid-cols-3
gap-6
mt-10
">


<div className="
bg-white/5
rounded-2xl
p-6
">

<h3 className="font-bold">
Technical
</h3>

<p className="text-gray-400 mt-3">
Ball control, finishing and creativity.
</p>

</div>



<div className="
bg-white/5
rounded-2xl
p-6
">

<h3 className="font-bold">
Physical
</h3>

<p className="text-gray-400 mt-3">
Speed, strength and endurance.
</p>

</div>



<div className="
bg-white/5
rounded-2xl
p-6
">

<h3 className="font-bold">
Potential
</h3>

<p className="text-gray-400 mt-3">
Future ability and development.
</p>

</div>


</div>


</div>





</div>


</div>

)

}


export default ScoutLearn;