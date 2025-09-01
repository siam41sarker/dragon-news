import { Link } from "react-router";
import profileIcon from "../../assets/user.png"
const Navbar = () => {
    return (
        <div className="grid md:grid-cols-12">
            <div className="col-span-6">

            </div>
            <div className="col-span-3 flex gap-3 items-center">
                <Link className="text-[#706f6f] text-lg poppins" to="/">Home</Link>
                <Link className="text-[#706f6f] text-lg poppins" to='/about'>About</Link>
                <Link className="text-[#706f6f] text-lg poppins" to='/career'>Career</Link>
            </div>
            <div  className="col-span-3 flex gap-3">
                <img src={profileIcon} alt="profile" />
                <button className="btn btn-neutral text-white poppins text-xl font-semibold bg-[#403f3f] w-[107px] h-11 flex justify-center">Login</button>
            </div>
        </div>
    );
}

export default Navbar;