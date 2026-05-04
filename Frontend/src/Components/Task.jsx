import axios from "axios"
import { useEffect, useState } from "react";
import TaskCard from "./TaskCard";
import './Task.css'

export default function TaskList({ fetchTask, deleteCard, task, handleSubmit, filter }) {
    const filteredTask = filter === "All" ? task : task.filter(t => t.status == filter);

    return (
        <>
            <div id="all-cards">
                {filteredTask.map((task) => {
                    return (
                        <TaskCard key={task._id} task={task} id={task._id} handleDelete={deleteCard} />
                    )
                })}
            </div>

        </>
    )
}