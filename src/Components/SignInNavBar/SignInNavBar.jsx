import { BsGoogle } from "react-icons/bs";
import { BsGithub } from "react-icons/bs";
const SignInNavBar = () => {
    return (
        <div className="flex flex-col space-y-3">
            <button className="btn btn-outline flex justify-start"><BsGoogle></BsGoogle> <p className="poppins text-[#403f3f]">Login with Google</p></button>
            <button className="btn btn-outline flex justify-start"><BsGithub></BsGithub><p className="poppins text-[#403f3f]">Login with GitHub</p></button>
        </div>
    );
}

export default SignInNavBar;