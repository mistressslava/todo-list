import {useParams} from "react-router-dom";
import {useEffect, useState} from "react";
import type {ToDo} from "../types/Todos.ts";
import axios from "axios";
import TodoCard from "./TodoCard.tsx";

export default function TodoDetails() {

    const {id} = useParams<{ id: string }>();
    const [todo, setTodo] = useState<ToDo>();

    useEffect(() => {
        if (!id) return;
        axios(`api/todo/${id}`)
            .then(res => setTodo(res.data))
            .catch((e) => console.log(e));
    }, [id]);

    // @ts-ignore
    return (
        <>
            {todo?.id !== undefined ? (
            <TodoCard todos={{
                id: todo?.id,
                description: todo?.description,
                status: todo?.status
            }} onToDoDelete={function (): void{}}/>
            ) : <p>No character found</p>}
        </>
    )
}