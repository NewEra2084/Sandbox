import { RotateCcw } from "lucide-react";
import { useState } from "react";

type Props = {
  children?: React.ReactNode;
  description: string;
  bgColor?: string;
};

export const DayItem = ({ children, description, bgColor }: Props) => {
  const [count, setCount] = useState(0);
  return (
    <div
      className={`relative flex flex-col gap-4 ${bgColor || "bg-cyan-800"} rounded-lg min-h-36 p-4`}
    >
      <div className="w-full bg-amber-50 rounded-xl p-2 overflow-scroll" key={count}>
        {children}
      </div>
      {description && (
        <div className="flex flex-1 items-end min-h-16">
          <p className="text-center text-sm w-full">{description}</p>
        </div>
      )}
      <div
        className="absolute bottom-4 right-5 border-2 rounded-md bg-blue-100 p-2 w-10 flex flex-col items-center justify-center cursor-wait no-select"
        onClick={() => {
          setCount((prev) => prev + 1);
        }}
      >
        <RotateCcw size={20} color="black" />
        <span className="text-xs text-black">Replay</span>
      </div>
    </div>
  );
};
