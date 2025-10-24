import React, { useState } from "react";

export type HealthBarProps = {
  title: string;
  maxHealth: number;
};

const HEALING_AMOUNT = 25;
const CAST_TIME = 500; // 1 second

export const HealthBar: React.FC<HealthBarProps> = ({
  title,
  maxHealth = 100,
}) => {
  const [currentHealth, setCurrentHealth] = useState(50);
  const [isCasting, setIsCasting] = useState(false);
  const [castProgress, setCastProgress] = useState(0);

  const handleClick = () => {
    if (isCasting) return; // prevent double-casting
    setIsCasting(true);
    setCastProgress(0);

    let startTime: number | null = null;

    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp;

      const elapsed = timestamp - startTime;
      const progress = Math.min((elapsed / CAST_TIME) * 100, 100);
      setCastProgress(progress);

      if (progress < 100) {
        requestAnimationFrame(animate);
      } else {
        setIsCasting(false);
        setCastProgress(0);
        setCurrentHealth((prev) => Math.min(prev + HEALING_AMOUNT, maxHealth));
      }
    };

    requestAnimationFrame(animate);
  };

  return (
    <button
      onClick={handleClick}
      disabled={isCasting}
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "flex-start",
        gap: "0.25rem",
        padding: "0.5rem",
        border: "1px solid #ccc",
        borderRadius: "8px",
        cursor: isCasting ? "wait" : "pointer",
      }}
    >
      <label htmlFor={`health-${title}`}>{title}:</label>
      <meter
        id={`health-${title}`}
        value={currentHealth}
        min={0}
        max={maxHealth}
        low={maxHealth * 0.25}
        high={maxHealth * 0.75}
        optimum={maxHealth}
        style={{ width: "150px", height: "1rem" }}
      />
      {isCasting && (
        <progress
          value={castProgress}
          max={100}
          style={{
            width: "150px",
            height: "0.5rem",
            transition: "value 0.1s linear",
          }}
        />
      )}
    </button>
  );
};
