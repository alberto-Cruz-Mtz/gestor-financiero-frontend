import { Tabs, Tab } from "@heroui/tabs";
import Icon from "../Icon";
import { useNavigate } from "react-router";
import type { Key } from "react";

export default function NavigationTabs() {
  const navigate = useNavigate();

  const handleSelectionChange = (key: Key) => {
    navigate(key.toString());
  };

  return (
    <Tabs
      variant="light"
      onSelectionChange={handleSelectionChange}
      color="primary"
      radius="full"
      size="lg"
      classNames={{
        tabList: [
          "w-full relative rounded-full p-2 gap-2",
          "bg-background/60 dark:bg-default-100/30",
          "backdrop-blur-xl backdrop-saturate-150",
          "border border-white/20 dark:border-default-200/50",
          "shadow-2xl",
        ],
        cursor: [
          "w-full bg-primary/20",
          "dark:bg-white/20",
          "shadow-none rounded-full",
        ],
        tab: " h-12 px-4",
        tabContent:
          "group-data-[selected=true]:text-primary group-data-[selected=true]:scale-110 transition-transform",
        base: "w-full",
      }}
    >
      <Tab key="/" title={<Icon id="icon-home" ariaLabel="inicio" />} />
      <Tab
        key="/fund"
        title={<Icon id="icon-archive-drawer" ariaLabel="fondos" />}
      />
      <Tab
        key="/budget"
        title={<Icon id="icon-water-glass" ariaLabel="presupuestos" />}
      />
      <Tab
        key="/transaction"
        title={<Icon id="icon-note-with-text" ariaLabel="transacciones" />}
      />
    </Tabs>
  );
}
