import React from 'react'
import { useEffect } from 'react';
import { useState } from 'react'

const TodoLocalStorage = () => {
    const[task, setTask] = useState("");
    const [tasks,setTasks] = useState([]);

     // loadTask from local storage
    useEffect(() =>{
        const saved = JSON.parse(localStorage.getItem("tasks"));

        if(saved){
            setTasks(saved);
        }
    },[])

    //save task
    const addTask =()=>{
        const newTasks =[...tasks,task];
        setTasks(newTasks);
        localStorage.setItem("tasks", JSON.stringify(newTasks));
        setTask("");
    };

  return (
    <div className='container'>
        <div className="row">
            <div className='col-md-6 border border-primary p-4'>
                <input 
                value={task}
                className='fotm-control'
                onChange={(e) => setTask(e.target.value)} />

                <button className='btn btn-primary' onClick={addTask}>Add Task</button>

                <ul>
                    {tasks.map((t,i)=>(
                         <li key={i}>{t}</li>
                    )
                    )}
                </ul>
            </div>
        </div>
    </div>
  )
}

export default TodoLocalStorage