import './Form.css'
import Button from './Button'
import { FaTimes } from "react-icons/fa";
import { useState } from 'react';

export default function TaskFormModal({ setisOpen, handleSubmit, handleChange, formData }) {
    return (
        <>
            <div className='overlay' onClick={() => setisOpen(false)}>
                <div className='modal' onClick={(e) => e.stopPropagation()}>
                    <div>
                        <div id='form-heading'>
                            <h2 style={{ width: "90%", textAlign: "center" }}>Create New Task</h2>
                            <div onClick={() => setisOpen(false)} style={{ width: "10%", color: "red", cursor: "pointer" }}> <FaTimes /> </div>
                        </div>
                        <form onSubmit={handleSubmit} id="Form-control">

                            <input onChange={handleChange} className='input' type="text" placeholder="Enter Task Name" value={formData.title} name='title' />


                            <select className='dropDown' name='status' value={formData.status} onChange={handleChange}  >
                                <option value="" disabled>Select Status</option>
                                <option value="Pending" className='options'>Pending</option>
                                <option value="Completed" className='options'>Completed</option>
                            </select>

                            <textarea
                                onChange={handleChange}
                                className='input'
                                placeholder="Description"
                                value={formData.desc}
                                name='desc'
                            />
                            <Button text='Submit' />
                        </form>
                    </div>
                </div>
            </div>
        </>
    )
}