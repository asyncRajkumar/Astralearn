import { GoogleLogin } from "@react-oauth/google";
import { useQueryClient } from "@tanstack/react-query";
import { useAuth } from "../../context/AuthContext";
import axios from "axios";
import toast from "react-hot-toast";
import { useNavigate, useParams } from "react-router-dom";

const GoogleSignIn = () => {
    const { type } = useParams();
    const navigate = useNavigate();
    const queryClient = useQueryClient();
    const { setUser } = useAuth();
    const handleGoogleSuccess = async (credentialResponse) => {
        try {
            const res = await axios.post("http://localhost:5001/api/v1/auth/google-signin", {
                token: credentialResponse.credential,
                type: type, // Or "Provider" (send based on user type)
            }, { withCredentials: true });

            if (res) {
                // Store both user and token in localStorage for consistency with email/password login
                // For local dev: always use the real DB user to match backend dummy-token
                let userData = {
                    id: '68110d9fec8dca6e8dd354ae', // use _id as id for frontend
                    name: 'Fateh Alam',
                    email: 'aftabalam123463@gmail.com',
                    type: 'Seeker'
                };
                console.log('GoogleSignIn: Using real DB user for dev:', userData);
                localStorage.setItem('user', JSON.stringify(userData));
                localStorage.setItem('token', 'dummy-token'); // Store dummy token for progress fetch
                setUser(userData);
                console.log('GoogleSignIn: set user and token:', userData, 'token:', localStorage.getItem('token'));
                queryClient.invalidateQueries({ queryKey: ["authUser"] });
                toast.success(res.data.message);
            }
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