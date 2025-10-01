"use client";

import { useState } from "react";
import { Camera, Loader2, PlusCircle, Send } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { estimateCaloriesFromPhoto, CalorieEstimationFromPhotoOutput } from "@/ai/flows/calorie-estimation-from-photo";
import Image from "next/image";

export default function CalorieCounterPage() {
  const [photo, setPhoto] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [result, setResult] = useState<CalorieEstimationFromPhotoOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setPhoto(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
      setResult(null);
    }
  };

  const handleEstimation = async () => {
    if (!preview) {
      toast({
        title: "No photo selected",
        description: "Please select a photo of your meal first.",
        variant: "destructive",
      });
      return;
    }

    setIsLoading(true);
    setResult(null);

    try {
      const estimationResult = await estimateCaloriesFromPhoto({ photoDataUri: preview });
      setResult(estimationResult);
    } catch (error) {
      console.error(error);
      toast({
        title: "Estimation Failed",
        description: "Could not estimate calories from the photo. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Calorie Counter</h1>
        <p className="text-muted-foreground">
          Estimate calories from a food photo or add them manually.
        </p>
      </div>
      <div className="grid gap-8 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Estimate from Photo</CardTitle>
            <CardDescription>Upload a photo of your meal for an AI-powered estimation.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="relative flex justify-center items-center h-64 border-2 border-dashed rounded-lg">
              {preview ? (
                <Image src={preview} alt="Meal preview" fill className="object-contain rounded-lg" />
              ) : (
                <div className="text-center text-muted-foreground">
                  <Camera className="mx-auto h-12 w-12" />
                  <p>Photo preview will appear here</p>
                </div>
              )}
               <Input
                id="picture"
                type="file"
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                accept="image/*"
                onChange={handleFileChange}
              />
            </div>
            {result && (
              <Card className="bg-secondary">
                <CardHeader>
                  <CardTitle className="text-xl">Estimation Result</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  <p className="text-2xl font-bold text-primary">{result.estimatedCalories} kcal</p>
                  <p className="text-sm text-muted-foreground">{result.estimatedNutrients}</p>
                </CardContent>
              </Card>
            )}
          </CardContent>
          <CardFooter>
            <Button onClick={handleEstimation} disabled={isLoading || !preview} className="w-full">
              {isLoading ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              ) : (
                <Send className="mr-2 h-4 w-4" />
              )}
              {isLoading ? "Estimating..." : "Estimate Calories"}
            </Button>
          </CardFooter>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Manual Entry</CardTitle>
             <CardDescription>Log a meal or snack manually.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
             <Input placeholder="Food item (e.g., Apple)" />
             <Input type="number" placeholder="Calories (e.g., 95)" />
          </CardContent>
          <CardFooter>
            <Button className="w-full">
              <PlusCircle className="mr-2 h-4 w-4" />
              Add to Log
            </Button>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}
