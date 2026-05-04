import './Body.css'
import Card from './Card'
import Button from './Button'
import { FaPlus, FaClipboard, FaTimes } from "react-icons/fa";
import TaskFormModal from './Form.jsx'
import { useEffect, useState } from 'react';
import TaskList from './Task.jsx';
import axios from 'axios';


import { HiOutlineClock, HiOutlineCheck } from "react-icons/hi";

export default function Body() {
    const [isOpen, setisOpen] = useState(false);
    const [formData, setFormData] = useState({
        title: "",
        desc: "",
        status: ""
    })

    const [task, setTask] = useState([]);
    const [filter, setFilter] = useState("All");

    const [count, setCount] = useState({
        pendingCount: 0,
        completedCount: 0
    })

    const calculateTask = async () => {
        let pending = 0;
        let completed = 0;


        task.forEach(
            (t) => {
                if (t.status == "Completed") {
                    completed++;
                } else {
                    pending++;
                }
            })

        setCount({
            pendingCount: pending,
            completedCount: completed
        });
    }

    const handleSubmit = async (e) => {
        e.preventDefault();
        const res = await axios.post("http://localhost:8080/formData", formData, { withCredentials: true });

        console.log(res.data);

        setFormData({
            title: "",
            desc: "",
            status: ""
        })

        setisOpen(false);
    }
    //     onChange={(e) => setTitle(e.target.value)}
    // onChange={(e) => setDesc(e.target.value)}

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    }

    const fetchTask = async () => {
        try {
            const res = await axios.get("http://localhost:8080/getData", { withCredentials: true });
            setTask(res.data);
        } catch (err) {
            console.log(err);
        }
    }

    const deleteCard = async (id) => {
        try {
            await axios.delete(`http://localhost:8080/getData/${id}`, { withCredentials: true });
            setTask(prev => prev.filter(t => t._id !== id));
        } catch (err) {
            console.log("Error aa geya bhai !!!!");
        }
    }
    const hadleclickfilter = (e) => {
        setFilter(e.target.innerText);
    }
    useEffect(() => {
        fetchTask();
    }, [task]);

    useEffect(() => {
        calculateTask();
    }, [task]);

    return (
        <>
            <main id='main-body'>
                <div className='tagline-div'>
                    <div>Task Manager</div>
                    <div>Organise your Task Effiently</div>
                </div>
                <div id='card-div'>
                    <Card icon={<FaClipboard />} cardText="Total" count={count.pendingCount + count.completedCount} />
                    <Card icon={<HiOutlineClock />} cardText="Pending" count={count.pendingCount} />
                    <Card icon={<HiOutlineCheck />} cardText="Completed" count={count.completedCount} />
                </div>

                <div id='button-div'>
                    <div className='left-btn'>
                        <Button text="All" onClick={(e) => hadleclickfilter(e)} />
                        <Button text="Pending" onClick={(e) => hadleclickfilter(e)} />
                        <Button text="Completed" onClick={(e) => hadleclickfilter(e)} />
                    </div>
                    <div className='right-btn'>
                        <Button onClick={() => setisOpen(true)} text="Create new Task" icon={<FaPlus />} />
                    </div>
                </div>

                <div id='taskDiv'>
                    {isOpen && <TaskFormModal setisOpen={setisOpen} handleChange={handleChange} handleSubmit={handleSubmit} formData={formData} />}
                    <TaskList fetchTask={fetchTask} deleteCard={deleteCard} task={task} handleSubmit={handleSubmit} filter={filter} />

                </div>

            </main>
        </>
    )
}