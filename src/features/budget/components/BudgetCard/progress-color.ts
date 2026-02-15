export const getProgressColor = (percentage: number) => {
  if (percentage >= 80) return "danger";
  if (percentage >= 50) return "warning";
  return "success";
};
