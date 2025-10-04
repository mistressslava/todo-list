import ToDoForm from "./ToDoForm.tsx";
import {allPossibleTodos} from "./TodoStatus.ts";
import TodoColumn from "./TodoColumn.tsx";
import {useTodos} from "../hooks/useTodos.tsx";
import type {ToDo} from "../types/Todos.ts";

export default function ToDoPage() {

    const { todos, setTodos, loading } = useTodos();

    if (loading) return <p>Loading...</p>

    function addToDo(newToDo: ToDo) {
        setTodos([...todos, newToDo])
    }

    function onDelete(id: ToDo["id"]) {
        setTodos(old => old.filter(t => t.id !== id));
    }

    return (
        <>
            <h1>Your TODOs</h1>

            <div className="page">
                {
                    allPossibleTodos.map((status) => {
                        const filtered = todos.filter((todo) => todo.status === status)
                        return <TodoColumn key={status} todos={filtered} status={status} onDelete={onDelete}/>
                    })
                }

            </div>

            <ToDoForm todos={todos} onToDoChange={addToDo}/>
        </>
    )
}