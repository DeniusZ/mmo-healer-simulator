import type React from "react";
import { HealthBar } from "../HealthBar/HealthBar";

export type MainScreenProps = {
  /* TODO */
};

export const MainScreen: React.FC<MainScreenProps> = () => {
  return (
    <div>
      <HealthBar title="Tank" maxHealth={1000} />
      <HealthBar title="You" maxHealth={500} />
      <HealthBar title="DPS" maxHealth={400} />
      <HealthBar title="DPS" maxHealth={400} />
      <HealthBar title="DPS" maxHealth={400} />
    </div>
  );
};
