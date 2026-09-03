import { useEffect, useState, type CSSProperties } from "react";
import { DayItem } from "../modules/DayItem";
import {
  animate,
  AnimatePresence,
  motion,
  stagger,
  useAnimate,
  useMotionValue,
  useTransform,
  type Variants,
} from "motion/react";

export default function Day5() {
  return (
    <>
      <Block1 />
      <Block2 />
      <Block3 />
    </>
  );
}

function Block1() {
  const [f, sf] = useState(false);
  const container: Variants = {
    on: {
      opacity: 1,
      y: 0,
      transition: {
        when: "beforeChildren",
        delayChildren: stagger(0.1),
      },
    },
    off: {
      opacity: 0,
      y: -100,
      transition: {
        when: "afterChildren",
        delayChildren: stagger(0.1),
      },
    },
  };
  const element: Variants = {
    on: {
      borderColor: "18159E",
      scale: 1,
      y: 0,
    },
    off: {
      scale: 0.3,
      borderColor: "0B0961",
      y: 100,
    },
  };

  return (
    <DayItem
      dark
      description="stagger"
      className="flex flex-col justify-center"
    >
      <motion.button
        whileHover={{
          scale: 1.05,
        }}
        whileTap={{
          scale: 0.9,
        }}
        onClick={() => {
          sf((prev) => !prev);
        }}
        className="p-2 rounded-lg bg-green-300 text-black mb-4"
      >
        Click
      </motion.button>
      <AnimatePresence>
        {f && (
          <motion.div
            variants={container}
            initial="off"
            animate="on"
            exit="off"
            className="flex gap-2 w-fit p-2 bg-gray-600 rounded-lg overflow-hidden"
          >
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <motion.div
                key={i}
                variants={element}
                className="rounded-xl w-16 h-16 bg-blue-500 border-2"
              ></motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </DayItem>
  );
}

function Block2() {
  const COLORS = ["green", "blue", "red", "yellow"];
  const [order, setOrder] = useState(COLORS);

  useEffect(() => {
    const timeout = setTimeout(() => {
      setOrder((prev) => shuffle(prev));
    }, 1000);
    return () => clearTimeout(timeout);
  }, [order]);

  const shuffle = (array: string[]) => {
    return [...array].sort(() => Math.random() - 0.5);
  };

  return (
    <DayItem dark description="shuffle">
      <motion.div className="flex flex-wrap gap-5 justify-center p-10">
        {order.map((item) => (
          <motion.div
            layout
            key={item}
            className="w-24 h-24 rounded-2xl"
            style={{ background: item }}
          />
        ))}
      </motion.div>
    </DayItem>
  );
}

function Block3() {
  const [init, setInit] = useState(() => [
    { id: 0, value: "string" },
    { id: 1, value: "number" },
    { id: 2, value: "deer" },
    { id: 3, value: "beer" },
  ]);
  const [temp, setTemp] = useState<number[]>([]);

  useEffect(() => {
    if (temp.length >= 2) {
      const first = init[init.findIndex((item) => item.id === temp[0])];
      const second = init[init.findIndex((item) => item.id === temp[1])];
      const newArray = init.map((item) => {
        return item.id === temp[0]
          ? second
          : item.id === temp[1]
            ? first
            : item;
      });
      setInit(newArray);
      setTemp([]);
    }
  }, [temp]);

  const handleClick = (id: number) => {
    if (temp.length >= 2) return;
    setTemp((prev) => [...prev, id]);
  };

  return (
    <DayItem dark description="key example">
      <ul className="flex flex-col gap-3 p-5">
        {init.map((item) => (
          <motion.li
            key={item.id}
            transition={{
              type: "spring",
              stiffness: 300,
              damping: 1,
            }}
            layout
            className={`${temp.includes(item.id) && "bg-cyan-900/40"} transition-colors text-white border-2 border-gray-100 p-2 rounded-lg text-center`}
            onClick={() => {
              handleClick(item.id);
            }}
          >
            {item.value}
          </motion.li>
        ))}
      </ul>
    </DayItem>
  );
}
