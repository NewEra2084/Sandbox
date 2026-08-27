import { useState } from "react";
import { DayItem } from "../modules/DayItem";
import { motion, MotionConfig, scale, spring } from "motion/react";

export default function Day2() {
  const [isClicked, setIsClicked] = useState(false);
  const [isHover, setIsHover] = useState(false);
  const variants = {
    hovered: {
      scale: 1.2,
    },
    hoveredOff: {
      scale: 0.9,
    },
    on: {
      borderRadius: "5%",
      background: "blue",
      opacity: 1
    },
    off: {
      borderRadius: "50%",
      background: "orange",
      scale: 0.8,
      opacity: 0.3,
    },
    on1: {
      borderRadius: "5%",
      background: "gray",
    },
    off1: {
      borderRadius: "50%",
      background: "gray",
      scale: 0.8,
      opacity: 0.3,
    },
    k: {
      marginRight: 20,
    },
    l: {
      marginRight: -20,
    },
  };

  const list = {
    visible: { opacity: 1 },
    hidden: { opacity: 0 },
  };

  const item = {
    visible: { opacity: 1, x: 0 },
    hidden: { opacity: 0, x: -100 },
  };

  return (
    <>
      <DayItem description="variations test + []">
        <MotionConfig transition={{ duration: 0.5, type: spring }}>
          <div className="flex flex-1 flex-col items-center justify-center gap-4">
            <div
              onMouseOver={() => setIsHover(() => true)}
              onMouseOut={() => setIsHover(() => false)}
              className="flex justify-center items-center w-36"
            >
              <motion.div
                variants={variants}
                initial="off"
                animate={isClicked ? "on" : "off"}
                whileHover={isClicked ? "hovered" : "hoveredOff"}
                className="rounded-lg w-16 h-16 z-10"
                ></motion.div>
              <motion.div
                initial="off"
                variants={variants}
                animate={[isClicked ? "on1" : "off1", isHover ? "l" : "k"]}
                whileHover={isClicked ? "hovered" : "hoveredOff"}
                className="rounded-lg w-16 h-16"
              ></motion.div>
            </div>

            <motion.button
              variants={variants}
              whileHover="hovered"
              className="px-3 py-2 rounded-md bg-gray-600"
              onClick={() => setIsClicked((prev) => !prev)}
            >
              Сменить
            </motion.button>
          </div>
        </MotionConfig>
      </DayItem>
      <DayItem description="При виде ul li тоже становятся вариантом visible (propagation)">
        <motion.ul initial="hidden" whileInView="visible" variants={list} className="text-black text-center">
          <motion.li variants={item}>fewf</motion.li>
          <motion.li variants={item}>wefwef</motion.li>
          <motion.li variants={item}>fewwefwe</motion.li>
        </motion.ul>
      </DayItem>
    </>
  );
}
