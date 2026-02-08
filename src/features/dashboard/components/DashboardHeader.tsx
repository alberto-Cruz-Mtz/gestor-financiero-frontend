import ThemeButton from "@/components/ThemeButton/ThemeButton";

export function DashboardHeader() {
  const currentTime = getTimeOfDay();

  return (
    <div className="px-4 flex justify-between">
      <article>
        <h1 className="text-2xl font-bold"> {messages[currentTime]}, Alex</h1>
        <p className="text-sm font-medium text-gray-600">
          Aqui tienes tu resumen financiero del dia hoy
        </p>
      </article>
      <ThemeButton />
    </div>
  );
}

export type TimeOfDay = "dia" | "tarde" | "noche";

function getTimeOfDay(): TimeOfDay {
  const hour = new Date().getHours();

  if (hour >= 5 && hour < 12) {
    return "dia";
  }
  if (hour >= 12 && hour < 19) {
    return "tarde";
  }

  return "noche";
}

const messages: Record<TimeOfDay, string> = {
  dia: "Buenos dias",
  tarde: "Buenas tardes",
  noche: "Buenas noches",
};
