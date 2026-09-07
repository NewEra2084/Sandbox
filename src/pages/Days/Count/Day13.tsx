import { forwardRef, memo, useCallback, useRef, useState } from "react";
import { DayItem } from "../modules/DayItem";
import { motion, spring, type Variants } from "motion/react";
import { DndProvider, useDrag, useDrop } from "react-dnd";
import { HTML5Backend } from "react-dnd-html5-backend";

export default function Day14() {
  return (
    <>
      <Block1 />
      <DndProvider backend={HTML5Backend}>
        <Block2 />
      </DndProvider>
      <Block3 />
      <Block4 />
    </>
  );
}

function Block1() {
  const Variants: Variants = {
    hidden: { opacity: 0, pathLength: 0 },
    visible: (position: number) => ({
      opacity: 1,
      pathLength: 1,
      transition: {
        pathLength: {
          delay: position * 0.3,
          type: "spring",
          duration: 1.5,
          bounce: 0,
        },
        opacity: { delay: position * 0.3 },
      },
    }),
  };

  return (
    <DayItem
      dark
      description="svg drawing"
      className="flex flex-col gap-4 items-center justify-center"
    >
      <motion.svg
        viewBox="-100 -100 200 200"
        width="400"
        height="400"
        variants={Variants}
        initial="hidden"
        animate="visible"
      >
        <motion.circle
          r="25"
          fill="transparent"
          cx="-25"
          cy="-25"
          stroke="green"
          strokeWidth="3"
          variants={Variants}
          custom={0}
        />
        <motion.line
          x1="25"
          y1="-50"
          x2="75"
          y2="0"
          fill="transparent"
          stroke="blue"
          strokeWidth="3"
          variants={Variants}
          custom={1}
        />
        <motion.line
          x1="75"
          y1="-50"
          x2="25"
          y2="0"
          fill="transparent"
          stroke="blue"
          strokeWidth="3"
          variants={Variants}
          custom={1}
        />
        <motion.path
          d="M -40 75 C 25 50, 0 10, -25 35 C -50 10, -75 50, -10 75"
          fill="transparent"
          stroke="red"
          strokeWidth="3"
          variants={Variants}
          custom={2}
        />
        <motion.rect
          width="50"
          height="50"
          x="25"
          y="25"
          fill="transparent"
          stroke="purple"
          strokeWidth="3"
          variants={Variants}
          custom={3}
          rx="10"
        />
      </motion.svg>
    </DayItem>
  );
}

const ListItem = memo(
  forwardRef(
    (
      {
        item,
        items,
        set,
      }: {
        item: { id: number; text: string; stroke: string };
        items: Item[];
        set?: (arr: Item[]) => void;
      },
      ref,
    ) => {
      const DragRef = useRef<HTMLDivElement>(null);
      const DropRef = useRef<HTMLDivElement>(null);
      const [{}, drag] = useDrag({
        type: "item",
        item: item,
        collect: (monitor) => ({
          isDragging: monitor.isDragging(),
        }),
      });

      const [{}, drop] = useDrop(
        {
          accept: "item",
          drop: (draggable: Item) => {
            if (draggable.id !== item.id && set) {
              const newItems = [...items];
              const draggedIndex = newItems.findIndex(
                (i) => i.id === draggable.id,
              );
              const targetIndex = newItems.findIndex((i) => i.id === item.id);
              if (draggedIndex !== -1 && targetIndex !== -1) {
                // Swap the items
                [newItems[draggedIndex], newItems[targetIndex]] = [
                  newItems[targetIndex],
                  newItems[draggedIndex],
                ];
                set(newItems);
              }
            }
          },
          collect: (monitor) => ({
            isOver: monitor.isOver(),
          }),
        },
        [items],
      );

      const connectRefs = useCallback(
        (element: HTMLDivElement | null) => {
          DragRef.current = element;
          DropRef.current = element;
          if (typeof ref === "function") {
            ref(element);
          } else if (ref) {
            ref.current = element;
          }
          drag(element);
          drop(element);
        },
        [ref],
      );

      return (
        <motion.div
          ref={connectRefs}
          className={`${item.stroke} min-w-40 p-2 rounded-md text-white text-center`}
        >
          {item.text}
        </motion.div>
      );
    },
  ),
);
ListItem.displayName = "ListItem";

type Item = { id: number; text: string; stroke: string };

