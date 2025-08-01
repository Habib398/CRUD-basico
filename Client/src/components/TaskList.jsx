import { useEffect, useState } from "react"
import { getAllTasks } from "../api/task.api";
import { TaskCard } from "./TaskCard";

export function TasksList(){
    //variable para obtener tareas y guardarlas en setTasks
    const [tasks, setTasks] = useState([]);

    //Esperar funcion para obtener datos
    useEffect(() => {
        async function loadTasks(){
            const res = await getAllTasks();
            console.log(res);
            setTasks(res.data);
        }
        loadTasks();
    }, []);

    //retorna tareas
    return <div>
        {tasks.map(task => (
            <TaskCard key={task.id} task={task}/>
        ))}
        </div>;
}