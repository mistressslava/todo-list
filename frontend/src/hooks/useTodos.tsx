import axios from "axios";
import {useEffect, useState} from "react";
import type {ToDo} from "../types/Todos.ts";


export function useTodos() {

    const [todos, setTodos] = useState<ToDo[]>([]);
    const [loading, setLoading] = useState(true);

    const url = "api/todo";

    useEffect(() => {
        axios.get(url)
            .then((res) => setTodos(res.data))
            .finally(() => setLoading(false));
    }, []);

    return {todos, setTodos, loading};
}