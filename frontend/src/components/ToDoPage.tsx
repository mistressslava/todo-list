import {useEffect, useState} from "react";
import axios from "axios";

type ToDo = {
    id: string;
    description: string;
    status: string
}

export default function ToDoPage() {

    const [todo, setToDo] = useState<ToDo[]>([{
        id: "",
        description: "",
        status: ""
    }])

    useEffect(() => {
        axios.get("api/todo")
            .then((res) => setToDo(res.data))
            .catch((e) => console.log(e))
    }, []);

    return (
        <>
            <div>
                {todo.map((el) => (
                    <p key={el.id}>
                        {el.description}
                        <br/>
                        {el.status}
                    </p>
                ))}
            </div>
        </>
    )
}