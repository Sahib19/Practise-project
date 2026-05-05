import Header from "../Components/Header"
import './login.css'
import Button from "../Components/Button"
import { useState } from "react"
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

export default function Login() {
    const { setUser } = useContext(AuthContext);
    const navigate = useNavigate();

    const [loginData, setLoginData] = useState({
        email: "",
        pwd: ""
    });

    const handleLoginChange = (e) => {
        let { name, value } = e.target;
        setLoginData((prev) => ({
            ...prev,
            [name]: value
        }))

    }

    const handleLoginSubmit = async (e) => {
        try {
            e.preventDefault();
            await axios.post("http://localhost:8080/login", loginData, { withCredentials: true });
            const userRes = await axios.get("http://localhost:8080/currentUser", { withCredentials: true });
            setUser(userRes.data);
            navigate('/');

        } catch (err) {
            console.log(err.response?.data);
        }

        setLoginData({
            email: "",
            pwd: ""
        })
    }

    const taketosignuppage = () => {
        navigate('/signup');
    }
    return (
        <>
            <Header />
            <div id="login-outer-box">
                <form id="login-form" onSubmit={(e) => handleLoginSubmit(e)}>
                    <label>Email</label>
                    <input name="email" type="email" placeholder="Enter Your Email" onChange={(e) => handleLoginChange(e)} value={loginData.email} required></input>
                    <label>PassWord</label>
                    <input name="pwd" type="password" placeholder="Enter Your Password" onChange={(e) => handleLoginChange(e)} value={loginData.pwd} required></input>

                    <Button text="Login"></Button>
                </form>

                <div className="login-footer">
                    <span>Don't have an account?</span>
                    <button type="button" className="signup-link" onClick={taketosignuppage}>
                        Sign up
                    </button>
                </div>
            </div>
        </>
    )
}