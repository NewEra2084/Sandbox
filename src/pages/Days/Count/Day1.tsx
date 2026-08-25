import { DayItem } from "../modules/DayItem";
import { motion } from "motion/react";
import { Button } from "@/components/ui/button";

export default function Day1() {
  const MotionButton = motion.create(Button);

  return (
    <>
      <DayItem description="Тест">
        <MotionButton whileHover={{ rotate:-20 }} transition={{ duration: 0.1 }}>
          jigalo
        </MotionButton>
      </DayItem>
    </>
  );
}
