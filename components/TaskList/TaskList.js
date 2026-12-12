"use client";

import { AnimatePresence } from "framer-motion";
import { useTasks } from "@/context/TasksContext";
import TaskItem from "@/components/TaskItem/TaskItem";
import EmptyState from "@/components/EmptyState/EmptyState";
import styles from "./TaskList.module.css";

export default function TaskList() {
  const { visibleTasks, hydrated } = useTasks();

  if (!hydrated) {
    return (
      <div className={styles.loading} aria-busy="true">
        Loading tasks…
      </div>
    );
  }

  if (visibleTasks.length === 0) return <EmptyState />;

  return (
    <ul className={styles.list} aria-label="Tasks">
      <AnimatePresence initial={false}>
        {visibleTasks.map((task) => (
          <TaskItem key={task.id} task={task} />
        ))}
      </AnimatePresence>
    </ul>
  );
}
