import {useTodos} from "../hooks/useTodos.tsx";
import TodoColumn from "./TodoColumn.tsx";


export default function TodoInProgress() {

    const {todos, loading} = useTodos();

    if (loading) return <p>Loading...</p>

    const filtered = todos.filter((todo) => todo.status === "IN_PROGRESS");

    return (

        <>
            <h1>Your 'In Progress' TODOs</h1>

    <div className="columns">

    <TodoColumn todos={filtered} status={undefined} />

    </div>

    </>
)
}