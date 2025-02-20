import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App.jsx";
import "./index.css";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import SocketProvider from "./SocketProvider.jsx";
import ContextProvider from "./context/appContext.jsx";

const queryClient = new QueryClient();

createRoot(document.getElementById("root")).render(
	<SocketProvider>
	<StrictMode>
		<ContextProvider>
		<BrowserRouter>
			<QueryClientProvider client={queryClient}>
				<App />
			</QueryClientProvider>
		</BrowserRouter>
		</ContextProvider>
	</StrictMode>
	</SocketProvider>
);
