import Navbar from "@/components/Navbar/Navbar";
import TaskInput from "@/components/TaskInput/TaskInput";
import Toolbar from "@/components/Toolbar/Toolbar";
import TaskList from "@/components/TaskList/TaskList";
import TaskFooter from "@/components/TaskFooter/TaskFooter";
import StorageBanner from "@/components/StorageBanner/StorageBanner";
import AiAssistant from "@/components/AiAssistant/AiAssistant";
import { AI_ENABLED } from "@/lib/config";
import styles from "./page.module.css";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className={styles.main}>
        <section className={styles.card} aria-labelledby="page-title">
          <div className={styles.heading}>
            <h1 id="page-title">My Tasks</h1>
            <p>Plan it, tick it off, keep it moving.</p>
          </div>

          <StorageBanner />
          <TaskInput />
          <Toolbar />
          <TaskList />
          <TaskFooter />
        </section>

        {AI_ENABLED && (
          <p className={styles.tip}>
            Tip: open the assistant (bottom right) and try “add a high priority
            task to call the bank tomorrow”.
          </p>
        )}
      </main>
      {AI_ENABLED && <AiAssistant />}
    </>
  );
}
