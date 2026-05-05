import Button from "./Button"
import './TaskCard.css'
import axios from "axios";

export default function TaskCard({ task, handleDelete }) {
    const isCompleted = task.status === "Completed";
    const onDelete = () => {
        const confirmDelete = window.confirm("Do you want to delete");
        if (!confirmDelete) return;
        handleDelete(task._id);
    };

    const onStatus = async () => {
        try {
            const res = await axios.patch(`http://localhost:8080/task/changeData/${task._id}`, { status: task.status, _id: task._id }, { withCredentials: true });
            console.log("Status updated:", res.data);
        } catch (err) {
            console.log("Error updating status:", err);
        }
    }


    return (
        <>
            <div id="card-outer">
                <div style={{ textDecoration: isCompleted ? "line-through" : "none" }} className="title">{task.title}</div>

                <div style={{ textDecoration: isCompleted ? "line-through" : "none" }} className="desc">{task.desc}</div>

                <div className="button">
                    <Button text="delete" onClick={onDelete} />
                    <Button text={isCompleted ? "Completed" : "pending"} onClick={onStatus} />
                </div>
            </div>
        </>
    )
}