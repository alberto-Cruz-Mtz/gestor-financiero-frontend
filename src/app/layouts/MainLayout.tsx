import BottomMenu from "../../components/BottomMenu";

export default function MainLayout() {
  return (
    <div className="flex flex-col h-svh bg-gray-100 dark:bg-background">
      <main className="flex-1 overflow-y-auto pb-16">{/* <Outer /> */}</main>

      <BottomMenu />
    </div>
  );
}
