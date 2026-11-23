import { useId } from "react";
import { EllipsisVertical, PencilLine, Plus, Sparkles } from "lucide-react";

const DEFAULT_ITEMS = [
  "Finish design mockups",
  "Review code",
  "Write proposal",
  "Workout",
  "Read",
];

export default function NotesCard({
  title = "Notes",
  noteTitle = "Today's Plan",
  items = DEFAULT_ITEMS,
  footer = "Stay consistent.",
  onAdd,
  onMenu,
  onEdit,
  className = "",
}) {
  const headingId = useId();

  return (
    <section
      aria-labelledby={headingId}
      className={`max-w-sm rounded-2xl border border-zinc-200 bg-white p-3 shadow-sm dark:border-zinc-800 dark:bg-zinc-900 ${className}`}
    >
      <header className="flex items-center justify-between p-1">
        <h2 id={headingId} className="text-xl font-semibold tracking-tight">
          {title}
        </h2>

        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={onAdd}
            aria-label="Add note"
            className="inline-flex size-8 items-center justify-center rounded-lg hover:bg-zinc-100 dark:hover:bg-zinc-800"
          >
            <Plus />
          </button>
          <button
            type="button"
            onClick={onMenu}
            aria-label="Open notes menu"
            className="inline-flex size-8 items-center justify-center rounded-lg hover:bg-zinc-100 dark:hover:bg-zinc-800"
          >
            <EllipsisVertical />
          </button>
        </div>
      </header>

      <article className="relative rounded-2xl border-amber-100 bg-ocean-100 p-4 pb-6 dark:bg-ocean">
        <h3 className="text-base font-medium">{noteTitle}</h3>

        <ul className="mt-3 space-y-1 pl-4 text-sm leading-5 text-zinc-800 marker:text-zinc-800 dark:text-zinc-200 dark:marker:text-zinc-200">
          {items.map((item, index) => (
            <li key={index} className="list-disc">
              {item}
            </li>
          ))}
        </ul>

        {footer ? (
          <p className="mt-6 flex items-center gap-2 text-sm">
            {footer}
            <Sparkles
              aria-hidden="true"
              size={15}
              className="text-amber-500 dark:text-amber-300"
            />
          </p>
        ) : null}

        <button
          type="button"
          onClick={onEdit}
          aria-label="Edit note"
          className="absolute right-2 bottom-2 inline-flex size-8 items-center justify-center rounded-lg p-1 text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100"
        >
          <PencilLine />
        </button>
      </article>
    </section>
  );
}
