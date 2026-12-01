import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { CategoryFilter } from "../components/CategoryFilter";
import { catalogCategories } from "./fixtures";

const meta = {
  title: "Project/CategoryFilter",
  component: CategoryFilter,
} satisfies Meta<typeof CategoryFilter>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: function Render() {
    const [selected, setSelected] = useState("Featured");
    return <CategoryFilter categories={catalogCategories()} selected={selected} onSelect={setSelected} />;
  },
};
