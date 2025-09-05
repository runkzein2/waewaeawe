
import React from "react";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

interface LoadingSpinnerProps {
  size?: "sm" | "md" | "lg";
  color?: "primary" | "secondary" | "white";
  className?: string;
  text?: string;
}

const LoadingSpinner = ({
  size = "md",
  color = "primary",
  className,
  text,
}: LoadingSpinnerProps) => {
  const sizeClasses = {
    sm: "w-5 h-5",
    md: "w-8 h-8",
    lg: "w-12 h-12",
  };

  const colorClasses = {
    primary: "text-auction-blue",
    secondary: "text-auction-light-blue",
    white: "text-white",
  };

  return (
    <div className={cn("flex flex-col items-center justify-center", className)}>
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
        className={cn("border-b-2 rounded-full", sizeClasses[size], colorClasses[color])}
      />
      {text && (
        <p
          className={cn(
            "mt-2 text-sm font-medium",
            color === "white" ? "text-white" : "text-gray-600"
          )}
        >
          {text}
        </p>
      )}
    </div>
  );
};

export default LoadingSpinner;
