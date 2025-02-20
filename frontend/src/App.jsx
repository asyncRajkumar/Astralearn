import { Navigate, Route, Routes } from "react-router-dom";
import Layout from "./components/layout/Layout";

import { GoogleOAuthProvider } from "@react-oauth/google";
import { useQuery } from "@tanstack/react-query";
import toast, { Toaster } from "react-hot-toast";
import AIGuru from "./aiGuru/AIGuru";
import Home from "./aiGuru/home/Home";
import Settings from "./aiGuru/sidebar/Settings";
import ChatRoom from "./components/ChatRoom";
import { axiosInstance } from "./lib/axios";
import LoginPage from "./pages/auth/LoginPage";
import ResetPassword from "./pages/auth/ResetPassword";
import SignUpPage from "./pages/auth/SignUpPage";
import EventDetail from "./pages/EventDetail";
import Events from "./pages/Events";
import HomePage from "./pages/HomePage";
import LandingPage from "./pages/LandingPage";
import NetworkPage from "./pages/NetworkPage";
import NewLandingPage from "./pages/NewLandingPage ";
import NotificationsPage from "./pages/NotificationsPage";
import PostPage from "./pages/PostPage";
import ProfilePage from "./pages/ProfilePage";
import { useSocket } from "./SocketProvider";

const clientId = import.meta.env.VITE_GOOGLE_OAUTH_CLIENT_ID;
function App() {
	const { isUserAvailable, setIsUserAvailable, setUserData } = useSocket();
	const { data: authUser, isLoading } = useQuery({
		queryKey: ["authUser"],
		queryFn: async () => {
			try {
				const res = await axiosInstance.get("/auth/me");
				if (res) {  ////For socket io
					!isUserAvailable ? setIsUserAvailable(true) : '';
					setUserData(res.data);
				}
				return res.data;
			} catch (err) {
				isUserAvailable ? setIsUserAvailable(false) : '' ////For socket io
				setUserData(null);
				if (err.response && err.response.status === 401) {
					return null;
				}
				toast.error(err.response.data.message || "Something went wrong");
			}
		},
	});

	console.log("User Data :", authUser);

	if (isLoading) return null;

	return (
		<>
			<GoogleOAuthProvider clientId={clientId}>
				<Routes>
					<Route element={<Layout />}>
						<Route path='/' element={authUser ? <HomePage /> : <Navigate to={"/landingpage"} />} />
						<Route path='/signup/:type' element={!authUser ? <SignUpPage /> : <Navigate to={"/"} />} />
						<Route path='/login' element={!authUser ? <LoginPage /> : <Navigate to={'/'} />} />
						<Route path='/notifications' element={authUser ? <NotificationsPage /> : <Navigate to={"/login"} />} />
						<Route path='/network' element={authUser ? <NetworkPage /> : <Navigate to={"/login"} />} />
						<Route path='/events' element={authUser ? <Events /> : <Navigate to={"/login"} />} />
						<Route path='/event/:eventId' element={authUser ? <EventDetail /> : <Navigate to={"/login"} />} />
						<Route path='/post/:postId' element={authUser ? <PostPage /> : <Navigate to={"/login"} />} />
						<Route path='/profile/:username' element={authUser ? <ProfilePage /> : <Navigate to={"/login"} />} />
						<Route path='/profile/seeker/:username' element={authUser ? <ProfilePage /> : <Navigate to={"/login"} />} />
						<Route path='/resetPassword' element={authUser ? <HomePage /> : <ResetPassword/>} />
						<Route path='/messages' element={authUser ? <ChatRoom /> : <Navigate to={"/"}/>} />
						{/* <Route path='/profile/connections' element={authUser  ? <SeekerProfilePage /> : <Navigate to={"/login"} />} /> */}
					</Route>
					<Route path="/landingpage" element={<NewLandingPage />} />
					<Route path="/type" element={!authUser ? <LandingPage /> : <Navigate to='/' />} />
					<Route path="/aiguru" element={<AIGuru/>}>
					    <Route path="" element={<Home/>}/>
					    <Route path="settings" element={<Settings/>}/>
					</Route>
				</Routes>
				<Toaster />
			</GoogleOAuthProvider>
		</>
	)
}

export default App;
