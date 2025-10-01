// src/app/workouts/[id]/page.tsx
export default function WorkoutDetailPage({ params }: { params: { id: string } }) {
  return <div>Workout Detail Page for ID: {params.id}</div>;
}
