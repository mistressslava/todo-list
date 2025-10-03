import {useTodos} from "../hooks/useTodos.tsx";
import TodoColumn from "./TodoColumn.tsx";


export default function TodoDone() {

    const {todos, loading} = useTodos();

    if (loading) return <p>Loading...</p>

    const filtered = todos.filter((todo) => todo.status === "DONE");

    return (

        <>
            <h1>Your 'Done' TODOs</h1>

            <div className="columns">

                <TodoColumn todos={filtered} status={undefined}/>

            </div>

        </>
    )
}