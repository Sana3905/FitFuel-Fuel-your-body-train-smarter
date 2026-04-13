/** Sums numeric kcal values from meal rows (supports parsing "320 kcal" style strings). */
export function sumMealCalories(meals: { kcal: number | string }[]): number {
  return meals.reduce((sum, m) => {
    if (typeof m.kcal === "number" && Number.isFinite(m.kcal)) return sum + m.kcal;
    const n = parseInt(String(m.kcal).replace(/\D/g, ""), 10);
    return sum + (Number.isFinite(n) ? n : 0);
  }, 0);
}
