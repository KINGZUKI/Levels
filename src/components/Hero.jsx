function Hero(){

return(

<section className="
min-h-screen
pt-32
relative
flex
items-center
justify-center
text-white
overflow-hidden
px-6
">


{/* Background */}
<div className="
absolute
inset-0
bg-gradient-to-br
from-black
via-[#071426]
to-[#041b2d]
">
</div>


{/* Light effects */}
<div className="
absolute
top-32
right-20
w-96
h-96
bg-blue-500/20
rounded-full
blur-3xl
">
</div>


<div className="
absolute
bottom-10
left-20
w-72
h-72
bg-green-500/10
rounded-full
blur-3xl
">
</div>



{/* Main content */}

<div className="
relative
z-10
max-w-4xl
text-center
">


<p className="
text-blue-400
uppercase
tracking-[5px]
text-sm
mb-8
">

Football Development Platform

</p>



<h1 className="
text-5xl
md:text-6xl
font-bold
leading-tight
">

Build Your Football Future

<br/>

<span className="text-gray-300">

Powered By Real Data

</span>

</h1>



<p className="
mt-8
text-lg
md:text-xl
text-gray-400
max-w-2xl
mx-auto
leading-relaxed
">

A platform connecting players, scouts and managers.
Track progress, discover talent and analyse football careers.

</p>



<div className="
mt-12
flex
justify-center
gap-5
">


<button className="
bg-white
text-black
px-8
py-3
rounded-full
font-semibold
hover:scale-105
transition
">

Start Your Journey ⚽

</button>



<button className="
border
border-white/30
px-8
py-3
rounded-full
hover:bg-white
hover:text-black
transition
">

Learn More 📞 


</button>


</div>



</div>



</section>

)

}


export default Hero;