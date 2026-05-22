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
    const ispremium = (user && user.isPremium == true) ? true : false;

    const handleLogout = async () => {
        await axios.post('http://localhost:8080/logout', {}, { withCredentials: true });
        setUser(null);
        navigate('/login');
    }

    const handlePayment = async () => {
        try {
            const response = await axios.post("http://localhost:8080/createOrder", {}, {
                withCredentials: true
            });

            const order = response.data;


            const options = {
                key: import.meta.env.VITE_RAZOR_PAY_TEST_KEY,
                amount: order.amount,
                currency: order.currency,
                order_id: order.id,

                name: "Task Manager APP",
                description: "Buy Premium",

                handler: async function (response) {

                    try {

                        const verifyPayment = await axios.post(
                            'http://localhost:8080/verifyPayment',
                            response,
                            { withCredentials: true }
                        );

                        console.log(verifyPayment.data);
                        if (verifyPayment.data.success) {
                            setUser(verifyPayment.data.user || { ...user, isPremium: true });
                            alert("Payment Success");
                        }

                    } catch (err) {
                        console.log("Error while verifying payemnt");
                    }
                },

                prefill: {
                    name: "Sahib",
                    email: "test@test.com",
                    contact: "9999999999",
                },

                theme: {
                    color: "#3399cc",
                },
            };

            const razor = new window.Razorpay(options);

            razor.on("payment.failed", function (response) {
                console.log("Payment Failed Response :", response);
                alert(response.error.description);
            })

            razor.open();
        } catch (err) {
            console.log(err + "Something Went Wrong");

        }
    }

    const gotoProfilePage = () => {
        navigate('/profile');
    }

    return (
        <>

            <div id="Outer-box">
                <div className="inner-box box1">

                    My Task Manager
                </div>

                <div className="inner-box box2">
                    <button>Task</button>
                    <button onClick={gotoProfilePage}>Profile</button>
                    <button>Setting</button>
                </div>

                <div className="inner-box box3">
                    {val}

                    <Button text="logout" onClick={handleLogout}></Button>
                    {!ispremium && <button onClick={handlePayment}>
                        Buy Premium
                    </button>}
                    {ispremium && <button>Premium User</button>}
                </div>
            </div>
        </>
    )
}
