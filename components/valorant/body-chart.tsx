"use client";

import React from "react";

type BodyChartProps = {
  shots: {
    head: { percent: number; hits: number };
    body: { percent: number; hits: number };
    legs: { percent: number; hits: number };
  };
  avgHs?: number[]; // optional average headshot % over matches
};

export const BodyChart: React.FC<BodyChartProps> = ({ shots, avgHs = [] }) => {
  const getGradient = (percent: number) => {
    const opacity = Math.min(percent / 100, 1);
    return `linear-gradient(180deg, rgba(0, 255, 255, ${opacity}) 0%, rgba(0, 200, 255, ${opacity}) 100%)`;
  };

  return (
    <div></div>
  );
};
