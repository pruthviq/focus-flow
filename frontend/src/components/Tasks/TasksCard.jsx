import { MoreVertical, Plus, Star, Trash } from "lucide-react";
import { useState } from "react";

import { strClean } from "../../packages/utils/helpers";

export default function TasksCard() {
  const d = new Date();
  const currTime = d.toLocaleTimeString("en-IN", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });
  console.log(currTime);

  const [tasks, setTasks] = useState([
    {
      id: 1,
      title: "Design landing page Design landing page",
      tag: "Work",
      tagColor: "bg-forest/10 text-forest",
      time: "9:00 AM",
      completed: true,
      important: true,
    },
    {
      id: 2,
      title: "Write project proposal",
      tag: "Work",
      tagColor: "bg-forest/10 text-forest",
      time: "11:00 AM",
      completed: false,
      important: false,
    },
    {
      id: 3,
      title: "Study for system design",
      tag: "Learning",
      tagColor: "bg-plum/10 text-plum",
      time: "1:00 PM",
      completed: true,
      important: false,
    },
    {
      id: 4,
      title: "Workout",
      tag: "Health",
      tagColor: "bg-sunset/15 text-sunset",
      time: "5:00 PM",
      completed: false,
      important: true,
    },
  ]);

  const tabs = [
    { name: "all", quantity: tasks.length },
    { name: "today", quantity: 0 },
    { name: "important", quantity: tasks.filter((t) => t.important).length },
    { name: "completed", quantity: tasks.filter((t) => t.completed).length },
  ];

  const [activeTab, setActiveTab] = useState("all");
  const [showAddTaskField, setShowAddTaskField] = useState(false);
  const [newTitle, setNewTitle] = useState("");
  const [date, setDate] = useState(currTime);

  function getVisibleTasks(tab) {
    const visibleTasks = tasks.filter((t) =>
      tab === "completed"
        ? t.completed
        : tab === "important"
          ? t.important
          : true,
    );
    return visibleTasks;
  }

  function addNewTitle(task) {
    const addTask = {
      id: tasks.length + 1,
      title: task.title,
      tag: "Work",
      tagColor: "bg-forest/10 text-forest",
      time: task.time,
      completed: task.completed || false,
      important: task.important || false,
    };
    setTasks((prev) => [...prev, addTask]);
    console.log(task);
    setNewTitle("");
    setDate("12:00");
    setShowAddTaskField(false);
  }

  return (
    <section className="w-full max-w-md rounded-2xl border-2 border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900">
      <header className="flex items-center justify-between">
        <h2 className="text-xl font-semibold">Tasks</h2>

        <div className="flex items-center gap-4">
          <button
            className="flex cursor-pointer items-center gap-1 rounded-lg bg-forest px-2 py-1 text-sm font-medium text-zinc-50 hover:bg-forest/90"
            onClick={() => setShowAddTaskField(true)}
          >
            <Plus />
            Add Task
          </button>

          <button className="cursor-pointer rounded-lg p-1.5 hover:bg-zinc-200 dark:hover:bg-zinc-800">
            <MoreVertical />
          </button>
        </div>
      </header>

      <nav className="my-2 flex justify-between gap-1 border-b border-zinc-400 dark:border-zinc-800">
        {tabs.map(({ name, quantity }) => (
          <span
            className="relative flex w-full cursor-pointer flex-col items-center pb-2 text-base font-semibold text-forest hover:bg-zinc-200 dark:hover:bg-zinc-800"
            key={name}
            onClick={() => {
              setActiveTab(name);
            }}
          >
            {name}
            <span>{quantity}</span>
            {activeTab === name && (
              <span className="absolute inset-x-0 bottom-0 h-0.5 bg-forest" />
            )}
          </span>
        ))}
      </nav>

      <ul>
        {showAddTaskField && (
          <li
            className="flex items-center justify-between border-b border-zinc-200 py-2 dark:border-zinc-800"
            onBlur={(e) => {
              if (!e.currentTarget.contains(e.relatedTarget)) {
                const title = strClean(newTitle);
                if (!title) return setShowAddTaskField(false);
                // console.log(title);
                addNewTitle({ title, time: date });
              }
            }}
          >
            <div className="flex min-w-0 flex-col gap-2">
              <input
                value={newTitle}
                className="px-2 py-1"
                autoFocus
                onChange={(e) => setNewTitle(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") e.currentTarget.blur();
                }}
                placeholder="Ex: Buy Eggs"
              />

              <div className="flex shrink items-center gap-2">
                {/* <span className="text-xs text-zinc-500 dark:text-zinc-400">
                  time
                </span> */}
                <input
                  className="rounded border border-zinc-400 bg-white px-3 py-2 text-zinc-800 scheme-light dark:border-zinc-600 dark:bg-zinc-800 dark:text-white dark:scheme-dark"
                  type="time"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                />

                <span className="rounded-lg bg-forest/10 px-2 py-1 text-xs font-medium text-forest">
                  tag
                </span>
              </div>
            </div>

            <div className="flex gap-2">
              <button
                className="rounded-lg p-1.5 text-red-400 hover:bg-zinc-200 dark:hover:bg-zinc-800"
                // onClick={() => {
                //   setTasks((prev) => prev.filter((t) => t.id !== id && t));
                // }}
              >
                <Trash />
              </button>

              <button
                className="rounded-lg p-1.5 hover:bg-zinc-200 dark:hover:bg-zinc-800"
                // onClick={() =>
                //   setTasks((prev) =>
                //     prev.map((task) =>
                //       task.id === id ? { ...task, important: !important } : task,
                //     ),
                //   )
                // }
              >
                <Star
                // className={`cursor-pointer ${important && "fill-amber-400 stroke-amber-400"} text-zinc-500`}
                />
              </button>
            </div>
          </li>
        )}

        {getVisibleTasks(activeTab).map(
          ({ id, title, time, tag, important, completed }) => (
            <li
              className="flex items-center justify-between border-b border-zinc-200 py-2 dark:border-zinc-800"
              key={id}
            >
              <div className="flex min-w-0 flex-col gap-2">
                <div className="flex items-center gap-2">
                  <input
                    className={`size-6 shrink-0 cursor-pointer accent-forest ${completed && "checked:accent-forest"}`}
                    type="checkbox"
                    checked={completed}
                    onChange={() =>
                      setTasks((prev) =>
                        prev.map((t) =>
                          t.id === id ? { ...t, completed: !completed } : t,
                        ),
                      )
                    }
                  />
                  <span
                    className={`min-w-0 truncate text-base font-medium ${completed ? "text-zinc-400 line-through" : "text-zinc-800 dark:text-zinc-200"}`}
                  >
                    {title}
                  </span>
                </div>

                <div className="flex shrink items-center gap-2">
                  <span className="text-xs text-zinc-500 dark:text-zinc-400">
                    {time}
                  </span>
                  <span className="rounded-lg bg-forest/10 px-2 py-1 text-xs font-medium text-forest">
                    {tag}
                  </span>
                </div>
              </div>

              <div className="flex gap-2">
                <button
                  className="cursor-pointer rounded-lg p-1.5 text-red-400 hover:bg-zinc-200 dark:hover:bg-zinc-800"
                  onClick={() => {
                    setTasks((prev) => prev.filter((t) => t.id !== id && t));
                  }}
                >
                  <Trash />
                </button>

                <button
                  className="cursor-pointer rounded-lg p-1.5 hover:bg-zinc-200 dark:hover:bg-zinc-800"
                  onClick={() =>
                    setTasks((prev) =>
                      prev.map((task) =>
                        task.id === id
                          ? { ...task, important: !important }
                          : task,
                      ),
                    )
                  }
                >
                  <Star
                    className={`${important && "fill-amber-400 stroke-amber-400"} text-zinc-500`}
                  />
                </button>
              </div>
            </li>
          ),
        )}
      </ul>
    </section>
  );
}
