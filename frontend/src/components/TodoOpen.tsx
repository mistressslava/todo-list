import {useTodos} from "../hooks/useTodos.tsx";
import TodoColumn from "./TodoColumn.tsx";


export default function TodoOpen() {

    const {todos, loading} = useTodos();

    if (loading) return <p>Loading...</p>

    const filtered = todos.filter((todo) => todo.status === "OPEN");

    return (

        <>
            <h1>Your 'Open' TODOs</h1>

            <div className="columns">

                <TodoColumn todos={filtered} status={undefined}/>

            </div>

        </>
    )
}