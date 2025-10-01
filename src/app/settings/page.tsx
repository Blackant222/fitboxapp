
"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function SettingsPage() {
    // Client-side rendering guard
    const [isClient, setIsClient] = useState(false);
    useEffect(() => {
        setIsClient(true);
    }, []);

    return (
    <div className="space-y-6">
       <Card className="glassmorphic">
        <CardHeader>
          <CardTitle className="text-primary">تنظیمات</CardTitle>
        </CardHeader>
      </Card>

      <div className="space-y-6">
        <Card className="glassmorphic">
            <CardHeader>
                <CardTitle className="text-lg">پروفایل</CardTitle>
                <CardDescription>علی حسینی - ali@example.com</CardDescription>
            </CardHeader>
            <CardContent>
                <Button asChild variant="link" className="p-0 text-secondary">
                    <Link href="/settings/profile">ویرایش پروفایل</Link>
                </Button>
            </CardContent>
        </Card>
        <Card className="glassmorphic">
            <CardHeader>
                <CardTitle className="text-lg">نوتیفیکیشن‌ها</CardTitle>
                <CardDescription>نوتیفیکیشن‌های روزه: روشن</CardDescription>
            </CardHeader>
            <CardContent>
                 <Button asChild variant="link" className="p-0 text-secondary">
                    <Link href="/settings/notifications">مدیریت نوتیفیکیشن‌ها</Link>
                </Button>
            </CardContent>
        </Card>
      </div>
      
       <div className="space-y-4 pt-4">
            <h3 className="text-lg font-bold text-center">دسترسی سریع</h3>
            <div className="grid grid-cols-1 gap-4">
                <Button asChild variant="outline" className="glassmorphic">
                    <Link href="/settings/profile">ویرایش پروفایل</Link>
                </Button>
                <Button asChild variant="outline" className="glassmorphic">
                    <Link href="/settings/notifications">نوتیفیکیشن‌ها</Link>
                </Button>
                 <Button asChild variant="outline" className="glassmorphic">
                    <Link href="/privacy">سیاست حفظ حریم خصوصی</Link>
                </Button>
                 <Button asChild variant="outline" className="glassmorphic">
                    <Link href="/terms">شرایط استفاده</Link>
                </Button>
            </div>
       </div>

    </div>
  );
}
