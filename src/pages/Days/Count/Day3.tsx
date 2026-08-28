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
import { Cross, Menu } from "lucide-react";

export default function Day3() {
  const [v, sv] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  const variants = {
    on: {
      background: "transparent",
    },
    off: {
      background: "red",
    },
  };

  const sidebarVariants: Variants = {
    visible: (height = 1000) => ({
      clipPath: `circle(${height * 2 + 200}px at 40px 40px)`,
      transition: {
        
      },
    }),
    hidden: {
      clipPath: "circle(30px at 38px 38px)",
      transition: {
        delay: 0.2,
        type: "spring",
        stiffness: 400,
        damping: 40,
      },
    },
  };

  const navVariants: Variants = {
    visible: {
      transition: { delayChildren: stagger(0.07, { startDelay: 0.2 }) },
    },
    hidden: {
      transition: { delayChildren: stagger(0.05, { from: "last" }) },
    },
  };
  const itemVariants = {
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        y: { stiffness: 1000, velocity: -100 },
      },
    },
    hidden: {
      y: 50,
      opacity: 0,
      transition: {
        y: { stiffness: 1000 },
      },
    },
  };

  const COLORS = ["green", "orange", "red", "blue"] as const;

  return (
    <>
      <DayItem description="hz">
        <MotionConfig transition={{ duration: 0.6 }}>
          <motion.div
            variants={variants}
            className="min-h-[150vh] relative transition-colors duration-300"
            initial="off"
            animate={v ? "on" : "off"}
          >
            <motion.div
              initial={{ opacity: 0, borderRadius: 0 }}
              whileInView={{
                opacity: [0, 1, 1],
                borderRadius: [0, "3px", "15px"],
              }}
              transition={{ duration: 0.8, times: [0, 0.5, 1] }}
              className="absolute h-24 bottom-20 inset-x-0 bg-blue-400"
              onViewportEnter={() => sv(() => true)}
              onViewportLeave={() => sv(() => false)}
            ></motion.div>
          </motion.div>
        </MotionConfig>
      </DayItem>

      <DayItem description="menu">
        <div className="h-100">
          <motion.div
            initial={false}
            variants={sidebarVariants}
            transition={{duration:300, type: false}}
            className="relative bg-amber-900 h-full w-full"
            animate={isOpen ? "visible" : "hidden"}
          >
            {isOpen ? (
              <div
                className="absolute top-10 left-10 -translate-x-7 -translate-y-7 rounded-full p-2 rotate-45"
                onClick={() => setIsOpen(() => false)}
              >
                <Cross size={36} />
              </div>
            ) : (
              <div
                className="absolute top-10 left-10 -translate-x-7 -translate-y-7 rounded-full p-2"
                onClick={() => setIsOpen(() => true)}
              >
                <Menu size={36} />
              </div>
            )}
            <motion.ul
              variants={navVariants}
              className="absolute bottom-5 left-16 grid grid-rows-4 grid-cols-5 gap-x-5 gap-y-3"
            >
              {new Array(25).fill(null).map((_, id) => {
                return (
                  <motion.li
                    variants={itemVariants}
                    className={`m-2 w-36 h-10 rounded-md border-2`}
                    style={{ borderColor: COLORS[id] }}
                  ></motion.li>
                );
              })}
            </motion.ul>
          </motion.div>
        </div>
      </DayItem>
    </>
  );
}
