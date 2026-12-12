"use client";

import { CopilotKit } from "@copilotkit/react-core";
import { ThemeProvider } from "@/context/ThemeContext";
import { TasksProvider } from "@/context/TasksContext";

import { AI_ENABLED } from "@/lib/config";

export default function Providers({ children }) {
  const app = (
    <ThemeProvider>
      <TasksProvider>{children}</TasksProvider>
    </ThemeProvider>
  );

  return AI_ENABLED ? <CopilotKit runtimeUrl="/api/copilotkit" showDevConsole={false}>{app}</CopilotKit> : app;
}
