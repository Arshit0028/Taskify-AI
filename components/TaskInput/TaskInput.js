"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { useTasks } from "@/context/TasksContext";
import { MAX_TEXT_LENGTH } from "@/lib/taskUtils";
import TaskFields from "@/components/TaskFields/TaskFields";
import styles from "./TaskInput.module.css";

const EMPTY_FIELDS = { dueDate: "", priority: "medium", tags: "" };

export default function TaskInput() {
  const { addTask } = useTasks();
  const [text, setText] = useState("");
  const [fields, setFields] = useState(EMPTY_FIELDS);
  const [error, setError] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    const err = addTask({ text, ...fields });
    if (err) {
      setError(err);
      return;
    }
    setText("");
    setFields(EMPTY_FIELDS);
    setError(null);
  };

  const remaining = MAX_TEXT_LENGTH - text.length;

  return (
    <form className={styles.form} onSubmit={handleSubmit} noValidate>
      <div className={styles.row}>
        <label htmlFor="new-task" className="visually-hidden">
          New task
        </label>
        <input
          id="new-task"
          className={`${styles.input} ${error ? styles.invalid : ""}`}
          type="text"
          placeholder="What needs to be done?"
          value={text}
          maxLength={MAX_TEXT_LENGTH + 20}
          onChange={(e) => {
            setText(e.target.value);
            if (error) setError(null);
          }}
          aria-invalid={Boolean(error)}
          aria-describedby="new-task-error"
          autoComplete="off"
        />
        <button type="submit" className={styles.addButton}>
          <Plus size={18} aria-hidden="true" />
          Add
        </button>
      </div>

      <div className={styles.meta}>
        <p id="new-task-error" className={styles.error} role="alert" aria-live="polite">
          {error}
        </p>
        {text.length > MAX_TEXT_LENGTH * 0.8 && (
          <span className={remaining < 0 ? styles.over : styles.counter}>
            {remaining} characters left
          </span>
        )}
      </div>

      <TaskFields idPrefix="new" values={fields} onChange={setFields} />
    </form>
  );
}
