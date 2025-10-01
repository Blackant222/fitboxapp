"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import Link from "next/link";

export default function SignupPage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-4">
      <div className="w-full max-w-md">
        <div className="flex justify-center mb-6">
           <Link href="/" className="flex items-center gap-2">
             <h1 className="text-3xl font-bold text-primary">فیت‌باکس</h1>
           </Link>
        </div>
        <Card className="shadow-soft">
          <CardHeader>
            <CardTitle>ایجاد حساب کاربری</CardTitle>
            <CardDescription>برای شروع ماجراجویی фитнес خود ثبت‌نام کنید.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Input placeholder="نام و نام خانوادگی" className="shadow-soft-inset" />
            <Input type="email" placeholder="ایمیل یا شماره تلفن" className="shadow-soft-inset text-center" dir="ltr"/>
            <Input type="password" placeholder="رمز عبور" className="shadow-soft-inset text-center" dir="ltr"/>
            <Input type="password" placeholder="تکرار رمز عبور" className="shadow-soft-inset text-center" dir="ltr"/>
            <div className="flex items-center space-x-2 space-x-reverse">
                <Checkbox id="terms" />
                <Label htmlFor="terms" className="text-xs">
                    با <Link href="/terms" className="text-accent underline">شرایط خدمات</Link> و <Link href="/privacy" className="text-accent underline">سیاست حفظ حریم خصوصی</Link> موافقم.
                </Label>
            </div>
            <Button className="w-full bg-accent text-accent-foreground hover:bg-accent/90">ثبت‌نام</Button>
            <div className="relative">
                <div className="absolute inset-0 flex items-center">
                    <span className="w-full border-t" />
                </div>
                <div className="relative flex justify-center text-xs uppercase">
                    <span className="bg-background px-2 text-muted-foreground">
                    یا
                    </span>
                </div>
            </div>
            <Button variant="outline" asChild className="w-full">
                <Link href="/login">
                    ورود به حساب کاربری
                </Link>
             </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
