import SignInNavBar from "../SignInNavBar/SignInNavBar";
import SocialSignIn from "../SocialSignIn/SocialSignIn";

const RightLayout = () => {
    return (
        <div className="space-y-5">
            <h3 className="poppins font-bold text-xl text-[#403f3f]">Login With</h3>
            <SignInNavBar></SignInNavBar>
            <h3 className="poppins font-medium text-xl text-[#403f3f]">Find Us On</h3>
            <SocialSignIn></SocialSignIn>
        </div>
    );
}

export default RightLayout;