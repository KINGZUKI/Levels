import SectionTitle from "../components/SectionTitle";
import DashboardCard from "../components/DashboardCard";
import StatBox from "../components/StatBox";


const squad = [

{
name:"Ethan Williams",
position:"ST",
rating:86
},

{
name:"Noah Carter",
position:"CAM",
rating:82
},

{
name:"Daniel Smith",
position:"RW",
rating:79
},

{
name:"Leo Martinez",
position:"CM",
rating:84
}

];



function Teams(){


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

label="TEAM MANAGEMENT"

title={
<>
Build Your Squad.
<br/>
Create Your Legacy.
</>
}

description="
Manage your club, analyse your squad and make decisions that shape your team's future.
"

/>






{/* Club Overview */}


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

Club

</p>


<h2 className="
text-4xl
font-bold
mt-5
">

NEXT XI FC

</h2>


<p className="
text-blue-400
mt-3
">

Professional Team

</p>



</DashboardCard>





<DashboardCard>


<p className="
text-gray-400
uppercase
tracking-widest
text-sm
">

Formation

</p>


<h2 className="
text-5xl
font-bold
mt-5
">

4-3-3

</h2>


<p className="
text-blue-400
mt-3
">

Attacking Style

</p>



</DashboardCard>






<DashboardCard>


<p className="
text-gray-400
uppercase
tracking-widest
text-sm
">

Team Rating

</p>


<h2 className="
text-5xl
font-bold
mt-5
">

84

</h2>


<p className="
text-blue-400
mt-3
">

Overall Squad

</p>



</DashboardCard>



</div>








{/* Squad */}


<div className="
mt-20
">


<SectionTitle

label="SQUAD"

title="Manage Players"

description="
Review your squad, compare performances and develop your players.
"

/>





<div className="
grid
md:grid-cols-2
lg:grid-cols-4
gap-8
mt-10
">


{

squad.map((player)=>(


<DashboardCard key={player.name}>


<h2 className="
text-2xl
font-bold
">

{player.name}

</h2>


<p className="
text-blue-400
mt-2
">

{player.position}

</p>



<div className="
mt-6
">

<p className="
text-gray-400
">

Overall Rating

</p>


<h3 className="
text-5xl
font-bold
">

{player.rating}

</h3>


</div>



<button className="
mt-6
w-full
bg-white
text-black
py-3
rounded-full
font-semibold
">

View Player

</button>



</DashboardCard>


))


}


</div>


</div>









{/* Tactics */}


<div className="
mt-20
grid
lg:grid-cols-2
gap-8
">



<DashboardCard>


<h2 className="
text-3xl
font-bold
">

Tactical Board

</h2>


<div className="
mt-8
bg-white/5
rounded-3xl
p-10
text-center
">


<h1 className="
text-7xl
font-bold
">

4-3-3

</h1>


<p className="
text-gray-400
mt-4
">

Possession Football

</p>


</div>


</DashboardCard>







<DashboardCard>


<h2 className="
text-3xl
font-bold
">

Club Objectives

</h2>



<div className="
mt-8
space-y-5
text-gray-300
">


<p>
🏆 Win League Title
</p>


<p>
⭐ Develop Youth Players
</p>


<p>
💰 Improve Squad Value
</p>


<p>
🌍 Discover New Talent
</p>


</div>



</DashboardCard>



</div>









{/* Analytics */}


<div className="
mt-20
">


<SectionTitle

label="TEAM ANALYTICS"

title="Performance Overview"

description="
Understand your team's strengths and improve where it matters.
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






</div>


</div>

)

}


export default Teams;