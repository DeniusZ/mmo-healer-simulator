import type React from "react";

export type InitialScreenProps = {
  /* TODO */
};

export const InitialScreen: React.FC<InitialScreenProps> = () => {
  return (
    <div>
      <h1>Welcome!</h1>
      <h2>Enter your name</h2>
      <input /> <button>submit</button>
    </div>
  );
};
