"use client";

import { ClipboardList, PartyPopper, SearchX } from "lucide-react";
import { useTasks } from "@/context/TasksContext";
import styles from "./EmptyState.module.css";

export default function EmptyState() {
  const { tasks, filter, tagFilter, setFilter, setTagFilter } = useTasks();

  let Icon = ClipboardList;
  let title = "No tasks yet";
  let hint = "Add your first task above to get started.";
  let action = null;

  if (tasks.length > 0) {
    if (tagFilter) {
      Icon = SearchX;
      title = `No ${filter === "all" ? "" : filter + " "}tasks tagged #${tagFilter}`;
      hint = "Try another filter or clear the tag.";
      action = { label: "Clear tag filter", onClick: () => setTagFilter(tagFilter) };
    } else if (filter === "active") {
      Icon = PartyPopper;
      title = "All done!";
      hint = "You have no active tasks.";
    } else if (filter === "completed") {
      Icon = SearchX;
      title = "Nothing completed yet";
      hint = "Tick a task to mark it complete.";
      action = { label: "Show all tasks", onClick: () => setFilter("all") };
    }
  }

  return (
    <div className={styles.empty} role="status">
      <Icon size={36} className={styles.icon} aria-hidden="true" />
      <p className={styles.title}>{title}</p>
      <p className={styles.hint}>{hint}</p>
      {action && (
        <button type="button" className={styles.button} onClick={action.onClick}>
          {action.label}
        </button>
      )}
    </div>
  );
}
