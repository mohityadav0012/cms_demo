export function formatDate(date?: string | null) {
  if (!date) {
    return "Coming soon";
  }

  return new Intl.DateTimeFormat("en", {
    year: "numeric",
    month: "short",
    day: "numeric",
  }).format(new Date(date));
}
