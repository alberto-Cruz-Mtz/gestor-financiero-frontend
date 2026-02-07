import { Tabs, Tab } from "@heroui/tabs";
import Icon from "./Icon";

export default function BottomMenu() {
  return (
    <Tabs
      defaultSelectedKey="/"
      variant="bordered"
      color="primary"
      size="lg"
      classNames={{ tabList: "w-full", base: "w-full" }}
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
