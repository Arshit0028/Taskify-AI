"use client";

import { X } from "lucide-react";
import { useTasks } from "@/context/TasksContext";
import { FILTERS, SORTS } from "@/lib/taskUtils";
import styles from "./Toolbar.module.css";

export default function Toolbar() {
  const {
    tasks,
    filter,
    setFilter,
    sortBy,
    setSort,
    tagFilter,
    setTagFilter,
    activeCount,
    completedCount,
  } = useTasks();

  const counts = { all: tasks.length, active: activeCount, completed: completedCount };

  return (
    <div className={styles.toolbar}>
      <div className={styles.filters} role="group" aria-label="Filter tasks">
        {Object.entries(FILTERS).map(([key, label]) => (
          <button
            key={key}
            type="button"
            className={`${styles.filter} ${filter === key ? styles.active : ""}`}
            onClick={() => setFilter(key)}
            aria-pressed={filter === key}
          >
            {label}
            <span className={styles.count}>{counts[key]}</span>
          </button>
        ))}
      </div>

      <div className={styles.right}>
        {tagFilter && (
          <button
            type="button"
            className={styles.tagChip}
            onClick={() => setTagFilter(tagFilter)}
            aria-label={`Remove tag filter #${tagFilter}`}
          >
            #{tagFilter} <X size={13} aria-hidden="true" />
          </button>
        )}

        <label className={styles.sort} htmlFor="sort">
          <span>Sort</span>
          <select id="sort" value={sortBy} onChange={(e) => setSort(e.target.value)}>
            {Object.entries(SORTS).map(([key, label]) => (
              <option key={key} value={key}>
                {label}
              </option>
            ))}
          </select>
        </label>
      </div>
    </div>
  );
}
