"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useData } from "@/hooks/use-data";

export default function SettingsPage() {
    const { user } = useData();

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
                <CardDescription>{user.name} - (برای ویرایش کلیک کنید)</CardDescription>
            </CardHeader>
            <CardContent>
                <Button asChild variant="link" className="p-0 text-secondary">
                    <Link href="/onboarding">ویرایش پروفایل و اهداف</Link>
                </Button>
            </CardContent>
        </Card>
        <Card className="glassmorphic">
            <CardHeader>
                <CardTitle className="text-lg">نوتیفیکیشن‌ها</CardTitle>
                <CardDescription>ترجیح فعلی: {user.notifications}</CardDescription>
            </CardHeader>
            <CardContent>
                 <Button asChild variant="link" className="p-0 text-secondary">
                    <Link href="/fasting/setup">مدیریت نوتیفیکیشن‌ها</Link>
                </Button>
            </CardContent>
        </Card>
      </div>
      
       <div className="space-y-4 pt-4">
            <h3 className="text-lg font-bold text-center">دسترسی سریع</h3>
            <div className="grid grid-cols-1 gap-4">
                <Button asChild variant="outline" className="glassmorphic">
                    <Link href="/onboarding">ویرایش پروفایل</Link>
                </Button>
                <Button asChild variant="outline" className="glassmorphic">
                    <Link href="/fasting/setup">نوتیفیکیشن‌ها</Link>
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
