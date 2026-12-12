"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useReducer } from "react";
import { ACTIONS, initialState, tasksReducer } from "./tasksReducer";
import { filterTasks, normalizeTasks, sortTasks, validateTaskText } from "@/lib/taskUtils";
import { readJSON, writeJSON, STORAGE_KEYS } from "@/lib/storage";

const TasksContext = createContext(null);

export function TasksProvider({ children }) {
  const [state, dispatch] = useReducer(tasksReducer, initialState);

  useEffect(() => {
    let { value, error } = readJSON(STORAGE_KEYS.tasks, null);
    if (value == null && !error) {
      ({ value, error } = readJSON(STORAGE_KEYS.legacyTasks, []));
    }
    dispatch({
      type: ACTIONS.HYDRATE,
      tasks: normalizeTasks(value),
      error: error ? "Saved tasks couldn't be read, so the list starts empty." : null,
    });
  }, []);

  useEffect(() => {
    if (!state.hydrated) return;
    const error = writeJSON(STORAGE_KEYS.tasks, state.tasks);
    if (error && !state.storageError) {
      dispatch({
        type: ACTIONS.SET_STORAGE_ERROR,
        error: "Changes couldn't be saved in this browser (storage full or disabled).",
      });
    }
  }, [state.tasks, state.hydrated, state.storageError]);

  const addTask = useCallback(
    (fields) => {
      const error = validateTaskText(fields.text, state.tasks);
      if (error) return error;
      dispatch({ type: ACTIONS.ADD, payload: fields });
      return null;
    },
    [state.tasks]
  );

  const updateTask = useCallback(
    (id, changes) => {
      if ("text" in changes) {
        const error = validateTaskText(changes.text, state.tasks, id);
        if (error) return error;
      }
      dispatch({ type: ACTIONS.UPDATE, id, changes });
      return null;
    },
    [state.tasks]
  );

  const actions = useMemo(
    () => ({
      addTask,
      updateTask,
      toggleTask: (id) => dispatch({ type: ACTIONS.TOGGLE, id }),
      deleteTask: (id) => dispatch({ type: ACTIONS.DELETE, id }),
      toggleAll: () => dispatch({ type: ACTIONS.TOGGLE_ALL }),
      clearCompleted: () => dispatch({ type: ACTIONS.CLEAR_COMPLETED }),
      setFilter: (filter) => dispatch({ type: ACTIONS.SET_FILTER, filter }),
      setSort: (sortBy) => dispatch({ type: ACTIONS.SET_SORT, sortBy }),
      setTagFilter: (tag) => dispatch({ type: ACTIONS.SET_TAG_FILTER, tag }),
      dismissStorageError: () => dispatch({ type: ACTIONS.SET_STORAGE_ERROR, error: null }),
    }),
    [addTask, updateTask]
  );

  const derived = useMemo(() => {
    const visibleTasks = sortTasks(
      filterTasks(state.tasks, state.filter, state.tagFilter),
      state.sortBy
    );
    const activeCount = state.tasks.filter((t) => !t.completed).length;
    const allTags = [...new Set(state.tasks.flatMap((t) => t.tags))].sort();
    return {
      visibleTasks,
      activeCount,
      completedCount: state.tasks.length - activeCount,
      allTags,
    };
  }, [state.tasks, state.filter, state.sortBy, state.tagFilter]);

  const value = useMemo(() => ({ ...state, ...derived, ...actions }), [state, derived, actions]);

  return <TasksContext.Provider value={value}>{children}</TasksContext.Provider>;
}

export function useTasks() {
  const ctx = useContext(TasksContext);
  if (!ctx) throw new Error("useTasks must be used inside <TasksProvider>");
  return ctx;
}
