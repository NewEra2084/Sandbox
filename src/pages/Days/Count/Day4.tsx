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

export default function Day4() {
  return (
    <>
      <Block1 />
      <Block2 />
      <Block3 />
      <Block4 />
      <Block5 />
    </>
  );
}

function Block1() {
  const [f, sf] = useState(false);
  const list: Variants = {
    visible: {
      opacity: 1,
      borderRadius: "30px",
      background: "tomato",
      transition: {
        when: "beforeChildren",
        delayChildren: stagger(0.5, { from: "center" }),
      },
    },
    hidden: {
      opacity: 0,
      transition: {
        when: "afterChildren",
        delayChildren: stagger(0.5, { from: "last" }),
      },
    },
  };

  const el: Variants = {
    hidden: {
      opacity: 0,
    },
    visible: {
      opacity: 1,
      transition: { duration: 0.3 },
    },
  };

  return (
    <DayItem description="ul+li+stagger">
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
          <motion.ul
            variants={list}
            transition={{ duration: 1 }}
            animate="visible"
            exit="hidden"
            className="w-100 h-fit p-2 px-4"
          >
            {[1, 2, 3].map((i) => (
              <motion.li key={i} variants={el}>
                {i} motion
              </motion.li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </DayItem>
  );
}

function Block2() {
  const [scope, animate] = useAnimate();
  useEffect(() => {
    const controls = animate([
      [scope.current, { paddingLeft: "80%" }],
      ["li", { opacity: 1 }],
    ]);

    controls.speed = 0.1;

    return () => controls.stop();
  }, []);
  return (
    <DayItem description="lol">
      <ul ref={scope}>
        {[1, 2, 3].map((i) => (
          <li className="text-black w-fit">{i}</li>
        ))}
      </ul>
    </DayItem>
  );
}

function Block3() {
  const count = useMotionValue<number>(0);
  const obrezok = useTransform(() => Math.round(count.get()));
  useEffect(() => {
    const controls = animate(count, 100, {
      duration: 1,
    });
    return () => controls.stop();
  });
  return (
    <DayItem description="lol">
      <motion.div>{obrezok}</motion.div>
    </DayItem>
  );
}

function Block4() {
  const [isOn, setIsOn] = useState(false);

  const toggleSwitch = () => setIsOn(!isOn);

  const container: CSSProperties = {
    width: "100%",
    backgroundColor: "red",
    borderRadius: 50,
    cursor: "pointer",
    display: "flex",
    padding: 10,
    boxSizing: "border-box",
  };

  const handle = {
    width: 50,
    height: 50,
    backgroundColor: "pink",
    borderRadius: "50%",
  };

  return (
    <DayItem dark description="toggle">
      <button
        style={{
          ...container,
          justifyContent: "flex-" + (isOn ? "start" : "end"),
        }}
        onClick={toggleSwitch}
      >
        <motion.div
          className="toggle-handle"
          style={handle}
          layout
          transition={{
            type: "spring",
            visualDuration: 0.2,
            bounce: 0.2,
          }}
        />
      </button>
    </DayItem>
  );
}

function Block5() {
  const [isOn, setIsOn] = useState<boolean>(false);
  return (
    <DayItem dark description="flex" className="p-4 flex flex-col gap-5">
      <button
        onClick={() => setIsOn((p) => !p)}
        className="bg-amber-200 rounded-md p-2"
      >
        Swap
      </button>
      <motion.div
        className={`gap-5 min-h-40 ${isOn ? "flex flex-col" : "grid grid-cols-3"}`}
      >
        {[1, 2, 3].map((item) => (
          <div key={item} className="flex gap-4 items-center">
            <motion.div
              layout
              transition={{ type: "spring", damping: 40, stiffness:100 }}
              className={`h-10 flex items-center justify-center flex-1 ${item === 3 ? "bg-yellow-400" : "bg-cyan-400"} rounded-md`}
            >
              {!isOn && (
                <motion.p
                  transition={{ delay: 1 }}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                >
                  Element #{item}
                </motion.p>
              )}
            </motion.div>
            {isOn && (
              <motion.p
                className="text-white flex-11"
                transition={{ delay: 1 }}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
              >
                Element #{item}
              </motion.p>
            )}
          </div>
        ))}
      </motion.div>
    </DayItem>
  );
}
