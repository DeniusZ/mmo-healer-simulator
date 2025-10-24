import type { Meta, StoryObj } from "@storybook/react";

import { HealthBar } from "./HealthBar";

const meta: Meta<typeof HealthBar> = {
  component: HealthBar,
  title: "Components/HealthBar",
  args: {
    title: "Tank",
  },
};

type Story = StoryObj<typeof HealthBar>;

export const Default: Story = {};

export default meta;
