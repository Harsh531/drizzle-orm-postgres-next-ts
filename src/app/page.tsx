import { getTodos } from "@/actions/todo-actions";
import AddTodo from "@/components/add-todo";
import TodoList from "@/components/todo-list";

export default async function Home() {
  const todos = await getTodos();
  console.log(todos, "todos");

  return (
    <div className="flex flex-col gap-4 p-4 overflow-hidden w-full h-screen">
      <h2 className="text-2xl font-semibold">Todo - Drizzle Postgres Next.ts</h2>

      <div className="flex flex-col gap-4  overflow-y-auto">
        <AddTodo />
        <TodoList todos={todos} />
      </div>

    </div>
  );
}