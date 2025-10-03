import type {TodoStatus} from "./TodoStatus.ts";
import type {ToDo} from "../types/Todos.ts";
import TodoCard from "./TodoCard.tsx";

type TodoColumnProps = {
    todos: ToDo[],
    status: TodoStatus,
}

export default function TodoColumn(props: TodoColumnProps) {

    return (
        <div className="columns">
            <h3>{props.status}</h3>
            <div className="inner">
                {props.todos.map((todo) => <TodoCard todo={todo}/>)}
            </div>
        </div>
    )
}