"use client";

import type React from "react";

import { useAppStore } from "@/lib/store";
import { neonColors } from "@/lib/data/neon-colors";
import { useEffect, useState } from "react";

interface FunkyWrapperProps {
  children: React.ReactNode;
  className?: string;
}

export function FunkyWrapper({ children, className = "" }: FunkyWrapperProps) {
  const { funkyMode } = useAppStore();
  const [borderColor, setBorderColor] = useState(neonColors[0]);

  useEffect(() => {
    if (!funkyMode) return;
    const interval = setInterval(() => {
      setBorderColor(neonColors[Math.floor(Math.random() * neonColors.length)]);
    }, 500);
    return () => clearInterval(interval);
  }, [funkyMode]);

  if (!funkyMode) return <div className={className}>{children}</div>;

  return (
    <div
      className={`p-2 rounded-2xl transition-all duration-300 ${className}`}
      style={{
        border: `3px solid ${borderColor}`,
        background: "rgba(0,0,0,0.1)",
        boxShadow: `0 0 20px ${borderColor}40`,
      }}
    >
      {/* Remove any border classes from children by cloning and modifying */}
      {React.Children.map(children, (child) => {
        if (React.isValidElement(child)) {
          // Remove border-related classes from the child's className
          const childClassName = child.props.className || "";
          const cleanClassName = childClassName
            .split(" ")
            .filter((cls) => !cls.includes("border"))
            .join(" ");

          return React.cloneElement(child, {
            ...child.props,
            className: cleanClassName,
            style: {
              ...child.props.style,
              border: "none", // Explicitly remove any border
            },
          });
        }
        return child;
      })}
    </div>
  );
}
