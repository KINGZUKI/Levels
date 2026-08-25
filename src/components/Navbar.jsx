import { Link, useLocation } from "react-router-dom";
import { IoMenuSharp } from "react-icons/io5";
import { IoMdClose } from "react-icons/io";
import { useState } from "react";

function Navbar() {
  const location = useLocation();
  const [open, setOpen] = useState(false);

  const links = [
    {
      name: "Players",
      path: "/players",
    },
    {
      name: "Scouting",
      path: "/scouting",
    },
    {
      name: "Teams",
      path: "/teams",
    },
  ];

  return (
    <nav
      className="
fixed
top-0
left-0
w-full
z-50
px-6
py-5
"
    >
      <div
        className="
max-w-7xl
mx-auto

flex
items-center
justify-between

bg-[#0b1224]/80

border
border-white/10

backdrop-blur-2xl

rounded-3xl

md:px-8
py-4
px-4

shadow-2xl
"
      >
        {/* Logo */}
        <Link
          to="/"
          className="
group
flex
items-center
gap-3
"
        >
          <div
            className="
w-7
h-7
sm:w-10
sm:h-10

rounded-xl

bg-gradient-to-br
from-blue-400
to-cyan-300

flex
items-center
justify-center

text-black

font-black

text-sm
sm:text-lg
"
          >
            L
          </div>

          <div>
            <h1
              className="
text-lg
sm:text-2xl
font-black
tracking-[4px]
"
            >
              LEVELS
            </h1>

            <p
              className="
text-[10px]
text-gray-400
tracking-[3px]
uppercase
"
            >
              Football Platform
            </p>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <div
          className="
hidden
md:flex
items-center
gap-2
bg-black/20
rounded-2xl
p-2
"
        >
          {links.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`
px-6
py-3

rounded-xl

text-sm

font-medium

transition-all

${
  location.pathname === link.path
    ? "bg-white text-black shadow-lg"
    : "text-gray-300 hover:text-white hover:bg-white/10"
}
`}
            >
              {link.name}
            </Link>
          ))}
        </div>

        {/* Desktop Login */}
        <Link
          to="/login"
          className="
hidden
md:block

relative
overflow-hidden

bg-gradient-to-r
from-blue-400
to-cyan-300

text-black

px-8
py-3

rounded-full

font-bold

shadow-lg

hover:scale-105

transition
"
        >
          Login
        </Link>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setOpen(true)}
          className="
md:hidden
text-white
z-[60]
"
        >
          <IoMenuSharp size={30} />
        </button>
      </div>

      {/* Overlay */}
      <div
        onClick={() => setOpen(false)}
        className={`
fixed
inset-0
bg-black/60
backdrop-blur-sm
transition-all
duration-300
md:hidden
${open ? "opacity-100 visible" : "opacity-0 invisible"}
`}
      />

      {/* Sidebar */}
      <div
        className={`
fixed
top-0
right-0

h-screen
w-[85%]
max-w-[360px]

bg-[#08101f]
border-l
border-white/10

backdrop-blur-3xl

shadow-2xl

z-[70]

flex
flex-col

transition-transform
duration-300
ease-out

${open ? "translate-x-0" : "translate-x-full"}

md:hidden
`}
      >
        {/* Header */}
        <div
          className="
flex
items-center
justify-between

px-6
py-6

border-b
border-white/10
"
        >
          <div>
            <h2 className="text-xl font-black tracking-[3px]">
              LEVELS
            </h2>
            <p className="text-xs text-gray-400 uppercase tracking-[2px]">
              Football Platform
            </p>
          </div>

          <button
            onClick={() => setOpen(false)}
            className="
w-10
h-10

rounded-xl

bg-white/5

flex
items-center
justify-center

hover:bg-white/10
transition
"
          >
            <IoMdClose size={24} />
          </button>
        </div>

        {/* Links */}
        <div
          className="
flex
flex-col

gap-3

p-6
"
        >
          {links.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              onClick={() => setOpen(false)}
              className={`
flex
items-center

px-5
py-4

rounded-2xl

font-medium

transition-all

${
  location.pathname === link.path
    ? "bg-gradient-to-r from-blue-400 to-cyan-300 text-black shadow-lg"
    : "bg-white/[0.03] text-gray-300 hover:bg-white/[0.08] hover:text-white"
}
`}
            >
              {link.name}
            </Link>
          ))}
        </div>

        {/* Bottom Section */}
        <div className="mt-auto p-6">
          <Link
            to="/login"
            onClick={() => setOpen(false)}
            className="
w-full

bg-gradient-to-r
from-blue-400
to-cyan-300

text-black

font-bold

py-4

rounded-2xl

flex
items-center
justify-center

shadow-lg

hover:scale-[1.02]
transition
"
          >
            Login
          </Link>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;