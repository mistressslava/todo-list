import {type FormEvent, useState} from "react";
import axios from "axios";
import type {ToDo} from "../types/Todos.ts";

type ToDoFormProps = {
    todos: ToDo[];
    onAddToDos: (todo: ToDo) => void;
}

export default function ToDoForm(props: ToDoFormProps) {

    const [toDoForm, setToDoForm] = useState<ToDo>({
        id: "",
        description: "",
        status: "OPEN"
        }
    );

    const newToDo: ToDo = {
        id: String(props.todos.length + 1),
        description: toDoForm.description,
        status: "OPEN"
    };

    function handleSubmit(event:FormEvent<HTMLFormElement>) {
        event.preventDefault();

        axios.post("api/todo", newToDo)
            .then(() => {
                props.onAddToDos(newToDo);
                setToDoForm({
                    id: "",
                    description: "",
                    status: "OPEN"
                });
            })
            .catch((error) => console.error(error))
    }

    return(
        <footer>
            <form onSubmit={handleSubmit}>
                <input
                    value={newToDo.description}
                    onChange={ (e) => setToDoForm({ ...newToDo, description: e.target.value})}
                    placeholder="Enter your new ToDo..."
                />
            </form>
        </footer>
    )

}