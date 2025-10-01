"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import Link from "next/link";
import { ChevronLeft } from "lucide-react";

export default function ForgotPasswordPage() {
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
            <CardTitle>فراموشی رمز عبور</CardTitle>
            <CardDescription>ایمیل یا شماره تلفن خود را برای دریافت کد بازنشانی وارد کنید.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Input
              type="email"
              placeholder="ایمیل یا شماره تلفن"
              className="bg-background/20 text-center"
              dir="ltr"
            />
            <Button className="w-full">ارسال کد</Button>
            <Button variant="link" asChild className="w-full text-secondary">
                <Link href="/login" className="flex items-center justify-center gap-1">
                     بازگشت به صفحه ورود
                    <ChevronLeft className="h-4 w-4" />
                </Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
