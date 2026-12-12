"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Calendar, Check, Pencil, Trash2, X } from "lucide-react";
import { useTasks } from "@/context/TasksContext";
import { formatDueDate, isOverdue, MAX_TEXT_LENGTH } from "@/lib/taskUtils";
import TaskFields from "@/components/TaskFields/TaskFields";
import styles from "./TaskItem.module.css";

export default function TaskItem({ task }) {
  const { toggleTask, deleteTask, updateTask, setTagFilter, tagFilter } = useTasks();
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(null);
  const [error, setError] = useState(null);
  const inputRef = useRef(null);

  useEffect(() => {
    if (editing) inputRef.current?.focus();
  }, [editing]);

  const startEdit = () => {
    setDraft({
      text: task.text,
      dueDate: task.dueDate ?? "",
      priority: task.priority,
      tags: task.tags.join(", "),
    });
    setError(null);
    setEditing(true);
  };

  const cancelEdit = () => {
    setEditing(false);
    setError(null);
  };

  const saveEdit = (e) => {
    e.preventDefault();
    const err = updateTask(task.id, draft);
    if (err) {
      setError(err);
      return;
    }
    setEditing(false);
  };

  const overdue = isOverdue(task);
  const checkboxId = `task-${task.id}`;

  return (
    <motion.li
      layout
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, x: -16 }}
      transition={{ duration: 0.2 }}
      className={`${styles.item} ${task.completed ? styles.done : ""} ${styles[task.priority]}`}
    >
      {editing ? (
        <form
          className={styles.editForm}
          onSubmit={saveEdit}
          onKeyDown={(e) => e.key === "Escape" && cancelEdit()}
          noValidate
        >
          <label htmlFor={`edit-${task.id}`} className="visually-hidden">
            Edit task
          </label>
          <input
            ref={inputRef}
            id={`edit-${task.id}`}
            className={`${styles.editInput} ${error ? styles.invalid : ""}`}
            value={draft.text}
            maxLength={MAX_TEXT_LENGTH + 20}
            onChange={(e) => {
              setDraft({ ...draft, text: e.target.value });
              if (error) setError(null);
            }}
            aria-invalid={Boolean(error)}
          />
          {error && (
            <p className={styles.error} role="alert">
              {error}
            </p>
          )}
          <TaskFields idPrefix={`edit-${task.id}`} values={draft} onChange={setDraft} />
          <div className={styles.editActions}>
            <button type="button" className={styles.secondary} onClick={cancelEdit}>
              <X size={16} aria-hidden="true" /> Cancel
            </button>
            <button type="submit" className={styles.primary}>
              <Check size={16} aria-hidden="true" /> Save
            </button>
          </div>
        </form>
      ) : (
        <>
          <input
            id={checkboxId}
            type="checkbox"
            className={styles.checkbox}
            checked={task.completed}
            onChange={() => toggleTask(task.id)}
            aria-label={`Mark "${task.text}" as ${task.completed ? "active" : "complete"}`}
          />

          <div className={styles.body}>
            <span className={styles.text} onDoubleClick={startEdit} title="Double-click to edit">
              {task.text}
            </span>

            <div className={styles.meta}>
              <span className={`${styles.badge} ${styles[`badge_${task.priority}`]}`}>
                {task.priority}
              </span>

              {task.dueDate && (
                <span className={`${styles.due} ${overdue ? styles.overdue : ""}`}>
                  <Calendar size={13} aria-hidden="true" />
                  {overdue ? "Overdue · " : ""}
                  {formatDueDate(task.dueDate)}
                </span>
              )}

              {task.tags.map((tag) => (
                <button
                  key={tag}
                  type="button"
                  className={`${styles.tag} ${tagFilter === tag ? styles.tagActive : ""}`}
                  onClick={() => setTagFilter(tag)}
                  aria-pressed={tagFilter === tag}
                  title={tagFilter === tag ? "Clear tag filter" : `Show only #${tag}`}
                >
                  #{tag}
                </button>
              ))}
            </div>
          </div>

          <div className={styles.actions}>
            <button
              type="button"
              className={styles.iconButton}
              onClick={startEdit}
              aria-label={`Edit "${task.text}"`}
              title="Edit"
            >
              <Pencil size={17} aria-hidden="true" />
            </button>
            <button
              type="button"
              className={`${styles.iconButton} ${styles.delete}`}
              onClick={() => deleteTask(task.id)}
              aria-label={`Delete "${task.text}"`}
              title="Delete"
            >
              <Trash2 size={17} aria-hidden="true" />
            </button>
          </div>
        </>
      )}
    </motion.li>
  );
}
