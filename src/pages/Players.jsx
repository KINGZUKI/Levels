import SectionTitle from "../components/SectionTitle";
import DashboardCard from "../components/DashboardCard";


const players = [

    {
        name: "Ethan Williams",
        position: "ST",
        age: 17,
        club: "Academy FC",
        rating: 86,
        potential: 92
    },


    {
        name: "Noah Carter",
        position: "CAM",
        age: 18,
        club: "United Youth",
        rating: 82,
        potential: 90
    },


    {
        name: "Daniel Smith",
        position: "RW",
        age: 16,
        club: "City Academy",
        rating: 79,
        potential: 94
    },


    {
        name: "Leo Martinez",
        position: "CM",
        age: 19,
        club: "Future Stars",
        rating: 84,
        potential: 88
    }

];



function Players() {


    return (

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

                    label="PLAYER DATABASE"

                    title={
                        <>
                            Discover Football
                            <br />
                            Talent
                        </>
                    }

                    description="
Search, analyse and compare players from across the football world.
"

                />





                {/* Search */}

                <div className="
mt-16
bg-white/[0.04]
border
border-white/10
rounded-3xl
p-8
">


                    <input

                        placeholder="Search players..."

                        className="
w-full
bg-black/20
border
border-white/10
rounded-xl
px-6
py-4
text-white
outline-none
"

                    />



                    <div className="
grid
md:grid-cols-4
gap-5
mt-6
">


                        <button className="
bg-white/5
border
border-white/10
rounded-xl
p-4
">

                            Position

                        </button>



                        <button className="
bg-white/5
border
border-white/10
rounded-xl
p-4
">

                            Age

                        </button>



                        <button className="
bg-white/5
border
border-white/10
rounded-xl
p-4
">

                            Rating

                        </button>



                        <button className="
bg-white/5
border
border-white/10
rounded-xl
p-4
">

                            Potential

                        </button>



                    </div>


                </div>






                {/* Players */}

                <div className="
grid
md:grid-cols-2
lg:grid-cols-4
gap-8
mt-16
">


                    {
                        players.map((player) => (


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
space-y-3
text-gray-300
">


                                    <p>
                                        Age: {player.age}
                                    </p>


                                    <p>
                                        Club: {player.club}
                                    </p>


                                    <p>
                                        Overall: {player.rating}
                                    </p>


                                    <p>
                                        Potential: {player.potential}
                                    </p>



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

                                    View Profile

                                </button>



                            </DashboardCard>


                        ))

                    }



                </div>




            </div>


        </div>

    )

}


export default Players;