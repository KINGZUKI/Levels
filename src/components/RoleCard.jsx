import { Link } from "react-router-dom";


function RoleCard({title, description, link}){


return(

<Link

to={link}

className="
group

min-h-[320px]

rounded-2xl

p-8

bg-[#0b1224]

border

border-white/10

transition

duration-300

hover:border-white/30

hover:-translate-y-2

flex

flex-col

justify-between

"

>



<div>


<div className="
w-12
h-12

rounded-xl

bg-white/10

flex

items-center

justify-center

text-white

font-bold

text-lg

mb-8
">

{title.charAt(0)}

</div>




<h3 className="
text-3xl

font-bold

text-white
">

{title}

</h3>



<p className="
mt-4

text-gray-400

leading-relaxed
">

{description}

</p>



</div>





<div className="
mt-8

text-sm

font-semibold

text-white

flex

items-center

gap-2

group-hover:gap-4

transition-all
">

Explore {title}

<span>
→
</span>


</div>




</Link>


)

}


export default RoleCard;