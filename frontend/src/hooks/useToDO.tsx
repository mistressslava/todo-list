import {useEffect, useState} from "react";
import type {ToDo} from "../types/Todos.ts";
import axios from "axios";


export function useToDO() {
    const [todos, setTodos] = useState<ToDo[]>([]);
    const [loading, setLoading] = useState(true)

    useEffect(() => {

        axios.get("api/todo")
            .then((res) => setTodos(res.data))
            .catch((e) => console.log(e))
            .finally(() => setLoading(false));
    }, [])

    if (loading) {
        return <p>Loading...</p>;
    }

    return todos;
}