import { useState } from "react";
import { DayItem } from "../modules/DayItem";
import {
  motion,
  MotionConfig,
  scale,
  spring,
  stagger,
  type Variants,
} from "motion/react";

export default function Day4() {
  const variants: Variants = {
    ul: {
      transition: {
        delayChildren: stagger(0.7, { startDelay: 0.2 }),
      },
    },
    chi: {
      opacity: 1,
      y: 0,
    },
    chiI: {
      opacity: 0,
      y: 40,
    },
  };

  return (
    <>
      <DayItem description="ul+li+stagger">
        <motion.ul variants={variants} animate="ul" className="p-24 bg-red-400">
          {[1, 2, 3].map((item) => (
            <motion.li
              key={item}
              variants={variants}
              animate="chi"
              initial="chiI"
            >
              {item} предмет
            </motion.li>
          ))}
        </motion.ul>
      </DayItem>
    </>
  );
}
