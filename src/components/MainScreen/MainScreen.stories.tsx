import type { Meta, StoryObj } from "@storybook/react";

import { MainScreen } from "./MainScreen";

const meta: Meta<typeof MainScreen> = {
  component: MainScreen,
  title: "Components/MainScreen",
  args: {},
};

type Story = StoryObj<typeof MainScreen>;

export const Default: Story = {};

export default meta;
