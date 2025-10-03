import {useEffect, useState} from "react";
import axios from "axios";
import type {ToDo} from "../types/Todos.ts";
import ToDoForm from "./ToDoForm.tsx";
import {allPossibleTodos} from "./TodoStatus.ts";
import TodoColumn from "./TodoColumn.tsx";

export default function ToDoPage() {

    const [todos, setToDos] = useState<ToDo[]>([]);

    if (!todos) return "Loading..."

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
            <h1>Your TODOs</h1>

            <div className="page">
                {
                    allPossibleTodos.map((status) => {
                        const filtered = todos.filter((todo) => todo.status === status)
                        return <TodoColumn todos={filtered} status={status}/>
                    })
                }

            </div>

            <ToDoForm todos={todos} onAddToDos={addToDo}/>
        </>
    )
}