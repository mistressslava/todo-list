import type {ToDo} from "../types/Todos.ts";

type TodoCardProps = {
    todo: ToDo,
}


export default function TodoCard(props: TodoCardProps) {

    return (
        <>
            <div key={props.todo.id} className={"todo-card"}>
                {props.todo.description}
            </div>
        </>
    )
}