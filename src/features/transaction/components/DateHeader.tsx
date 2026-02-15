interface DateHeaderProps {
  date: string;
}

// Composition Components
export const DateHeader = ({ date }: DateHeaderProps) => (
  <div className="text-xs text-default-400 font-medium uppercase mb-3 mt-6">
    {date}
  </div>
);
