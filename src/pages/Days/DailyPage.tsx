import { Link } from "react-router";

const first = new Date("2026-08-25");
const countOfDates = new Date(Date.now() - first.getTime()).getDate();
const DAYS = new Array(countOfDates).fill(null).map((_, i) => `${i + 1}`);

export function DailyPage() {
  return (
    <>
      <div className="grid gap-4 grid-auto-rows-[minmax(0,1fr)] grid-cols-[repeat(auto-fill,minmax(200px,1fr))]">
        {DAYS.map((day) => (
          <Link to={`Day${day}`} key={day} className="bg-gray-800 p-12 rounded-lg cursor-pointer hover:bg-gray-700 transition-colors">
            <p className="text-center">{day}</p>
          </Link>
        ))}
      </div>
    </>
  );
}
