import { GoogleLogin } from "@react-oauth/google";
import { useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import toast from "react-hot-toast";
import { useNavigate, useParams } from "react-router-dom";

const GoogleSignIn = () => {
    const { type } = useParams();
    console.log("GoogleSignIn Type:", type);
    const navigate = useNavigate();
    const queryClient = useQueryClient();
    const handleGoogleSuccess = async (credentialResponse) => {
        console.log("credentialResponse :", credentialResponse);
        try {
            const res = await axios.post("http://localhost:5000/api/v1/auth/google-signin", {
                token: credentialResponse.credential,
                type: type, // Or "Provider" (send based on user type)
            }, { withCredentials: true });

            console.log("Logged in user:", res.data);
            if (res) {
                queryClient.invalidateQueries({ queryKey: ["authUser"] });
                toast.success(res.data.message)
            }
            console.log("credentialResponse :", credentialResponse)
        } catch (error) {
            if (error.response?.data?.message === 'missedProfileType') {
                toast("Select your profile type");
                return navigate('/type');
            }
            console.error("Google Sign-In Error:", error);
        }
    };

    return (
        <div>
            {/* <GoogleLogin
                onSuccess={handleGoogleSuccess}
                onError={() => console.log("Login Failed")}
            /> */}
         <div className="flex justify-center">
            <GoogleLogin
                type="standard"
                theme="outline"
                text="continue_with"
                shape="rectangular"
                onSuccess={handleGoogleSuccess}
                onError={() => toast.error("Google Sign-In Failed")}
            />
        </div>

        </div>
    );
};

export default GoogleSignIn;

// import { useGoogleLogin } from "@react-oauth/google";
// import { useQueryClient } from "@tanstack/react-query";
// import axios from "axios";
// import toast from "react-hot-toast";
// import { useNavigate, useParams } from "react-router-dom";

// const GoogleSignIn = () => {
//     const { type } = useParams();
//     const navigate = useNavigate();
//     const queryClient = useQueryClient();

//     const handleGoogleSuccess = async (credentialResponse) => {
//         console.log("credentialResponse :",credentialResponse);
//         try {
//             const res = await axios.post(
//                 "http://localhost:5000/api/v1/auth/google-signin",
//                 {
//                     token: credentialResponse.credential,
//                     type: type,
//                 },
//                 { withCredentials: true }
//             );

//             if (res) {
//                 queryClient.invalidateQueries({ queryKey: ["authUser"] });
//                 toast.success(res.data.message);
//             }
//         } catch (error) {
//             if (error.response?.data?.message === "missedProfileType") {
//                 toast("Select your profile type");
//                 return navigate("/type");
//             }
//             console.error("Google Sign-In Error:", error);
//         }
//     };

//     const login = useGoogleLogin({
//         onSuccess: handleGoogleSuccess,
//         onError: () => toast.error("Google Sign-In Failed"),
//     });

//     return (
//         <div>
//             {/* Custom Google Sign-In Button */}
//             <button
//                 onClick={login}
//                 className="px-4 py-1 flex items-center w-[80%] mx-auto gap-2 rounded-xl font-inika justify-center shadow border border-black transition-all"
//             >
//                <img src="/googleIcon.png" alt="Google" className="size-8"/> <p className="text-black text-lg">Continue with Google</p>
//             </button>
//         </div>
//     );
// };

// export default GoogleSignIn;
