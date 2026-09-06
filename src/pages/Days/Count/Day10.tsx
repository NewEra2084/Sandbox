import { useState } from "react";
import { motion } from "motion/react";
import { DayItem } from "../modules/DayItem";
import { DndProvider, useDrag, useDrop } from "react-dnd";
import { HTML5Backend } from "react-dnd-html5-backend";

export default function Day10() {
  return (
    <>
      <Block1 />
      <Block2 />
      <Block3 />
      <DndProvider backend={HTML5Backend}>
        <Block4 />
      </DndProvider>
    </>
  );
}

function Block1() {
  const [activeIndex, setActiveIndex] = useState<boolean[]>([false, false]);

  const Donut = ({ sectors }: { sectors: string[] }) => {
    const [activeIndex, setActiveIndex] = useState<number | null>(null);
    const radius = 80;
    const holeRadius = 30;
    const angleStep = (2 * Math.PI) / sectors.length;

    const createPath = (index: number) => {
      const startAngle = index * angleStep;
      const endAngle = (index + 1) * angleStep;
      const startX = radius * Math.cos(startAngle);
      const startY = radius * Math.sin(startAngle);
      const endX = radius * Math.cos(endAngle);
      const endY = radius * Math.sin(endAngle);

      // Дуга с дыркой
      return [
        `M 0 0`,
        `L ${startX} ${startY}`,
        `A ${radius} ${radius} 0 0 1 ${endX} ${endY}`,
        `Z`,
      ].join(" ");
    };

    return (
      <svg viewBox="-100 -100 200 200" width="300" height="300">
        {sectors.map((color, i) => (
          <path
            key={i}
            d={createPath(i)}
            fill={i === activeIndex ? "gold" : color}
            onClick={() => setActiveIndex(i)}
            style={{ cursor: "pointer" }}
          />
        ))}
        <circle cx="0" cy="0" r={holeRadius} fill="white" />
      </svg>
    );
  };

  return (
    <DayItem description="svg training" replayable={false} className="flex">
      <Donut sectors={["blue", "red", "green", "yellow"]} />
      <svg viewBox="-100 -100 200 200" width="300" height="300" fill="blue">
        <circle cx="0" cy="0" r="50%" fill="lightgray" />
        <rect x="-25" y="-12" width="50" height="24" fill="red" />
        <line y1="-100%" y2="100%" stroke="black" strokeWidth="2" />

        <text
          x="0"
          y="-10"
          textAnchor="middle"
          dominantBaseline="central"
          fontSize={14}
          transform="rotate(90,0,0)"
        >
          wejfowjoef
        </text>
      </svg>
      <svg viewBox="-100 -100 200 200" width="400" height="300" fill="blue">
        <path
          d="M 0 0 H 40 V 40 l -10 10 h -30 Z"
          fill="none"
          stroke="black"
          strokeWidth="2"
        />
        <text
          x="0"
          y="0"
          dominantBaseline="central"
          textAnchor="middle"
          fontSize="30"
          fontFamily="Arial"
          fill="none"
          stroke="black"
          strokeDasharray="2 4"
        >
          Разорванный
        </text>
      </svg>
      <svg viewBox="0 0 100 100" width="100" height="100" fill="black">
        <rect x="0" y="0" width="100" height="100" fill="black" />
        <circle
          cx="50"
          cy="30"
          r="15"
          fill={activeIndex[0] ? "gold" : "black"}
          stroke={activeIndex[0] ? "none" : "white"}
          strokeWidth="2"
          onClick={() => setActiveIndex((prev) => [!prev[0], prev[1]])}
        />
        <path
          d="M 20 80 l 60 0 A 25 20 0 0 0 20 80"
          fill={activeIndex[1] ? "blue" : "black"}
          stroke={activeIndex[1] ? "none" : "white"}
          strokeWidth="2"
          onClick={() => setActiveIndex((prev) => [prev[0], !prev[1]])}
        />
      </svg>
    </DayItem>
  );
}

