import type {TodoStatus} from "../components/TodoStatus.ts";

export type ToDo = {
    id: string,
    description: string,
    status: TodoStatus,
}