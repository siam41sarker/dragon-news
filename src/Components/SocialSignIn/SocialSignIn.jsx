import { FaFacebook } from "react-icons/fa";
import { FaTwitter } from "react-icons/fa6";
import { GrInstagram } from "react-icons/gr";
const SocialSignIn = () => {
    return (
        <div>
            <div className="join flex w-full justify-start join-vertical *:bg-base-200">
                <button className="btn join-item justify-start"><FaFacebook></FaFacebook> <p className="poppins text-[#403f3f]">Facebook</p></button>
                <button className="btn join-item justify-start"><FaTwitter></FaTwitter> <p className="poppins text-[#403f3f]">Twitter</p></button>
                <button className="btn join-item justify-start"><GrInstagram></GrInstagram> <p className="poppins text-[#403f3f]">Instagram</p></button>
            </div>
        </div>
    );
}

export default SocialSignIn;