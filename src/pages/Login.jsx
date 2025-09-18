import { useState } from "react";
import axios from "axios";
import BuTton from "./components/button.jsx";
import { Link, useNavigate } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEye, faEyeSlash } from "@fortawesome/free-solid-svg-icons";

import Button from "./components/button.jsx";
import SignUpButton from "./components/signup.jsx";
import InputBox from "./components/Input box.jsx";
const Login = () => {
    const nav = useNavigate();
    const [hidden, sethidden] = useState(false);
    const visibilityChange = () => {
        sethidden(!hidden);
    };
    const [formData, setFormData] = useState({
        email: "",
        password: ""
    });
    const SetForm = e => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };
    const dataPost = async e => {
        e.preventDefault();
        try {
            const response = await axios.post(
                "http://localhost:4000/auth/login",
                formData
            );
            if (response.status === 200) {
                alert("successful");
                const Token = 
                response.data.token;
                localStorage.setItem('token', Token);
               const stored = localStorage.getItem("token")
               alert(stored)
                nav("/summarise")
            }
        } catch (error) {
            if (error.response) {
                // Server responded but with error code (4xx, 5xx)
                console.error("❌ Server Error:", error.response.data);
                alert(
                    `Server Error: ${
                        error.response.data.message || "Unknown error"
                    }`
                );
            } else if (error.request) {
                // Request was made but no response
                console.error("❌ No Response:", error.request);
                alert("No response from server. Check if backend is running.");
            } else {
                // Something else went wrong
                console.error("❌ Axios Error:", error.message);
                alert(`Axios Error: ${error.message}`);
            }
            //alert(`Fetch error:, ${error}`);
        }
          //  alert(`Error:, ${err}`);
        }
    return (
        <div className="flex w-[100vw] h-[100vh] justify-center items- center">
            <div
                className="flex justify-center  flex-col h-[50%] w-[80%]
            gap-[1rem] ml-[5%] mt-[40%] lg:ml-[13%]"
            >
                <h1 className="text-sec text-[1.5rem] text-left font-medium">
                    Welcome Back to Docsift{" "}
                </h1>
                <label className="text-accent text-[0.8rem]">
                    Enter Email-Address
                </label>
                <InputBox
                    type="Email"
                    placeholder="youremail@example.com"
                    value={formData.email}
                    onChange={SetForm}
                    name="email"
                    style={{ width: "90%" }}
                />
                <label className="text-accent text-left text-[0.8rem]">
                    Enter Password{" "}
                </label>
                <div className="flex items-center gap-2 w-[80vw]!">
                    <InputBox
                        type={hidden ? "text" : "password"}
                        onChange={SetForm}
                        value={formData.password}
                        name="password"
                        className="w-[70vw]"
                    />
                    <FontAwesomeIcon
                        icon={hidden ? faEye : faEyeSlash}
                        onClick={visibilityChange}
                        className="bg-primary text-[1.4rem] ml-[-0.5rem] text-sec
                    pt-[0.5rem] cursor-pointer"
                    />
                </div>
                <BuTton
                    className="w-[80%] lg:w-[80%] p-[0.6rem]
                    ml-[10%]
                   cursor-pointer font-medium mt-2 bg-sec border-0 rounded-[5px]
                   text-primary"
                    props="Submit"
                    onClick={dataPost}
                />

                <h3
                    className="text-gray-100 uppercase font-light text-[0.7rem]
                "
                >
                    Forgotten password
                </h3>
                <span
                    className="text-[1.4rem] text-accent uppercase text-center
                    mr-[1rem] lg:mr-[6rem]
                "
                >
                    or
                </span>
                <div className="flex justify-between items-center gap-4 w-full">
                    <Button
                        props="Continue with Google"
                        className="w-[50%] lg:py-4 py-2 md:py-[1rem] font-medium ml-[0.5rem]"
                    />
                    <Link
                        to="/register"
                        className="w-[50%] mr-[0.5rem] cursor-pointer"
                    >
                        <SignUpButton className="w-full py-4 font-medium cursor-pointer" />
                    </Link>
                </div>

                <footer className="px-6 py-4 text-sm text-gray-500">
                    Docsift © 2025 | Privacy | Contact
                </footer>
            </div>
        </div>
    );
};

export default Login;