function Block2() {
  const PIECES = 6;
  const [circleState, setCircleState] = useState<number>(PIECES);

  const handleCircleClick = () => {
    if (circleState < 1) {
      setCircleState((prev) => PIECES - prev);
    } else {
      setCircleState((prev) => prev - 1);
    }
  };

  const CirclePath = () => {
    const angleStep = (2 * Math.PI) / PIECES;
    const radius = 30;

    const createPath = (index: number) => {
      const startAngle = index * angleStep;
      const endAngle = (index + 1) * angleStep;
      const startX = radius * Math.cos(startAngle);
      const startY = radius * Math.sin(startAngle);
      const endX = radius * Math.cos(endAngle);
      const endY = radius * Math.sin(endAngle);

      return [
        `M 0 0`,
        `L ${startX} ${startY}`,
        `A ${radius} ${radius} 0 0 1 ${endX} ${endY}`,
        `Z`,
      ].join(" ");
    };
    return (
      <g
        transform="translate(120, 70)"
        onClick={handleCircleClick}
        style={{ cursor: "pointer" }}
      >
        {new Array(PIECES).fill(null).map((_, i) => (
          <path
            key={i}
            d={createPath(i)}
            stroke=""
            strokeWidth="1"
            fill={`${i < circleState ? "red" : "black"}`}
          />
        ))}
        <path
          d="M 0 -10 C -20 -40, -20 20, 0 25  Z"
          fill="white"
          stroke="black"
          strokeWidth="2"
        />
      </g>
    );
  };

  return (
    <DayItem
      description="eyes svg"
      dark
      className="flex items-center justify-center"
    >
      <svg viewBox="0 0 500 300" width="500" height="300" className="">
        <path
          d="M 0 60 C 120 20 190 70 180 100 s -20 -15 -10 -15 t 0 -12 -20 -24 m -5 5 a 50 15 5 0 0 -130 15 M 35 70 Q 90 150 160 110"
          fill="none"
          stroke="white"
          strokeWidth="3"
        />
        <path
          d="M 45 90 Q 90 140 140 125"
          fill="none"
          stroke="white"
          strokeWidth="3"
        />
        <path
          d="M 75 45 q 30 70 80 38 m -50 -38 q 10 50 50 15"
          fill="none"
          stroke="white"
          strokeWidth="3"
        />
        <path
          d="M 105 45 q 10 50 50 15"
          fill="white"
          stroke="white"
          strokeWidth="3"
        />
        <g transform="translate(250, 150) scale(-1, 1) translate(-250, -150)">
          <path
            d="M 0 60 C 120 20 190 70 180 100 s -20 -15 -10 -15 t 0 -12 -20 -24 m -5 5 a 50 15 5 0 0 -130 15 M 35 70 Q 90 150 168 100"
            fill="none"
            stroke="white"
            strokeWidth="3"
          />
          <path
            d="M 60 110 Q 90 140 165 100"
            fill="none"
            stroke="white"
            strokeWidth="3"
          />
          <CirclePath />
        </g>
      </svg>
    </DayItem>
  );
}

function Block3() {
  return (
    <DayItem
      dark
      description="animate text svg"
      className="flex items-center justify-center"
    >
      <motion.svg
        viewBox="-500 -200 1000 400"
        width="1000"
        height="400"
        className=""
      >
        <motion.text
          fontFamily="Arial"
          fontSize="80"
          fill="none"
          stroke="white"
          strokeWidth="3"
          textAnchor="middle"
          dominantBaseline="middle"
          // strokeDasharray="10 10"
          initial={{ strokeDasharray: "0 1000" }}
          animate={{ strokeDasharray: "100 0" }}
          transition={{
            duration: 2,
            repeat: Infinity,
            repeatDelay: 1,
            repeatType: "reverse",
          }}
        >
          Animate Motion
        </motion.text>
      </motion.svg>
    </DayItem>
  );
}

type Item = {
  id: number;
  name: string;
};
const ITEMS: Item[] = [
  { id: 1, name: "Item 1" },
  { id: 2, name: "Item 2" },
  { id: 3, name: "Item 3" },
];
const itemTypes = {
  ITEM: "item",
};

function Item({
  itemProp,
  items,
  setItems,
}: {
  itemProp: Item;
  items: Item[];
  setItems: React.Dispatch<React.SetStateAction<Item[]>>;
}) {
  const [{ isDragging }, drag] = useDrag(() => ({
    type: itemTypes.ITEM,
    item: itemProp,
    collect: (monitor) => ({
      isDragging: !!monitor.isDragging(),
    }),
  }), [items]);

  const [{}, drop] = useDrop(
    () => ({
      accept: itemTypes.ITEM,
      hover: (item) => {
        if (itemProp.id !== item.id) {
          const first = items.find((i) => i.id === item.id);
          const second = items.find((i) => i.id === itemProp.id);

          if (!first || !second) return items;

          const firstIndex = items.indexOf(first);
          const secondIndex = items.indexOf(second);

          const newItems = [...items];
          newItems[firstIndex] = second;
          newItems[secondIndex] = first;
        }
      },
      drop: (item: Item) => {
        if (itemProp.id !== item.id) {
          setItems((items) => {
            const first = items.find((i) => i.id === item.id);
            const second = items.find((i) => i.id === itemProp.id);
            
            if (!first || !second) return items;
            
            const firstIndex = items.indexOf(first);
            const secondIndex = items.indexOf(second);

            const newItems = [...items];
            newItems[firstIndex] = second;
            newItems[secondIndex] = first;
            console.log("first: ", firstIndex, "second: ", secondIndex, "items: ", items, newItems);

            return newItems;
          });
        }
      },
      collect: (monitor) => ({
        isOver: !!monitor.isOver(),
        canDrop: !!monitor.canDrop(),
      }),
    }),
    [items, setItems]
  );

  return (
    <div ref={drop as unknown as React.Ref<HTMLDivElement>}>
      <motion.div
        ref={drag as unknown as React.Ref<HTMLDivElement>}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
        className={`${isDragging ? "bg-amber-700" : "bg-gray-200"} w-40 text-center p-4 m-2 rounded-lg cursor-pointer text-lg`}
      >
        <p>{itemProp.name}</p>
      </motion.div>
    </div>
  );
}

function Block4() {
  const [items, setItems] = useState<Item[]>(ITEMS);

  return (
    <DayItem dark description="dnd">
      <div className="flex flex-col items-center justify-center">
        {items.map((item) => (
          <Item itemProp={item} setItems={setItems} items={items} />
        ))}
      </div>
    </DayItem>
  );
}