function Block2() {
  const [items, setItems] = useState<Item[]>([
    { id: 1, text: "first", stroke: "bg-red-500" },
    { id: 2, text: "second", stroke: "bg-blue-500" },
    { id: 3, text: "third", stroke: "bg-green-500" },
    { id: 4, text: "fourth", stroke: "bg-orange-500" },
    { id: 5, text: "fifth", stroke: "bg-purple-500" },
    { id: 6, text: "sixth", stroke: "bg-pink-500" },
  ]);

  const MotionListItem = motion.create(ListItem);

  const handleSetItems = useCallback((arr: Item[]) => {
    setItems(arr);
  }, []);

  const variants: Variants = {
    init: {
      x: -100,
    },
    anim: {
      x: 0,
    },
  };

  return (
    <DayItem
      dark
      description="svg drawing"
      className="flex flex-col gap-4 items-center justify-center"
    >
      <div className="flex flex-col gap-3">
        {items.map((item) => (
          <MotionListItem
            key={item.id}
            initial="init"
            animate="anim"
            variants={variants}
            item={item}
            set={handleSetItems}
            items={items}
          />
        ))}
      </div>
    </DayItem>
  );
}

function Block3() {
  const [toggled, setToggled] = useState(false);

  const variants: Variants = {
    hidden: {
      left: 50,
    },
    off: {
      left: 8,
      opacity: 1,
    },
    on: {
      left: 100,
    },
  };
  const containerVariants: Variants = {
    hidden: {
      opacity: 0,
    },
    shown: {
      opacity: 1,
      transition: {
        duration: 0.5,
      },
    },
  };
  const svgVariants: Variants = {
    on: {
      fontSize: [null, 64, 64, 48],
      fill: ["white", "green", "green", "white"],
      transition: {
        duration: 0.6,
        times: [0, 0.3, 0.8, 1],
      },
    },
    off: {
      fontSize: [null, 64, 64, 48],
      fill: ["white", "red", "red", "white"],
      transition: {
        duration: 0.6,
        times: [0, 0.3, 0.8, 1],
      },
    },
  };

  return (
    <DayItem description="toggle anim" dark>
      <motion.div
        className="flex flex-col items-center gap-2"
        animate={toggled ? "on" : "off"}
      >
        <svg viewBox="-200 -50 400 100" width="400" height="100">
          <motion.text
            fontSize={48}
            fontFamily={"Arial"}
            textAnchor={"middle"}
            dominantBaseline={"middle"}
            variants={svgVariants}
          >
            <motion.tspan>Toggle</motion.tspan> Me!
          </motion.text>
        </svg>
        <motion.div
          className="relative h-[8vw] w-[15vw]"
          onClick={() => setToggled((prev) => !prev)}
          animate={"shown"}
          initial={"hidden"}
        >
          <motion.div
            className="absolute rounded-full inset-0 bg-purple-950"
            variants={containerVariants}
          ></motion.div>
          <motion.div
            initial={"hidden"}
            animate={toggled ? "on" : "off"}
            variants={variants}
            className={`absolute left-2 inset-y-2 w-[7vw] rounded-full bg-purple-700 hover:bg-purple-500 duration-300`}
          ></motion.div>
        </motion.div>
      </motion.div>
    </DayItem>
  );
}

function Block4() {
  return (
    <DayItem description="cloud waves" className="overflow-hidden" dark>
      <div className="relative min-h-40">
        <svg
          viewBox="100 0 1400 100"
          width="1400"
          height="100"
          className="absolute -bottom-3 -left-36"
        >
          {[0, 1, 2].map((item) => (
            <motion.path
              key={item}
              d="M 0 0 L 0 100 L 1400 100 L 1400 30 a 150 40 0 0 0 -200 0 a 150 40 0 0 1 -200 0 a 150 40 0 0 0 -200 0 a 150 40 0 0 1 -200 0 a 150 40 0 0 0 -200 0 a 150 40 0 0 1 -200 0 a 150 40 0 0 0 -200 0"
              fill="white"
              style={{ translateY: `${(item * 10) / 2 - 7}px` }}
              initial={{
                opacity: (item + 1) * 0.1 * 2.5,
              }}
              animate={{
                translateX: `${item + 1 * 140 + "px"}`,
                transition: {
                  duration: (item + 1) * 3,
                  repeatType: "reverse",
                  repeat: Infinity,
                },
              }}
            />
          ))}
        </svg>
      </div>
    </DayItem>
  );
}
