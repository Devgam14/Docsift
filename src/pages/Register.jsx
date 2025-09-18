import { useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import GoogleAuth from "./components/googleAuth.jsx";
import Button from "./components/googlebutton.jsx";
import BuTton from "./components/button.jsx";
import InputBox from "./components/Input box.jsx";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEye, faEyeSlash } from "@fortawesome/free-solid-svg-icons";

const Register = () => {
    const [visible, setvisible] = useState(false);
    const navigate = useNavigate();
    const [formdata, setformdata] = useState({
        Firstname: "",
        Lastname: "",
        username: "",
        email: "",
        password: "",
        verifyPassword: ""
    });
    const visibleToggle = () => {
        setvisible(!visible);
    };
    const setData = e => {
        setformdata({
            ...formdata,
            [e.target.name]: e.target.value
        });
    };
    const dataPost = async e => {
        e.preventDefault();
        try {
            const response = await axios.post(
                "http://localhost:4000/auth/register",
                formdata,
                { headers: { "Content-Type": "application/json" } }
            );
            if (response.status === 201) {
                navigate("/login");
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
    };
    return (
        <div
            className="flex w-[100vw] h-fit items-center justify-center
      bg-primary"
        >
            <form
                className="flex flex-col gap-6 lg:w-[70%]   shadow-lg
                bg-thrd mt-[4rem]
    rounded-2xl p-8 border border-gray-200  text-accent lg:mt-[15%]"
                onSubmit={dataPost}
            >
                <h1 className="text-2xl font-bold text-sec text-center mb-2">
                    Create your account
                </h1>
                <div className="flex items-center w-full gap-[1rem]">
                    <div className="w-[50%]">
                        <label>First Name</label>
                        <InputBox
                            className="focus:text-sec w-full"
                            onChange={setData}
                            name="Firstname"
                            value={formdata.Firstname}
                        />
                    </div>
                    <div className="w-[50%]">
                        <label>Last Name</label>
                        <InputBox
                            className="focus:text-sec w-full"
                            onChange={setData}
                            name="Lastname"
                            value={formdata.Lastname}
                        />
                    </div>
                </div>

                <label>UserName</label>
                <InputBox
                    placeholder="Nickname"
                    onChange={setData}
                    name="username"
                    value={formdata.username}
                />
                <label>Email</label>
                <InputBox
                    type="email"
                    onChange={setData}
                    name="email"
                    value={formdata.email}
                />
                <label>Password</label>
                <div className="flex justify-center items-center">
                    <InputBox
                        onChange={setData}
                        name="password"
                        className="flex-1"
                        type={visible ? "text" : "password"}
                        value={formdata.password}
                    />
                    <FontAwesomeIcon
                        icon={visible ? faEye : faEyeSlash}
                        onClick={visibleToggle}
                        className="text-sec"
                    />
                </div>
                <label>Verify Password</label>
                <InputBox
                    type={visible ? "text" : "password"}
                    name="verifyPassword"
                    onChange={setData}
                    value={formdata.verifyPassword}
                />
                {formdata.verifyPassword &&
                formdata.password !== formdata.verifyPassword ? (
                    <p
                        className="text-red-400 font-bold
               text-[0.9rem]"
                    >
                        The password you entered now doesn't match
                    </p>
                ) : null}
                <BuTton
                    className="w-[100%] lg:w-[80%] p-[0.6rem]
                   cursor-pointer font-medium mt-8 bg-sec border-0 rounded-[5px]
                   text-primary lg:ml-[10%]"
                    props="Submit"
                    onClick={dataPost}
                />
                <p className="text-[1.5rem] text-sec text-center">Or</p>
                <GoogleAuth className="w-fill" />

                <Link to="/login">
                    <BuTton
                        className="w-[100%] lg:w-[80%] p-[0.6rem]
                   cursor-pointer font-medium bg-sec border-0 rounded-[5px]
                   text-primary lg:ml-[10%]"
                        props="Access your workspace"
                    />
                </Link>
            </form>
        </div>
    );
};
export default Register;
