import type {ToDo} from "../types/Todos.ts";

type TodoCardProps = {
    todos: ToDo
}


export default function TodoCard(props: TodoCardProps) {

    return (
        <>
            <div key={props.todos.id} className={"todo-card"}>
                {props.todos.description}
            </div>
        </>
    )
}