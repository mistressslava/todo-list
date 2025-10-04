import {type FormEvent, useState} from "react";
import axios from "axios";
import type {ToDo} from "../types/Todos.ts";

type ToDoFormProps = {
    todos: ToDo[];
    onToDoChange: (todo: ToDo) => void; //callback function
}

export default function ToDoForm(props: ToDoFormProps) {

    const [toDoForm, setToDoForm] = useState<ToDo>({description: ""} as ToDo);

    const newToDo: ToDo = {
        id: String(props.todos.length + 10000),
        description: toDoForm.description,
        status: "OPEN"
    };

    function handleSubmit(event:FormEvent<HTMLFormElement>) {
        event.preventDefault();

        axios.post("api/todo", newToDo)
            .then(() => {
                props.onToDoChange(newToDo);
                setToDoForm({ //reset form
                    description: ""
                }as ToDo);
            })
            .catch((error) => console.error(error))
    }

    return(
        <footer>
            <form onSubmit={handleSubmit} className="form-newTodo">
                <input
                    value={newToDo.description}
                    onChange={ (e) => setToDoForm({ ...newToDo, description: e.target.value})}
                    placeholder="Enter your new ToDo..."
                />
                <button>Save</button>
            </form>
        </footer>
    )

}