import type { Meta, StoryObj } from "@storybook/react";

import { InitialScreen } from "./InitialScreen";

const meta: Meta<typeof InitialScreen> = {
  component: InitialScreen,
  title: "Components/InitialScreen",
  args: {},
};

type Story = StoryObj<typeof InitialScreen>;

export const Default: Story = {};

export default meta;
