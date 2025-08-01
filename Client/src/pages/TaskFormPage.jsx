import {useForm} from "react-hook-form";
import { createTask, deleteTask } from "../api/task.api";
import {useNavigate, useParams} from 'react-router-dom'

// crear tareas
export function TaskFormPage(){
    const { register,
         handleSubmit,
         formState: {errors},
        } = useForm();
    const navigate = useNavigate()
    const params = useParams()
    console.log(params);

    //almacenar y mostrar datos de la tarea
    const onSubmit = handleSubmit (async data => {
        await createTask(data)
        navigate("/tasks");
    })

    //Formulario
    return (
        <div>
            <form onSubmit={onSubmit}>
                <input
                type="text"
                placeholder="title"
                {...register("title", {required:true})}/>
                {errors.title && <span>este campo es requerido</span>}
                
                <textarea
                rows="3"
                placeholder="Description"
                {...register("description", {required:true})}>
                </textarea>
                {errors.description && <span>este campo es requerido</span>}

                <button>Guardar</button>
            </form>

             {params.id && (
                <button onClick={async () => {const accepted = window.confirm('estas seguro?');
                    if (accepted) {
                        await deleteTask(params.id);
                        navigate("/tasks");
                    }
                }}
                >
                    Borrar
                </button>
            )}
            </div>
            );
        }