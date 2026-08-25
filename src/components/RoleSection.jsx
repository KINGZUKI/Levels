import RoleCard from "./RoleCard";


function RoleSection(){

return(

<section className="
py-24
px-8
bg-[#050816]
">


<div className="
max-w-7xl
mx-auto
">



<div className="
text-center
max-w-3xl
mx-auto
">


<p className="
text-blue-400
uppercase
tracking-[4px]
text-sm
">

Choose Your Role

</p>



<h2 className="
text-white
text-4xl
md:text-5xl
font-bold
mt-4
">

One Platform.
Different Football Journeys.

</h2>



<p className="
text-gray-400
mt-5
text-lg
">

Whether you are developing yourself, finding talent, or managing a team, Levels gives you the tools to move forward.

</p>


</div>






<div className="
grid
md:grid-cols-3
gap-6
mt-14
">



<RoleCard

title="Player"

description="
Create your football identity, track performances and showcase your development.
"

link="/learn/player"

/>




<RoleCard

title="Scout"

description="
Find players, analyse ability and build detailed scouting reports.
"

link="/learn/scout"

/>




<RoleCard

title="Manager"

description="
Manage squads, analyse teams and make smarter football decisions.
"

link="/learn/manager"

/>



</div>




</div>


</section>

)

}


export default RoleSection;