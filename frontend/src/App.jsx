import { Navigate, Route, Routes } from "react-router-dom";
import Layout from "./components/layout/Layout";

import { useQuery } from "@tanstack/react-query";
import toast, { Toaster } from "react-hot-toast";
import { axiosInstance } from "./lib/axios";
import LoginPage from "./pages/auth/LoginPage";
import SignUpPage from "./pages/auth/SignUpPage";
import HomePage from "./pages/HomePage";
import LandingPage from "./pages/LandingPage";
import NetworkPage from "./pages/NetworkPage";
import NotificationsPage from "./pages/NotificationsPage";
import PostPage from "./pages/PostPage";
import ProfilePage from "./pages/ProfilePage";
import SeekerProfilePage from "./pages/SeekerProfilePage";
import { useSocket } from "./SocketProvider";

function App() {
	const {isUserAvailable,setIsUserAvailable,setUserData}=useSocket();
	const { data: authUser, isLoading } = useQuery({
		queryKey: ["authUser"],
		queryFn: async () => {
			try {
				const res = await axiosInstance.get("/auth/me");
				if(res){  ////For socket io
					!isUserAvailable ? setIsUserAvailable(true):'';
					setUserData(res.data);
				}
				return res.data;
			} catch (err) {
				isUserAvailable ? setIsUserAvailable(false):'' ////For socket io
				setUserData(null);
				if (err.response && err.response.status === 401) {
					return null;
				}
				toast.error(err.response.data.message || "Something went wrong");
			}
		},
	});

	console.log("User Data :",authUser);

	if (isLoading) return null;

	// return (
	// 	<Layout>
	// 		<Routes>
	// 			<Route path='/' element={authUser ? <HomePage /> : <Navigate to={"/login"} />} />
	// 			{/* <Route path='/' element={<LoginPage />} /> */}
	// 			<Route path="/landingpage" element={<LandingPage/>}/>
	// 			<Route path='/signup' element={!authUser ? <SignUpPage /> : <Navigate to={"/"} />} />
	// 			{/* <Route path='/login' element={!authUser ? <LoginPage /> : <Navigate to={"/"} />} /> */}
	// 			<Route path='/login' element={!authUser ? <LoginPage /> : <Navigate to={'/'} />} />
	// 			<Route path='/notifications' element={authUser ? <NotificationsPage /> : <Navigate to={"/login"} />} />
	// 			<Route path='/network' element={authUser ? <NetworkPage /> : <Navigate to={"/login"} />} />
	// 			<Route path='/post/:postId' element={authUser ? <PostPage /> : <Navigate to={"/login"} />} />
	// 			<Route path='/profile/:username' element={authUser ? <ProfilePage /> : <Navigate to={"/login"} />} />
	// 		</Routes>
	// 		<Toaster />
	// 	</Layout>
	// );

	return(
		<>
		<Routes>
			<Route element={<Layout/>}>
			        <Route path='/' element={authUser  ? <HomePage /> : <Navigate to={"/landingpage"} />} />
					<Route path='/signup/:type' element={!authUser  ? <SignUpPage /> : <Navigate to={"/"} />} />
					<Route path='/login' element={!authUser  ? <LoginPage /> : <Navigate to={'/'} />} />
					<Route path='/notifications' element={authUser  ? <NotificationsPage /> : <Navigate to={"/login"} />} />
					<Route path='/network' element={authUser  ? <NetworkPage /> : <Navigate to={"/login"} />} />
					<Route path='/post/:postId' element={authUser  ? <PostPage /> : <Navigate to={"/login"} />} />
					<Route path='/profile/:username' element={authUser  ? <ProfilePage /> : <Navigate to={"/login"} />} />
					<Route path='/profile/seeker/:username' element={authUser  ? <SeekerProfilePage /> : <Navigate to={"/login"} />} />
					{/* <Route path='/profile/connections' element={authUser  ? <SeekerProfilePage /> : <Navigate to={"/login"} />} /> */}
			</Route>
			<Route path="/landingpage" element={<LandingPage/>}/>
		</Routes>
		<Toaster/>
		</>
	)
}

export default App;
