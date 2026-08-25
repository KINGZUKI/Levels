import SectionTitle from "../components/SectionTitle";
import DashboardCard from "../components/DashboardCard";
import StatBox from "../components/StatBox";


function PlayerLearn(){


return(

<div className="
min-h-screen
bg-[#050816]
text-white
px-8
py-32
">


<div className="
max-w-7xl
mx-auto
">



<SectionTitle

label="PLAYER CAREER"

title={
<>
Your Football Identity.
<br/>
Built Over Time.
</>
}

description="
Levels helps players understand their game, track development and showcase their journey to the football world.
"

/>







{/* Main Profile */}


<div className="
mt-20

grid

lg:grid-cols-3

gap-6
">





<DashboardCard>


<p className="
text-gray-400

uppercase

tracking-widest

text-xs
">

Player Profile

</p>



<h2 className="
text-4xl

font-bold

mt-6
">

Alex Morgan

</h2>



<p className="
text-blue-400

mt-2
">

Striker • Forward

</p>




<div className="
mt-10

flex

items-end

gap-5
">


<h1 className="
text-7xl

font-bold
">

86

</h1>



<div>

<p className="
text-gray-400
">

Overall

</p>


<p className="
font-semibold
">

Current Level

</p>


</div>


</div>


</DashboardCard>







<DashboardCard>


<h3 className="
text-xl

font-bold
">

Career Progress

</h3>



<p className="
text-gray-400

mt-3
">

Development over seasons

</p>




<div className="
mt-8

space-y-6
">


<div>

<div className="
flex

justify-between

text-sm
">

<span>
Season 1
</span>

<span>
70%
</span>

</div>


<div className="
h-2

bg-white/10

rounded-full

mt-2
">

<div className="
h-full

w-[70%]

bg-blue-400

rounded-full
">

</div>

</div>


</div>





<div>

<div className="
flex

justify-between

text-sm
">

<span>
Season 2
</span>

<span>
82%
</span>

</div>


<div className="
h-2

bg-white/10

rounded-full

mt-2
">

<div className="
h-full

w-[82%]

bg-blue-400

rounded-full
">

</div>

</div>


</div>



</div>


</DashboardCard>







<DashboardCard>


<h3 className="
text-xl

font-bold
">

Current Form

</h3>



<div className="
mt-8

space-y-5
">


<p>
Goals <b>24</b>
</p>


<p>
Assists <b>12</b>
</p>


<p>
Matches <b>31</b>
</p>


<p>
Potential <b>92</b>
</p>


</div>



</DashboardCard>





</div>







{/* Analytics */}


<div className="
mt-24
">


<SectionTitle

label="PERFORMANCE"

title="Analyse Your Game"

description="
Turn matches into insights and understand where you improve.
"

/>




<div className="
grid

md:grid-cols-4

gap-5

mt-10
">


<StatBox title="PACE" value="88"/>

<StatBox title="FINISHING" value="84"/>

<StatBox title="VISION" value="81"/>

<StatBox title="FORM" value="90"/>


</div>


</div>









{/* Opportunity Section */}


<div className="
mt-24

border

border-white/10

rounded-3xl

p-10

bg-[#0b1224]
">


<h2 className="
text-3xl

font-bold
">

Get Discovered

</h2>


<p className="
text-gray-400

mt-4

max-w-2xl
">

Your performances create a football identity that can be viewed by scouts and managers looking for talent.

</p>


<button className="
mt-8

bg-white

text-black

px-8

py-3

rounded-full

font-semibold
">

Create Profile

</button>


</div>





</div>


</div>

)

}


export default PlayerLearn;