function StatBox({title,value}){


return(

<div className="
bg-white/[0.05]
border
border-white/10
rounded-2xl
p-6
backdrop-blur-xl
">


<p className="
text-gray-400
text-sm
uppercase
tracking-widest
">

{title}

</p>


<h2 className="
text-4xl
font-bold
mt-3
">

{value}

</h2>


</div>

)

}


export default StatBox;