import SectionTitle from "../components/SectionTitle";
import DashboardCard from "../components/DashboardCard";
import StatBox from "../components/StatBox";


function ManagerLearn(){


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

label="MANAGER HUB"

title={
<>
Build Your Team.
<br/>
Control Your Future.
</>
}

description="
Levels gives managers the tools to analyse squads, develop players and make smarter football decisions.
"

/>




{/* Club Dashboard */}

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

Club Overview

</p>



<h2 className="
text-4xl
font-bold
mt-6
">

NEXT XI FC

</h2>



<p className="
text-blue-400
mt-3
">

Manager Career

</p>




<div className="
mt-8
space-y-4
">


<p>
🏆 League Position: 3rd
</p>


<p>
⚽ Goals Scored: 62
</p>


<p>
🛡 Clean Sheets: 14
</p>


</div>



</DashboardCard>






<DashboardCard>


<h3 className="
text-xl
font-bold
">

Tactical Setup

</h3>



<div className="
mt-8
bg-white/5
rounded-2xl
p-6
text-center
">


<h2 className="
text-5xl
font-bold
">

4-3-3

</h2>


<p className="
text-gray-400
mt-3
">

Balanced Attack

</p>



</div>



</DashboardCard>







<DashboardCard>


<h3 className="
text-xl
font-bold
">

Squad Status

</h3>



<div className="
mt-8
space-y-5
">


<p>
🔥 Form: Excellent
</p>


<p>
💪 Fitness: 92%
</p>


<p>
⭐ Squad Rating: 84
</p>


</div>



</DashboardCard>




</div>








{/* Team Analytics */}

<div className="
mt-20
">


<SectionTitle

label="TEAM PERFORMANCE"

title="Understand Your Squad"

description="
Use data to improve performances, identify weaknesses and build a stronger team.
"

/>



<div className="
grid
md:grid-cols-4
gap-6
mt-10
">


<StatBox

title="Attack"

value="86"

/>


<StatBox

title="Defence"

value="82"

/>


<StatBox

title="Possession"

value="64%"

/>


<StatBox

title="Chemistry"

value="91"

/>


</div>



</div>







{/* Recruitment */}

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

Recruitment Centre

</h2>



<p className="
text-gray-400
mt-4
max-w-2xl
">

Find players that match your tactical vision and build the future of your club.

</p>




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

<h3 className="
font-bold
text-xl
">

Transfer Targets

</h3>


<p className="
text-gray-400
mt-3
">

12 recommended players

</p>


</div>





<div className="
bg-white/5
rounded-2xl
p-6
">

<h3 className="
font-bold
text-xl
">

Youth Development

</h3>


<p className="
text-gray-400
mt-3
">

8 academy prospects

</p>


</div>





<div className="
bg-white/5
rounded-2xl
p-6
">

<h3 className="
font-bold
text-xl
">

Player Growth

</h3>


<p className="
text-gray-400
mt-3
">

Track improvement

</p>


</div>



</div>


</div>







</div>


</div>

)

}


export default ManagerLearn;