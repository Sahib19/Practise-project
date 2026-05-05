import './Header.css'
import { useContext } from 'react'
import { AuthContext } from '../context/AuthContext'
import Button from './Button';
import axios from "axios";
import { useNavigate } from 'react-router-dom';

export default function Header() {
    const navigate = useNavigate();
    const { user, setUser } = useContext(AuthContext);
    const val = (user && user.username) ? user.username : "";

    const handleLogout = async () => {
        await axios.post('http://localhost:8080/logout', {}, { withCredentials: true });
        setUser(null);
        navigate('/login');


    }
    return (
        <>

            <div id="Outer-box">
                <div className="inner-box box1">

                    My Task Manager
                </div>

                <div className="inner-box box2">
                    <button>Task</button>
                    <button>Profile</button>
                    <button>Setting</button>
                </div>

                <div className="inner-box box3">
                    {val}

                    <Button text="logout" onClick={handleLogout}></Button>
                </div>
            </div>
        </>
    )
}
