"use client";

import { useState } from "react";
import { Camera, Loader2, Send } from "lucide-react";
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
import { analyzeProductLabel, AnalyzeProductLabelOutput } from "@/ai/flows/analyze-product-label";
import Image from "next/image";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { AlertCircle } from "lucide-react";

export default function LabelScannerPage() {
  const [photo, setPhoto] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [result, setResult] = useState<AnalyzeProductLabelOutput | null>(null);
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

  const handleAnalysis = async () => {
    if (!preview) {
      toast({
        title: "No photo selected",
        description: "Please select a photo of the product label.",
        variant: "destructive",
      });
      return;
    }

    setIsLoading(true);
    setResult(null);

    try {
      const analysisResult = await analyzeProductLabel({ photoDataUri: preview });
      setResult(analysisResult);
    } catch (error) {
      console.error(error);
      toast({
        title: "Analysis Failed",
        description: "Could not analyze the label. Please try again with a clear photo.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Product Label Scanner</h1>
        <p className="text-muted-foreground">
          Scan a product label to get nutritional info and health warnings.
        </p>
      </div>
      <div className="grid gap-8 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Scan Label</CardTitle>
            <CardDescription>Upload a clear photo of the product's nutritional label.</CardDescription>
          </CardHeader>
          <CardContent>
             <div className="relative flex justify-center items-center h-64 border-2 border-dashed rounded-lg">
              {preview ? (
                <Image src={preview} alt="Label preview" fill className="object-contain rounded-lg" />
              ) : (
                <div className="text-center text-muted-foreground">
                  <Camera className="mx-auto h-12 w-12" />
                  <p>Label photo preview</p>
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
          </CardContent>
          <CardFooter>
            <Button onClick={handleAnalysis} disabled={isLoading || !preview} className="w-full">
              {isLoading ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              ) : (
                <Send className="mr-2 h-4 w-4" />
              )}
              {isLoading ? "Analyzing..." : "Analyze Label"}
            </Button>
          </CardFooter>
        </Card>
        
        <Card>
            <CardHeader>
                <CardTitle>Analysis Result</CardTitle>
                <CardDescription>Here's what the AI found on the label.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                 {isLoading && (
                    <div className="flex items-center justify-center h-full min-h-[200px]">
                        <Loader2 className="h-8 w-8 animate-spin text-primary" />
                    </div>
                )}
                {!isLoading && !result && (
                    <div className="flex items-center justify-center h-full min-h-[200px] text-muted-foreground">
                        <p>Results will appear here.</p>
                    </div>
                )}
                {result && (
                    <div className="space-y-4">
                        <div>
                            <h3 className="font-semibold mb-1">Nutritional Information</h3>
                            <p className="text-sm whitespace-pre-wrap">{result.nutritionalInformation}</p>
                        </div>
                         <Alert variant="destructive">
                            <AlertCircle className="h-4 w-4" />
                            <AlertTitle>Health Warnings</AlertTitle>
                            <AlertDescription>
                                {result.healthWarnings || "No specific warnings identified."}
                            </AlertDescription>
                        </Alert>
                    </div>
                )}
            </CardContent>
        </Card>
      </div>
    </div>
  );
}
