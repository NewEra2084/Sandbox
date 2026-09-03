import { Link } from "react-router";
import { isTemplateMiddle } from "typescript";

const first = new Date("2026-08-25");
const countOfDates = new Date(Date.now() - first.getTime()).getDate();
const DAYS = new Array(countOfDates).fill(null).map((_, i) => `${i + 1}`);

const dayModules = import.meta.glob<{ default: React.ComponentType }>(
  "./Count/Day*.tsx",
);

// "./Count/Day*.tsx" -> 1,2,3...
const usedDays: number[] = Object.keys(dayModules).map((item: string) =>
  parseInt(item.slice(11, -4)),
);

export function DailyPage() {

  return (
    <>
      <div className="grid gap-4 grid-auto-rows-[minmax(0,1fr)] grid-cols-[repeat(auto-fill,minmax(200px,1fr))]">
        {DAYS.map((day, index) => (
          <Link
            to={`Day${day}`}
            key={day}
            className={`${!usedDays.includes(index+1) ? "bg-red-400" : "bg-gray-800"} py-10 px-12 rounded-lg cursor-pointer hover:bg-gray-700 transition-colors`}
          >
            <p className="text-center text-xl">{!usedDays.includes(index+1) ? "Пропущен" : day}</p>
          </Link>
        ))}
      </div>
    </>
  );
}
