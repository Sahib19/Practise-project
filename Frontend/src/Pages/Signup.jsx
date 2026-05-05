import Header from "../Components/Header";
import Button from "../Components/Button";
import { useState, useContext } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import './login.css';

export default function Signup() {
    const { setUser } = useContext(AuthContext);
    const navigate = useNavigate();

    const [signupFormData, setSignupFormData] = useState({
        username: "",
        email: "",
        pwd: ""
    });

    const handleSignupChange = (e) => {
        let { name, value } = e.target;
        setSignupFormData((prev) => ({
            ...prev,
            [name]: value
        }))
    }

    const handleSignupSubmit = async (e) => {
        e.preventDefault();
        try {
            await axios.post("http://localhost:8080/signup", signupFormData, { withCredentials: true });
            const userRes = await axios.get("http://localhost:8080/currentUser", { withCredentials: true });
            setUser(userRes.data);
            navigate("/");
        } catch (err) {
            console.log(err.response?.data);
        }

        setSignupFormData({
            username: "",
            email: "",
            pwd: ""
        })

    }

    const taketologinpage = () => {
        navigate('/login');
    }

    return (
        <>
            <div>
                <Header />
                <div id="login-outer-box">
                    <form id="login-form" onSubmit={(e) => handleSignupSubmit(e)}>
                        <label>Username</label>
                        <input name="username" type="text" value={signupFormData.username} placeholder="Enter Your Username" onChange={(e) => handleSignupChange(e)} required></input>

                        <label>Email</label>
                        <input name="email" type="email" value={signupFormData.email} placeholder="Enter Your Email" onChange={(e) => handleSignupChange(e)} required></input>

                        <label>PassWord</label>
                        <input name="pwd" type="password" value={signupFormData.pwd} placeholder="Enter Your Password" onChange={(e) => handleSignupChange(e)} required></input>

                        <Button text="Signup" onClick={handleSignupSubmit}></Button>
                    </form>

                    <div className="login-footer">
                        <span>Already have an account?</span>
                        <button type="button" className="signup-link" onClick={taketologinpage}>
                            Login
                        </button>
                    </div>
                </div>
            </div>
        </>
    )
}