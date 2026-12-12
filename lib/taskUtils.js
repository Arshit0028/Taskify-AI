export const MAX_TEXT_LENGTH = 200;
export const MAX_TAGS = 5;
export const MAX_TAG_LENGTH = 20;

export const PRIORITIES = ["low", "medium", "high"];
const PRIORITY_RANK = { high: 0, medium: 1, low: 2 };

export const FILTERS = {
  all: "All",
  active: "Active",
  completed: "Completed",
};

export const SORTS = {
  newest: "Newest first",
  oldest: "Oldest first",
  dueDate: "Due date",
  priority: "Priority",
};

export function generateId() {
  if (typeof crypto !== "undefined" && crypto.randomUUID) {
    return crypto.randomUUID();
  }
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
}

export function parseTags(input) {
  if (Array.isArray(input)) input = input.join(",");
  if (!input) return [];
  const tags = String(input)
    .split(",")
    .map((t) => t.trim().toLowerCase().replace(/^#/, ""))
    .filter(Boolean)
    .map((t) => t.slice(0, MAX_TAG_LENGTH));
  return [...new Set(tags)].slice(0, MAX_TAGS);
}

export function validateTaskText(text, existingTasks = [], ignoreId = null) {
  const value = (text ?? "").trim();
  if (!value) return "Task can't be empty.";
  if (value.length > MAX_TEXT_LENGTH) {
    return `Task is too long (max ${MAX_TEXT_LENGTH} characters).`;
  }
  const duplicate = existingTasks.some(
    (t) =>
      t.id !== ignoreId &&
      !t.completed &&
      t.text.toLowerCase() === value.toLowerCase()
  );
  if (duplicate) return "You already have an active task with this name.";
  return null;
}

export function isValidDateString(value) {
  return (
    typeof value === "string" &&
    /^\d{4}-\d{2}-\d{2}$/.test(value) &&
    !Number.isNaN(new Date(`${value}T00:00:00`).getTime())
  );
}

export function createTask({ text, dueDate = null, priority = "medium", tags = [] }) {
  return {
    id: generateId(),
    text: text.trim(),
    completed: false,
    createdAt: Date.now(),
    dueDate: isValidDateString(dueDate) ? dueDate : null,
    priority: PRIORITIES.includes(priority) ? priority : "medium",
    tags: parseTags(tags),
  };
}

export function normalizeTask(raw) {
  if (!raw || typeof raw !== "object") return null;
  const text = typeof raw.text === "string" ? raw.text.trim() : "";
  if (!text) return null;

  const createdAt = Number.isFinite(Number(raw.createdAt))
    ? Number(raw.createdAt)
    : Number.isFinite(Number(raw.id))
      ? Number(raw.id)
      : Date.now();

  return {
    id: raw.id != null ? String(raw.id) : generateId(),
    text: text.slice(0, MAX_TEXT_LENGTH),
    completed: Boolean(raw.completed),
    createdAt,
    dueDate: isValidDateString(raw.dueDate) ? raw.dueDate : null,
    priority: PRIORITIES.includes(raw.priority) ? raw.priority : "medium",
    tags: parseTags(raw.tags),
  };
}

export function normalizeTasks(list) {
  if (!Array.isArray(list)) return [];
  const seen = new Set();
  return list
    .map(normalizeTask)
    .filter((t) => t && !seen.has(t.id) && seen.add(t.id));
}

export function filterTasks(tasks, filter, tag = null) {
  return tasks.filter((t) => {
    if (filter === "active" && t.completed) return false;
    if (filter === "completed" && !t.completed) return false;
    if (tag && !t.tags.includes(tag)) return false;
    return true;
  });
}

export function sortTasks(tasks, sortBy) {
  const list = [...tasks];
  switch (sortBy) {
    case "oldest":
      return list.sort((a, b) => a.createdAt - b.createdAt);
    case "dueDate":
      return list.sort((a, b) => {
        if (!a.dueDate && !b.dueDate) return b.createdAt - a.createdAt;
        if (!a.dueDate) return 1;
        if (!b.dueDate) return -1;
        return a.dueDate.localeCompare(b.dueDate);
      });
    case "priority":
      return list.sort(
        (a, b) =>
          PRIORITY_RANK[a.priority] - PRIORITY_RANK[b.priority] ||
          b.createdAt - a.createdAt
      );
    case "newest":
    default:
      return list.sort((a, b) => b.createdAt - a.createdAt);
  }
}

export function todayString() {
  const d = new Date();
  const pad = (n) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

export function isOverdue(task) {
  return Boolean(task.dueDate && !task.completed && task.dueDate < todayString());
}

export function formatDueDate(dueDate) {
  if (!dueDate) return "";
  const today = todayString();
  if (dueDate === today) return "Due today";
  return `Due ${new Date(`${dueDate}T00:00:00`).toLocaleDateString(undefined, {
    day: "numeric",
    month: "short",
    year: "numeric",
  })}`;
}
