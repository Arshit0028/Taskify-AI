"use client";

import { useTasks } from "@/context/TasksContext";
import styles from "./TaskFooter.module.css";

export default function TaskFooter() {
  const { tasks, activeCount, completedCount, toggleAll, clearCompleted } = useTasks();

  if (tasks.length === 0) return null;

  const allDone = activeCount === 0;

  return (
    <div className={styles.footer}>
      <span aria-live="polite">
        {activeCount} {activeCount === 1 ? "task" : "tasks"} left
      </span>
      <div className={styles.buttons}>
        <button type="button" className={styles.link} onClick={toggleAll}>
          {allDone ? "Mark all active" : "Mark all complete"}
        </button>
        <button
          type="button"
          className={styles.link}
          onClick={clearCompleted}
          disabled={completedCount === 0}
        >
          Clear completed ({completedCount})
        </button>
      </div>
    </div>
  );
}
