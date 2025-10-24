import type { Meta, StoryObj } from "@storybook/react";

import { LFGScreen } from "./LFGScreen";

const meta: Meta<typeof LFGScreen> = {
  component: LFGScreen,
  title: "Components/LFGScreen",
  args: {},
};

type Story = StoryObj<typeof LFGScreen>;

export const Default: Story = {};

export default meta;
