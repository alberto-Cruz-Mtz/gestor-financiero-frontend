import { MetricCard } from "./MetricCard";

export function MetricsCarousel() {
  return (
    <div className="w-full mt-6 px-4 flex gap-4 overflow-x-auto snap-x snap-mandatory pb-4 no-scrollbar">
      <div className="w-[85vw] max-w-md shrink-0 snap-center">
        <MetricCard isIncrease amount="12,345.65" />
      </div>
      <div className="w-[85vw] max-w-md shrink-0 snap-center">
        <MetricCard amount="1,200.00" type="expense" color="danger" />
      </div>
      <div className="w-[85vw] max-w-md shrink-0 snap-center">
        <MetricCard
          isIncrease
          amount="3,500.00"
          type="income"
          color="success"
        />
      </div>
    </div>
  );
}
