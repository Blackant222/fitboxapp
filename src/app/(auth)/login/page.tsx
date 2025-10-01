"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import Link from "next/link";

export default function LoginPage() {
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
             <CardTitle>ورود به حساب کاربری</CardTitle>
             <CardDescription>برای دسترسی به برنامه خود وارد شوید.</CardDescription>
           </CardHeader>
           <CardContent className="space-y-4">
             <Input
                type="email"
                placeholder="ایمیل یا شماره تلفن"
                className="shadow-soft-inset text-center"
                dir="ltr"
              />
             <Input
                type="password"
                placeholder="رمز عبور"
                className="shadow-soft-inset text-center"
                dir="ltr"
              />
             <Button className="w-full bg-accent text-accent-foreground hover:bg-accent/90">ورود</Button>
             <div className="text-center text-sm">
                <Link href="/forgot-password" prefetch={false} className="text-accent hover:underline">
                    رمز عبور خود را فراموش کرده‌اید؟
                </Link>
             </div>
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
                <Link href="/signup">
                    حساب جدید بسازید
                </Link>
             </Button>
           </CardContent>
         </Card>
       </div>
    </div>
  );
}
