"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function ResetPasswordPage({ params }: { params: { token: string } }) {
  const router = useRouter();

  const handleReset = () => {
    // Simulate API call
    console.log("Password reset for token:", params.token);
    // On success:
    alert("رمز عبور با موفقیت بازنشانی شد! به صفحه ورود هدایت می‌شوید.");
    router.push("/login");
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-4">
      <div className="w-full max-w-md">
         <div className="flex justify-center mb-6">
           <Link href="/" className="flex items-center gap-2">
             <h1 className="text-3xl font-bold text-primary">فیت‌باکس</h1>
           </Link>
         </div>
        <Card className="bg-glass backdrop-blur-lg border border-white/10 shadow-glass">
          <CardHeader>
            <CardTitle>بازنشانی رمز عبور</CardTitle>
            <CardDescription>رمز عبور جدید خود را وارد کنید.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Input
              type="password"
              placeholder="رمز عبور جدید"
              className="bg-background/20 text-center"
              dir="ltr"
            />
            <Input
              type="password"
              placeholder="تکرار رمز عبور جدید"
              className="bg-background/20 text-center"
              dir="ltr"
            />
            <Button onClick={handleReset} className="w-full bg-accent text-accent-foreground hover:bg-accent/90">بازنشانی</Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
