import { lazy, Suspense } from "react";
import { DndProvider } from "react-dnd";
import { HTML5Backend } from "react-dnd-html5-backend";
import { useParams } from "react-router";

const dayModules = import.meta.glob<{ default: React.ComponentType }>(
  "./Count/Day*.tsx",
);

export default function Define() {
  const { day } = useParams();

  const path = `./Count/${day}.tsx`;

  const loader = dayModules[path];

  if (!loader) {
    return <div>Такого дня ещё нет</div>;
  }

  const DayComponent = lazy(
    loader as () => Promise<{ default: React.ComponentType }>,
  );

  return (
    <Suspense fallback={<div>Загрузка...</div>}>
      {/* <DndProvider backend={HTML5Backend}> */}
        <DayComponent />
      {/* </DndProvider> */}
    </Suspense>
  );
}
