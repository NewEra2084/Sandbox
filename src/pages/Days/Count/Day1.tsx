import { DayItem } from "../modules/DayItem";
import { arc, motion, spring } from "motion/react";
import { Button } from "@/components/ui/button";

export default function Day1() {
  const MotionButton = motion.create(Button);

  return (
    <>
      <DayItem description="Тест">
        <div className="flex flex-col gap-4 justify-center items-center">
          <MotionButton
            initial={{ y: 10 }}
            animate={{ y: 0 }}
            whileHover={{
              scale: 1.2,
              rotate: "180deg",
              transition: { duration: 0.01, type: spring },
            }}
            transition={{ duration: 0.01 }}
          >
            Hover over
          </MotionButton>
        </div>
      </DayItem>
      <DayItem description="При клике элемент вращается и меняет форму">
        <div className="grid grid-rows-3 grid-cols-3 place-content-center">
          <motion.div
            animate={{
              y: 120,
              x: 200,
            }}
            transition={{
              duration: 3,
              ease: "easeInOut",
              path: arc(),
            }}
            className="bg-amber-500 rounded-xl h-20 w-20"
          ></motion.div>
          <motion.div
            whileHover={{
              scale: [null, 1.2, 1],
              rotate: 360,
              borderRadius: [null, "50%", 10],
              transition: { duration: 0.8 },
            }}
            className="bg-blue-500 rounded-md h-20 w-20"
          ></motion.div>
          <motion.div
            whileHover={{
              scale: [null, 1.2, 1],
              rotate: 360,
              borderRadius: [null, "50%", 10],
              transition: { duration: 0.8 },
            }}
            className="bg-blue-500 rounded-md h-20 w-20"
          ></motion.div>
        </div>
      </DayItem>
      <DayItem description="scroll anim">
        <div className="h-[150vh] pt-[50vh]">
          <motion.h1
            initial={{ opacity: 0, y: 100 }}
            whileInView={{
              opacity: [0, 1],
              y: [100, 0, 0, 0],
              color: ["#b5fff", "#b5fff", "#b5fff", "#121212"],
            }}
            transition={{ duration: 1, times: [0, 0.2, 0.4, 1] }}
            className="text-4xl text-center"
          >
            Йо братки
          </motion.h1>
        </div>
      </DayItem>
    </>
  );
}
