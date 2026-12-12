"use client";

import { PRIORITIES } from "@/lib/taskUtils";
import styles from "./TaskFields.module.css";

export default function TaskFields({ idPrefix, values, onChange }) {
  const set = (field) => (e) => onChange({ ...values, [field]: e.target.value });

  return (
    <div className={styles.fields}>
      <label className={styles.field} htmlFor={`${idPrefix}-due`}>
        <span className={styles.label}>Due date</span>
        <input
          id={`${idPrefix}-due`}
          type="date"
          className={styles.control}
          value={values.dueDate}
          onChange={set("dueDate")}
        />
      </label>

      <label className={styles.field} htmlFor={`${idPrefix}-priority`}>
        <span className={styles.label}>Priority</span>
        <select
          id={`${idPrefix}-priority`}
          className={styles.control}
          value={values.priority}
          onChange={set("priority")}
        >
          {PRIORITIES.map((p) => (
            <option key={p} value={p}>
              {p[0].toUpperCase() + p.slice(1)}
            </option>
          ))}
        </select>
      </label>

      <label className={`${styles.field} ${styles.grow}`} htmlFor={`${idPrefix}-tags`}>
        <span className={styles.label}>Tags (comma separated)</span>
        <input
          id={`${idPrefix}-tags`}
          type="text"
          className={styles.control}
          placeholder="work, urgent"
          value={values.tags}
          onChange={set("tags")}
        />
      </label>
    </div>
  );
}
