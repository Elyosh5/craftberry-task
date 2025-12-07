"use client";
import { useEffect, useState } from "react";

type ProgressProps = {
  current: number;
  total?: number;
};

const Progress = ({ current, total = 5 }: ProgressProps) => {
  const [deviceWidth, setDeviceWidth] = useState<number>(0);

  const radius = deviceWidth < 800 ? 50 : 60;

  useEffect(() => {
    setDeviceWidth(window.innerWidth);

    const handleResize = () => {
      setDeviceWidth(window.innerWidth);
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const stroke = 6;
  const normalizedRadius = radius - stroke * 2;
  const circumference = normalizedRadius * 2 * Math.PI;
  const progress = Math.min(current / total, 1);
  const strokeDashoffset = circumference - progress * circumference;

  return (
    <div className="transition-all duration-900 ease-in">
      <svg
        height={radius * 2}
        width={radius * 2}
        className="-rotate-90 relative"
      >
        <circle
          stroke="#e6f2fa"
          fill="transparent"
          strokeWidth={stroke}
          r={normalizedRadius}
          cx={radius}
          cy={radius}
        />

        <circle
          stroke="#94d5f5"
          fill="transparent"
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={`${circumference} ${circumference}`}
          strokeDashoffset={strokeDashoffset}
          r={normalizedRadius}
          cx={radius}
          cy={radius}
          style={{ transition: "stroke-dashoffset 0.4s ease" }}
        />

        <text
          x="50%"
          y="50%"
          textAnchor="middle"
          dominantBaseline="middle"
          transform={`rotate(90, ${radius}, ${radius})`}
          fontSize="20"
          fontWeight="500"
          fill="#1b1b1b"
        >
          {current}/{total}
        </text>
      </svg>
    </div>
  );
};

export default Progress;
