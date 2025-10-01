// src/app/calorie-tracker/[id]/page.tsx
export default function MealEntryPage({ params }: { params: { id: string } }) {
  return <div>Meal Entry Page for ID: {params.id}</div>;
}
