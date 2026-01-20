import { addTodo } from '@/actions/todo-actions';

export default function AddTodo() {
    return (
        <div >
            <form action={addTodo} className='flex items-center gap-2 '>
                <input type="text" name="text" className='border '  />
                <button type="submit" className='outline'>Add todo</button>
            </form>
        </div>
    )
}
