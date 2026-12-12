"use client";

import { useEffect, useRef } from "react";
import { CopilotPopup } from "@copilotkit/react-ui";
import { useCopilotAction, useCopilotReadable } from "@copilotkit/react-core";
import { useTasks } from "@/context/TasksContext";

export default function AiAssistant() {
  const tasksApi = useTasks();
  const apiRef = useRef(tasksApi);
  useEffect(() => {
    apiRef.current = tasksApi;
  }, [tasksApi]);

  useCopilotReadable({
    description: "The user's current task list",
    value: tasksApi.tasks.map(({ id, text, completed, dueDate, priority, tags }) => ({
      id,
      text,
      completed,
      dueDate,
      priority,
      tags,
    })),
  });

  useCopilotAction({
    name: "addTask",
    description: "Add a new task to the list",
    parameters: [
      { name: "text", type: "string", description: "Task title", required: true },
      { name: "dueDate", type: "string", description: "Due date as YYYY-MM-DD", required: false },
      {
        name: "priority",
        type: "string",
        description: "low, medium or high",
        enum: ["low", "medium", "high"],
        required: false,
      },
      { name: "tags", type: "string[]", description: "Tags", required: false },
    ],
    handler: async ({ text, dueDate, priority, tags }) => {
      const error = apiRef.current.addTask({ text, dueDate, priority, tags });
      return error ? { success: false, error } : { success: true };
    },
  });

  useCopilotAction({
    name: "toggleTaskComplete",
    description: "Mark a task as complete, or back to active. Use the task id.",
    parameters: [{ name: "id", type: "string", description: "Task id", required: true }],
    handler: async ({ id }) => {
      if (!apiRef.current.tasks.some((t) => t.id === id)) {
        return { success: false, error: "Task not found" };
      }
      apiRef.current.toggleTask(id);
      return { success: true };
    },
  });

  useCopilotAction({
    name: "deleteTask",
    description: "Delete a task. Use the task id.",
    parameters: [{ name: "id", type: "string", description: "Task id", required: true }],
    handler: async ({ id }) => {
      if (!apiRef.current.tasks.some((t) => t.id === id)) {
        return { success: false, error: "Task not found" };
      }
      apiRef.current.deleteTask(id);
      return { success: true };
    },
  });

  useCopilotAction({
    name: "clearCompletedTasks",
    description: "Remove every completed task",
    handler: async () => {
      apiRef.current.clearCompleted();
      return { success: true };
    },
  });

  return (
    <CopilotPopup
      instructions="You manage the user's task list. Use the provided actions to add, complete or delete tasks. Refer to tasks by their text when talking to the user."
      labels={{ title: "Taskify Assistant", initial: "Hi! Ask me to add, complete or remove tasks." }}
    />
  );
}
