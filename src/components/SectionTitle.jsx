function SectionTitle({label,title,description,center=false}){


return(

<div

className={center ? "text-center" : ""}

>


<p className="
text-blue-400

uppercase

tracking-[4px]

text-xs

font-semibold
">

{label}

</p>




<h2 className="
text-4xl

md:text-5xl

font-bold

mt-4

leading-tight
">

{title}

</h2>





<p className={`
text-gray-400

mt-5

text-lg

max-w-3xl

leading-relaxed

${center ? "mx-auto" : ""}

`}>

{description}

</p>



</div>

)

}


export default SectionTitle;