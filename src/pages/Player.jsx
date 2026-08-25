function Player(){

return(

<div className="
min-h-screen
bg-[#05070d]
text-white
px-8
py-20
">


<div className="
max-w-6xl
mx-auto
">


<h1 className="
text-5xl
font-bold
">

Player Career

</h1>


<p className="
text-gray-400
mt-3
">

Your football profile and development centre.

</p>



<div className="
mt-12
grid
md:grid-cols-3
gap-8
">


{/* Profile Card */}

<div className="
md:col-span-2
bg-white/5
border
border-white/10
rounded-3xl
p-8
">


<p className="
text-blue-400
uppercase
tracking-widest
text-sm
">

Player Profile

</p>



<h2 className="
text-4xl
font-bold
mt-5
">

Your Name

</h2>



<p className="
text-gray-400
mt-2
">

Position • Club • Age

</p>



<div className="
grid
grid-cols-3
gap-5
mt-10
">


<div>

<p className="
text-gray-400
">

Overall

</p>

<h3 className="
text-4xl
font-bold
">

85

</h3>

</div>



<div>

<p className="
text-gray-400
">

Potential

</p>

<h3 className="
text-4xl
font-bold
">

92

</h3>

</div>



<div>

<p className="
text-gray-400
">

Matches

</p>

<h3 className="
text-4xl
font-bold
">

24

</h3>

</div>


</div>


</div>




{/* Development */}

<div className="
bg-white/5
border
border-white/10
rounded-3xl
p-8
">


<h3 className="
text-2xl
font-bold
">

Development

</h3>



<div className="
mt-8
space-y-5
">


<div>

<div className="
flex
justify-between
">

<span>
Pace
</span>

<span>
86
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
w-[86%]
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
">

<span>
Finishing
</span>

<span>
82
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


</div>



</div>


</div>


</div>

)

}


export default Player;