import React from "react";
import { twMerge } from "tailwind-merge";

interface SpinnerProps {
  fullPage?: boolean;
  size: "sm" | "md" | "lg" | "xl";
  className?: string;
}
const Spinner = ({
  fullPage = false,
  size = "md",
  className = "",
}: SpinnerProps): React.ReactNode => {
  const sizeClasses = {
    sm: "h-8 w-8 border-2",
    md: "h-12 w-12 border-2",
    lg: "h-20 w-20 border-3",
    xl: "h-32 w-32 border-4",
  };

  const spinner = (
    <div
      className={twMerge(
        ` border-solid animate-spin rounded-full border-t-black border-b-transparent ${sizeClasses[size]} ${className}`
      )}
    />
  );

  if (fullPage) {
    return (
      <div className="w-screen h-screen flex items-center justify-center">
        {spinner}
      </div>
    );
  }

  return spinner;
};

export default Spinner;

//  w-screen h-screen flex items-center justify-center
