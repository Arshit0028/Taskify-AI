import { createTask, parseTags, PRIORITIES, isValidDateString } from "@/lib/taskUtils";

export const ACTIONS = {
  HYDRATE: "HYDRATE",
  ADD: "ADD",
  UPDATE: "UPDATE",
  TOGGLE: "TOGGLE",
  DELETE: "DELETE",
  TOGGLE_ALL: "TOGGLE_ALL",
  CLEAR_COMPLETED: "CLEAR_COMPLETED",
  SET_FILTER: "SET_FILTER",
  SET_SORT: "SET_SORT",
  SET_TAG_FILTER: "SET_TAG_FILTER",
  SET_STORAGE_ERROR: "SET_STORAGE_ERROR",
};

export const initialState = {
  tasks: [],
  filter: "all",
  sortBy: "newest",
  tagFilter: null,
  hydrated: false,
  storageError: null,
};

export function tasksReducer(state, action) {
  switch (action.type) {
    case ACTIONS.HYDRATE:
      return {
        ...state,
        tasks: action.tasks,
        hydrated: true,
        storageError: action.error ?? null,
      };

    case ACTIONS.ADD:
      return { ...state, tasks: [createTask(action.payload), ...state.tasks] };

    case ACTIONS.UPDATE: {
      const { id, changes } = action;
      return {
        ...state,
        tasks: state.tasks.map((t) => {
          if (t.id !== id) return t;
          const next = { ...t };
          if (typeof changes.text === "string") next.text = changes.text.trim();
          if ("dueDate" in changes) {
            next.dueDate = isValidDateString(changes.dueDate) ? changes.dueDate : null;
          }
          if (PRIORITIES.includes(changes.priority)) next.priority = changes.priority;
          if ("tags" in changes) next.tags = parseTags(changes.tags);
          return next;
        }),
      };
    }

    case ACTIONS.TOGGLE:
      return {
        ...state,
        tasks: state.tasks.map((t) =>
          t.id === action.id ? { ...t, completed: !t.completed } : t
        ),
      };

    case ACTIONS.DELETE: {
      const tasks = state.tasks.filter((t) => t.id !== action.id);
      return { ...state, tasks, tagFilter: keepTagFilter(tasks, state.tagFilter) };
    }

    case ACTIONS.TOGGLE_ALL: {
      const allDone = state.tasks.length > 0 && state.tasks.every((t) => t.completed);
      return {
        ...state,
        tasks: state.tasks.map((t) => ({ ...t, completed: !allDone })),
      };
    }

    case ACTIONS.CLEAR_COMPLETED: {
      const tasks = state.tasks.filter((t) => !t.completed);
      return { ...state, tasks, tagFilter: keepTagFilter(tasks, state.tagFilter) };
    }

    case ACTIONS.SET_FILTER:
      return { ...state, filter: action.filter };

    case ACTIONS.SET_SORT:
      return { ...state, sortBy: action.sortBy };

    case ACTIONS.SET_TAG_FILTER:
      return {
        ...state,
        tagFilter: state.tagFilter === action.tag ? null : action.tag,
      };

    case ACTIONS.SET_STORAGE_ERROR:
      return { ...state, storageError: action.error };

    default:
      return state;
  }
}

function keepTagFilter(tasks, tag) {
  return tag && tasks.some((t) => t.tags.includes(tag)) ? tag : null;
}
