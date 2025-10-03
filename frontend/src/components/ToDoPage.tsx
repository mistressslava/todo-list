import type {ToDo} from "../types/Todos.ts";
import ToDoForm from "./ToDoForm.tsx";
import {allPossibleTodos} from "./TodoStatus.ts";
import TodoColumn from "./TodoColumn.tsx";
import {useTodos} from "../hooks/useTodos.tsx";

export default function ToDoPage() {

    const { todos, setTodos, loading } = useTodos();

    if (loading) return <p>Loading...</p>

    function addToDo(newToDo: ToDo) {
        setTodos([...todos, newToDo])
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