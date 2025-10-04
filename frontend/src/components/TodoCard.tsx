import type {ToDo} from "../types/Todos.ts";
import axios from "axios";

type TodoCardProps = {
    todos: ToDo;
    onDelete: (id: ToDo["id"]) => void;
}

export default function TodoCard(props: TodoCardProps) {

    function deleteTodo() {
        const id = (props.todos as any).id ?? (props.todos as any)._id;
        if (!id) {
            console.warn("No id on todo:", props.todos);
            return;
        }
        axios.delete('api/todo/' + id)
            .then(() => props.onDelete(id))
            .catch(e => {
                console.log(e);
                if (e?.response?.status === 404) props.onDelete(id)
            });
    }

    return (
        <>
            <div key={props.todos.id} className={"todo-card"}>
                {props.todos.description}
                <div className="card-buttons">
                    <button>Change</button>
                    <button onClick={deleteTodo}>Delete</button>
                </div>
            </div>
        </>
    )
}