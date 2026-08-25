import { FaFacebook } from "react-icons/fa";
import { FaLinkedinIn } from "react-icons/fa6";
import { FaInstagram } from "react-icons/fa";
import { BsTwitterX } from "react-icons/bs";
import { Link } from "react-router-dom";


function Footer() {

    return(

        <footer className="py-10 text-center flex justify-center gap-6 flex-col items-center border-t-2 border-t-slate-600">
            <div className="flex gap-6 mb-6 ">
                <Link to="/">Home</Link>
                <Link to="/player">Player</Link>
                <Link to="/scouting">Scouting</Link>
                <Link to="/teams">Teams</Link>

            </div>

            <div className="flex gap-6 mb-6">
                <Link to="https://www.facebook.com" target="_blank" rel="noopener noreferrer">
                    <FaFacebook />
                </Link>
                <Link to="https://www.linkedin.com" target="_blank" rel="noopener noreferrer">
                    <FaLinkedinIn />
                </Link>
                <Link to="https://www.instagram.com" target="_blank" rel="noopener noreferrer">
                    <FaInstagram />
                </Link>
                <Link to="https://www.twitter.com" target="_blank" rel="noopener noreferrer">
                    <BsTwitterX />
                </Link>
            </div>
            <div>
                <p>© 2026 Football Levels. All rights reserved.</p>
            </div>
        </footer>

        
    )
}
export default Footer;