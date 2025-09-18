// pages/Login.jsx
import { GoogleLogin } from "@react-oauth/google";
import axios from "axios"
import { decodeJwt } from "jose";
import clsx from "clsx";

export default function GoogleAuth({ className }) {
    const PostLogic = credentialResponse => {
        const token = credentialResponse.credential;
        const data = decodeJwt(token);
        const Info = JSON.stringify(data, null, 2);
        const { given_name , family_name , email} = Info
        
        const post = axios.post()
        
    };

    return (
        <div
            className={clsx(
                `flex justify-center items-center h-fit`,
                className
            )}
        >
            <GoogleLogin
                onSuccess={PostLogic}
                onError={() => {
                    alert("Login Failed 😢");
                }}
            />
        </div>
    );
}
