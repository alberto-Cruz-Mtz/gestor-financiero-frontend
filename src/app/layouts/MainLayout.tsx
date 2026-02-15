import AppRoutes from "@/components/Menu/AppRoutes";
import BottomMenu from "../../components/Menu/BottomMenu";
import { AnimatePresence, motion } from "framer-motion";
import { useLocation } from "react-router";

export default function MainLayout() {
  const location = useLocation();

  return (
    <div className="flex flex-col h-svh bg-gray-300 dark:bg-background">
      <main className="flex-1 overflow-y-auto pb-16">
        <AnimatePresence mode="wait">
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{
              duration: 0.15, // Más rápido = más nativo
              ease: "easeInOut", // Suavidad
            }}
          >
            <AppRoutes />
          </motion.div>
        </AnimatePresence>
      </main>

      <BottomMenu />
    </div>
  );
}
