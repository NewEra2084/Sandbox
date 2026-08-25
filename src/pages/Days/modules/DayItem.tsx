type Props = {
  children?: React.ReactNode;
  description?: string;
  bgColor?: string;
};

export const DayItem = ({ children, description, bgColor }: Props) => {
  return (
    <div
      className={`flex flex-col gap-4 ${bgColor || "bg-cyan-800"} rounded-lg min-h-36 p-4`}
    >
      <div>{children}</div>
      {description && (
        <div className="flex flex-1 items-end">
          <p className="text-center text-sm w-full">{description}</p>
        </div>
      )}
    </div>
  );
};
