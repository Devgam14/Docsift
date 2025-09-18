import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { GoogleOAuthProvider } from "@react-oauth/google";
import { BrowserRouter } from "react-router-dom";
import App from "./pages/App.jsx";
import "virtual:uno.css";
const clientId =
`1013481929374-trqf7qvkspjn2gb42ao461c6qaop009q.apps.googleusercontent.com`;
createRoot(document.getElementById("root")).render(
    <StrictMode>
        <BrowserRouter>
      <GoogleOAuthProvider clientId={clientId}>
            <App />
        </GoogleOAuthProvider>
        </BrowserRouter>
    </StrictMode>
);
