import BottomMenu from "../../components/BottomMenu";

export default function MainLayout() {
  return (
    <div className="flex flex-col h-svh bg-gray-50">
      <main className="flex-1 overflow-y-auto pb-4">{/* <Outer /> */}</main>

      <footer className="sticky bottom-0 z-50 w-full px-4 py-3">
        <BottomMenu />
      </footer>
    </div>
  );
}
