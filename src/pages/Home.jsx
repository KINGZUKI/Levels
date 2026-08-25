import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import RoleSection from "../components/RoleSection";
import AnalyticsPreview from "../components/AnalyticsPreview";
import HowItWorks from "../components/HowItWorks";


function Home(){

return(

<div

className="
min-h-screen

overflow-x-hidden

bg-[#050816]

text-white

"

>


<Navbar />


<main>


<Hero />


<RoleSection />


<AnalyticsPreview />


<HowItWorks />


</main>


</div>

)

}


export default Home;