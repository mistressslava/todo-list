import {useEffect, useState} from "react";
import axios from "axios";
import type {ToDo} from "../types/ToDoTasks.ts";
import ToDoForm from "./ToDoForm.tsx";

export default function ToDoPage() {

    const [todos, setToDos] = useState<ToDo[]>([]);

    useEffect(() => {
        axios.get("api/todo")
            .then((res) => setToDos(res.data))
            .catch((e) => console.log(e))
    }, []);

    function addToDo(newToDo: ToDo) {
        setToDos([...todos, newToDo])
    }


    return (
        <>
            <div>
                <h1>Your ToDos</h1>

                <div>
                    {todos.map((el) => (
                        <p key={el.id}>
                            {el.description}
                            Status: {el.status}
                        </p>
                    ))}
                </div>

                <ToDoForm todos={todos} onAddToDos={addToDo}/>
            </div>
        </>
    )
}