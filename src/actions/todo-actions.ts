"use server";

import { db } from "@/db/drizzle/drizzle";
import { todo } from "@/db/drizzle/schema";
import { eq, not } from "drizzle-orm";
import { revalidatePath } from "next/cache";

export const getTodos = async () => {
    const todos = await db.select().from(todo).orderBy(todo.createdAt);
    return todos
}

export async function addTodo(formData: FormData) {
    const text = formData.get('text') as string;
    if(!text) return;
    await db.insert(todo).values({
        // id: Date.now(),
        id: Math.floor(1000 + Math.random() * 9000),
        text,
    });
    revalidatePath('/');
}

export const deleteTodo = async (id : number) => {
    await db.delete(todo).where(eq(todo.id, id));
    revalidatePath("/")
}

export const editTodo = async (id : number, text : string) => {
    await db.update(todo).set({text}).where(eq(todo.id, id));
    revalidatePath("/")
}

export const toggleTodo = async (id : number) => {
    await db.update(todo).set({done : not(todo.done)}).where(eq(todo.id, id));
    revalidatePath("/")
}