"use client";
import { deleteTodo, editTodo, toggleTodo } from '@/actions/todo-actions';
import { TodoType } from '@/types/todo-types'

type Props = {
    todos: TodoType[]
}

export default function TodoList({ todos }: Props) {
    const handleToggle = async (id: number) => {
        await toggleTodo(id);
    }

    const handleEdit = async (id: number, text: string) => {
        await editTodo(id, `updated todo ${text}`);
    }

    const handleDelete = async (id: number) => {
        await deleteTodo(id);
    }
    return (
        <div className='flex flex-col gap-4'>
            {
                todos.length === 0 ?
                    <p>No todos yet !</p>
                    :
                    todos.map((todo) => (
                        <div key={todo.id} className={`flex items-center gap-2 px-4 py-2 rounded-sm border ${todo.done ? "bg-green-100" : "bg-gray-100"}`}>
                            <p className='flex-1'>{todo.text}</p>
                            {/* <p>{todo.done.toString()}</p> */}
                            <button onClick={() => handleEdit(todo.id, todo.text)} className='bg-blue-500 text-white'>Edit</button>
                            <button onClick={() => handleToggle(todo.id)} className={`${todo.done ? "bg-amber-500 text-white" : "bg-green-500 text-white"}`}>{todo.done ? "undo" : "done"}</button>
                            <button onClick={() => handleDelete(todo.id)} className='bg-red-500 text-white'>Delete</button>
                        </div>
                    ))
            }
        </div>
    )
}