import { ClipboardCheck, TrendingUp, Clock, Flame } from "lucide-react";

const TONES = {
  green: "bg-ocean-100 text-ocean",
  emerald: "bg-forest-100 text-forest",
  amber: "bg-plum-100 text-plum",
  orange: "bg-sunset-100 text-sunset",
};

export function StatsItem({ label, value, unit, icon: Icon, tone = "green" }) {
  return (
    <div className="flex justify-center rounded-2xl border-2 border-zinc-200 bg-white p-4 max-sm:gap-1 dark:border-zinc-800 dark:bg-zinc-900">
      <dl>
        <dt className="truncate text-base font-semibold">{label}</dt>
        <dd className="my-2 flex items-center justify-evenly gap-2 text-zinc-800 dark:text-zinc-200">
          <div>
            <span className="text-3xl tracking-tight tabular-nums">
              {value}
            </span>
            <span aria-hidden="true" className="ml-0.5 text-xl">
              {unit}
            </span>
          </div>
          <span className={`rounded-full ring-0 ${TONES[tone]}`}>
            <Icon className="size-8 p-1" />
          </span>
        </dd>
        {/* <dd className="line-clamp-1 text-sm break-all max-sm:text-xs">
          {caption}
        </dd> */}
      </dl>
    </div>
  );
}

export default function StatusCard({
  totalTasks = 8,
  completedTasks = 5,
  focusHours = 2.4,
  streakDays = 12,
}) {
  const stats = [
    {
      id: "tasks",
      label: "Tasks Today",
      value: totalTasks,
      caption: "Total tasks",
      icon: ClipboardCheck,
      tone: "green",
    },
    {
      id: "finished",
      label: "Tasks Finished",
      value: completedTasks,
      caption: completedTasks > 0 ? "This is progress!" : "Let's get started",
      icon: TrendingUp,
      tone: "emerald",
    },
    {
      id: "focus",
      label: "Focus Time",
      value: focusHours,
      unit: "h",
      unitLabel: "hours",
      caption: "Today",
      icon: Clock,
      tone: "amber",
    },
    {
      id: "streak",
      label: "Streak",
      value: streakDays,
      unit: "d",
      caption: streakDays === 1 ? "Day" : "Days",
      icon: Flame,
      tone: "orange",
    },
  ];

  return (
    <section aria-label="Today's status">
      <ul
        role="list"
        className="grid grid-cols-[repeat(auto-fill,minmax(8rem,1fr))] gap-4"
      >
        {stats.map(({ id, ...stat }) => (
          <li key={id}>
            <StatsItem {...stat} />
          </li>
        ))}
      </ul>
    </section>
  );
}
