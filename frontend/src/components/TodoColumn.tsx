import type {TodoStatus} from "./TodoStatus.ts";
import type {ToDo} from "../types/Todos.ts";
import TodoCard from "./TodoCard.tsx";

type TodoColumnProps = {
    todos: ToDo[],
    status: TodoStatus | undefined,
    onDelete: (id: ToDo["id"]) => void;
}

export default function TodoColumn(props: TodoColumnProps) {

    return (
        <div className="columns">
            <h3>{props.status}</h3>
            <div className="inner">
                {props.todos.map((todo) => <TodoCard todos={todo} key={todo.id} onDelete={props.onDelete}/>)}
            </div>
        </div>
    )
}