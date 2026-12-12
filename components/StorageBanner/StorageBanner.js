"use client";

import { AlertTriangle, X } from "lucide-react";
import { useTasks } from "@/context/TasksContext";
import styles from "./StorageBanner.module.css";

export default function StorageBanner() {
  const { storageError, dismissStorageError } = useTasks();
  if (!storageError) return null;

  return (
    <div className={styles.banner} role="alert">
      <AlertTriangle size={18} aria-hidden="true" />
      <span>{storageError}</span>
      <button type="button" onClick={dismissStorageError} aria-label="Dismiss">
        <X size={16} aria-hidden="true" />
      </button>
    </div>
  );
}
