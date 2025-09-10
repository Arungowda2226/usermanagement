import React from "react";

export function Card({ children, ...props }) {
  return <div className="bg-white rounded-xl shadow-md" {...props}>{children}</div>;
}

export function CardContent({ children, ...props }) {
  return <div className="p-4" {...props}>{children}</div>;
}
