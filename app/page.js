"use client";
import React, { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CopilotPopup } from "@copilotkit/react-ui";
import { useCopilotAction } from "@copilotkit/react-core";
import { Sun, Moon, Trash2 } from "lucide-react";

export default function Home() {
  // state
  const [todos, setTodos] = useState([]);
  const [newTodo, setNewTodo] = useState("");
  const [dark, setDark] = useState(false);

  // ref so Copilot actions always see latest todos
  const todosRef = useRef(todos);
  useEffect(() => {
    todosRef.current = todos;
  }, [todos]);

  // ---------- LocalStorage: load on mount ----------
  useEffect(() => {
    try {
      const stored = localStorage.getItem("todos");
      if (stored) {
        const parsed = JSON.parse(stored);
        // ensure array
        if (Array.isArray(parsed)) {
          queueMicrotask(() => setTodos(parsed));
        }
      }
    } catch (e) {
      console.error("Failed to load todos from localStorage:", e);
    }

    // load theme
    try {
      const storedTheme = localStorage.getItem("theme");
      if (storedTheme === "dark") {
        queueMicrotask(() => setDark(true));
      }
    } catch (e) {
      // ignore
    }
  }, []);

  // ---------- LocalStorage: save whenever todos change ----------
  useEffect(() => {
    try {
      localStorage.setItem("todos", JSON.stringify(todos));
    } catch (e) {
      console.error("Failed to save todos to localStorage:", e);
    }
  }, [todos]);

  // save theme whenever it changes
  useEffect(() => {
    try {
      localStorage.setItem("theme", dark ? "dark" : "light");
    } catch (e) {
      // ignore
    }
  }, [dark]);

  // persist theme on document
  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);

  // ---------- CRUD helpers ----------
  const addTodo = (todoText) => {
    if (!todoText || todoText.trim() === "") return;
    const item = { id: Date.now(), text: todoText.trim() };
    setTodos((prev) => [item, ...prev]);
    setNewTodo("");
  };

  const deleteTodo = (id) => {
    setTodos((prev) => prev.filter((t) => t.id !== id));
  };

  // ---------- Copilot actions ----------
  // Add item via Copilot
  useCopilotAction({
    name: "addTodoItem",
    description: "Add a new todo item to the list",
    parameters: [
      {
        name: "todoText",
        type: "string",
        description: "The text to add",
        required: true,
      },
    ],
    handler: async ({ todoText }) => {
      // use the same addTodo helper so behavior is consistent
      addTodo(todoText);
      return { success: true };
    },
  });

  // Delete by index via Copilot (keeps compatibility with your original)
  // This uses todosRef to access the latest todos array at call time.
  useCopilotAction({
    name: "deleteTodoItem",
    description: "Delete a todo item from the list",
    parameters: [
      {
        name: "todoIndex",
        type: "number",
        description: "Index of todo to delete (0 = most recent)",
        required: true,
      },
    ],
    handler: async ({ todoIndex }) => {
      const current = todosRef.current || [];
      const item = current[todoIndex];
      if (item) {
        deleteTodo(item.id);
        return { success: true };
      }
      return { success: false, message: "Index out of range" };
    },
  });

  return (
    <main className="min-h-screen bg-gradient-to-b from-gray-100 to-white dark:from-[#0b0b0f] dark:to-[#030303] flex items-center justify-center p-6">
      <div className="w-full max-w-3xl mx-auto">
        <div className="relative">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="backdrop-blur-md bg-white/60 dark:bg-white/6 border border-gray-200 dark:border-neutral-800 rounded-2xl p-6 shadow-2xl"
          >
            <header className="flex items-center justify-between gap-4 mb-4">
              <div>
                <h1 className="text-xl font-medium text-gray-900 dark:text-gray-200">
                  Smarter tasks. Better productivity.
                </h1>

                <p className="text-sm text-gray-500 dark:text-gray-400">
                  Minimal, fast and delightful todos
                </p>
              </div>

              <div className="flex items-center gap-3">
                <button
                  onClick={() => setDark((d) => !d)}
                  aria-label="Toggle dark mode"
                  className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-white/6 transition"
                >
                  {dark ? (
                    <Sun className="w-5 h-5 text-yellow-400" />
                  ) : (
                    <Moon className="w-5 h-5 text-indigo-600" />
                  )}
                </button>

                <div className="text-sm text-gray-500 dark:text-gray-400">
                  {todos.length} items
                </div>
              </div>
            </header>

            <section className="mb-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <textarea
                  value={newTodo}
                  onChange={(e) => setNewTodo(e.target.value)}
                  placeholder="What would you like to do?"
                  rows={3}
                  className="col-span-2 resize-none p-3 rounded-lg border border-gray-200 dark:border-neutral-800 focus:outline-none focus:ring-2 focus:ring-indigo-300 dark:focus:ring-indigo-700 bg-transparent text-gray-900 dark:text-gray-100"
                />

                <div className="flex flex-col justify-between">
                  <button
                    onClick={() => addTodo(newTodo)}
                    className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold px-4 py-3 rounded-lg shadow-md transition"
                  >
                    Add Todo
                  </button>

                  <button
                    onClick={() => {
                      setNewTodo("");
                    }}
                    className="mt-3 w-full bg-white border border-gray-200 hover:bg-gray-50 dark:bg-transparent dark:border-neutral-800 text-gray-700 dark:text-gray-300 px-4 py-3 rounded-lg transition"
                  >
                    Clear
                  </button>
                </div>
              </div>
            </section>

            <section>
              <AnimatePresence>
                {todos.length > 0 ? (
                  <ul className="space-y-3">
                    {todos.map((todo, idx) => (
                      <motion.li
                        key={todo.id}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.98, height: 0 }}
                        transition={{ duration: 0.28 }}
                        className="flex items-center justify-between gap-4 p-4 rounded-xl bg-white dark:bg-neutral-900 border border-gray-100 dark:border-neutral-800 shadow-sm"
                      >
                        <div className="flex-1">
                          <div className="font-medium text-gray-800 dark:text-gray-100">
                            {todo.text}
                          </div>
                          <div className="text-xs text-gray-400 mt-1">
                            Added {new Date(Number(todo.id)).toLocaleString()}
                          </div>
                        </div>

                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => deleteTodo(todo.id)}
                            className="p-2 rounded-md hover:bg-red-50 dark:hover:bg-red-900 transition"
                            aria-label={`Delete todo ${idx}`}
                          >
                            <Trash2 className="w-5 h-5 text-red-500" />
                          </button>
                        </div>
                      </motion.li>
                    ))}
                  </ul>
                ) : (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="text-center text-gray-500 dark:text-gray-400 py-12"
                  >
                    No todos yet. Add your first one!
                  </motion.div>
                )}
              </AnimatePresence>
            </section>

            <footer className="mt-6 text-sm text-gray-500 dark:text-gray-400">
              Tip: Use the Copilot popup to add or remove todos via voice or
              commands.
            </footer>
          </motion.div>

          {/* Decorative center box glow */}
          <div className="pointer-events-none absolute -inset-1 rounded-2xl blur-2xl opacity-30 bg-gradient-to-r from-indigo-300 via-purple-300 to-pink-300 mix-blend-screen" />
        </div>

        <div className="mt-6 flex justify-center">
          <CopilotPopup
            instructions={
              "You are assisting the user as best as you can. Answer in the best way possible given the data you have."
            }
            labels={{ title: "Popup Assistant", initial: "Need any help?" }}
          />
        </div>
      </div>
    </main>
  );
}
