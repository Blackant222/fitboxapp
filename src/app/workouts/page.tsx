"use client";

import { useState } from "react";
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, XAxis, YAxis } from "recharts";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";

const workoutSchema = z.object({
  exercise: z.string().min(1, "نام حرکت الزامی است."),
  sets: z.coerce.number().min(1, "حداقل ۱ ست باید باشد."),
  reps: z.coerce.number().min(1, "حداقل ۱ تکرار باید باشد."),
  weight: z.coerce.number().min(0, "وزن نمی‌تواند منفی باشد."),
  rest: z.coerce.number().min(0, "زمان استراحت نمی‌تواند منفی باشد."),
});

type Workout = z.infer<typeof workoutSchema> & { id: number; date: Date };

const mockProgress = [
  { date: "فروردین", volume: 2000 },
  { date: "اردیبهشت", volume: 2200 },
  { date: "خرداد", volume: 2500 },
  { date: "تیر", volume: 2400 },
  { date: "مرداد", volume: 2800 },
  { date: "شهریور", volume: 3000 },
];

const chartConfig = {
  volume: {
    label: "حجم تمرین",
    color: "hsl(var(--primary))",
  },
};

export default function StrengthTrainingPage() {
  const [workouts, setWorkouts] = useState<Workout[]>([]);

  const form = useForm<z.infer<typeof workoutSchema>>({
    resolver: zodResolver(workoutSchema),
    defaultValues: {
      exercise: "",
      sets: 3,
      reps: 10,
      weight: 0,
      rest: 60,
    },
  });

  function onSubmit(values: z.infer<typeof workoutSchema>) {
    const newWorkout: Workout = {
      ...values,
      id: Date.now(),
      date: new Date(),
    };
    setWorkouts((prev) => [newWorkout, ...prev]);
    form.reset();
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">گزارش تمرین قدرتی</h1>
        <p className="text-muted-foreground">
          تمرینات خود را ثبت کنید و پیشرفت خود را در طول زمان دنبال کنید.
        </p>
      </div>
      <div className="grid gap-8 lg:grid-cols-3">
        <div className="lg:col-span-1">
          <Card className="shadow-soft">
            <CardHeader>
              <CardTitle>ثبت تمرین جدید</CardTitle>
            </CardHeader>
            <CardContent>
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                  <FormField
                    control={form.control}
                    name="exercise"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>نام حرکت</FormLabel>
                        <FormControl>
                          <Input placeholder="مثلا: پرس سینه" {...field} className="shadow-soft-inset" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <div className="grid grid-cols-2 gap-4">
                    <FormField control={form.control} name="sets" render={({ field }) => (<FormItem><FormLabel>ست</FormLabel><FormControl><Input type="number" {...field} className="shadow-soft-inset" /></FormControl><FormMessage /></FormItem>)} />
                    <FormField control={form.control} name="reps" render={({ field }) => (<FormItem><FormLabel>تکرار</FormLabel><FormControl><Input type="number" {...field} className="shadow-soft-inset" /></FormControl><FormMessage /></FormItem>)} />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                     <FormField control={form.control} name="weight" render={({ field }) => (<FormItem><FormLabel>وزن (kg)</FormLabel><FormControl><Input type="number" {...field} className="shadow-soft-inset" /></FormControl><FormMessage /></FormItem>)} />
                     <FormField control={form.control} name="rest" render={({ field }) => (<FormItem><FormLabel>استراحت (sec)</FormLabel><FormControl><Input type="number" {...field} className="shadow-soft-inset" /></FormControl><FormMessage /></FormItem>)} />
                  </div>
                  <Button type="submit" className="w-full bg-accent text-accent-foreground hover:bg-accent/90">افزودن تمرین</Button>
                </form>
              </Form>
            </CardContent>
          </Card>
        </div>
        <div className="lg:col-span-2 space-y-8">
          <Card className="shadow-soft">
            <CardHeader>
              <CardTitle>تاریخچه تمرینات</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>حرکت</TableHead>
                    <TableHead>ست</TableHead>
                    <TableHead>تکرار</TableHead>
                    <TableHead>وزن</TableHead>
                    <TableHead>تاریخ</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {workouts.length > 0 ? (
                    workouts.map((workout) => (
                      <TableRow key={workout.id}>
                        <TableCell className="font-medium">{workout.exercise}</TableCell>
                        <TableCell>{workout.sets}</TableCell>
                        <TableCell>{workout.reps}</TableCell>
                        <TableCell>{workout.weight} kg</TableCell>
                        <TableCell>{workout.date.toLocaleDateString('fa-IR')}</TableCell>
                      </TableRow>
                    ))
                  ) : (
                    <TableRow>
                      <TableCell colSpan={5} className="text-center h-24">
                        هنوز تمرینی ثبت نشده است.
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
          <Card className="shadow-soft">
            <CardHeader>
              <CardTitle>پیشرفت حجم کل</CardTitle>
            </CardHeader>
            <CardContent>
              <ChartContainer config={chartConfig} className="h-[250px] w-full">
                <BarChart accessibilityLayer data={mockProgress}>
                  <CartesianGrid vertical={false} />
                  <XAxis dataKey="date" tickLine={false} tickMargin={10} axisLine={false} />
                  <YAxis tickLine={false} axisLine={false} />
                  <ChartTooltip cursor={false} content={<ChartTooltipContent />} />
                  <Bar dataKey="volume" fill="var(--color-primary)" radius={8} />
                </BarChart>
              </ChartContainer>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
