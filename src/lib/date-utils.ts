export function getDateRangeFromFilter(
  filter: "Today" | "This Week" | "This Month" | "Last Month"
) {
  const now = new Date();
  const start = new Date();

  if (filter === "This Week") {
    const day = now.getDay();
    const diff = now.getDate() - day + (day === 0 ? -6 : 1); // Start of week
    start.setDate(diff);
  } else if (filter === "This Month") {
    start.setDate(1);
  } else if (filter === "Last Month") {
    const currentMonth = now.getMonth();
    const currentYear = now.getFullYear();

    const lastMonth = new Date(currentYear, currentMonth - 1, 1);
    const lastMonthEnd = new Date(currentYear, currentMonth, 0);

    return {
      startDate: lastMonth.toISOString().split("T")[0],
      endDate: lastMonthEnd.toISOString().split("T")[0],
    };
  }

  return {
    startDate: start.toISOString().split("T")[0],
    endDate: now.toISOString().split("T")[0],
  };
}
