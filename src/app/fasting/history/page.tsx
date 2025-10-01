"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Filter } from "lucide-react";

const mockHistory = [
    { id: '1', date: "۱۴۰۳/۰۴/۲۰", duration: "۱۶:۰۵:۱۰", schedule: "16:8" },
    { id: '2', date: "۱۴۰۳/۰۴/۱۹", duration: "۱۶:۰۱:۴۵", schedule: "16:8" },
    { id: a: '3', date: "۱۴۰۳/۰۴/۱۸", duration: "۱۵:۵۸:۳۰", schedule: "16:8" },
];


export default function FastingHistoryPage() {
  return (
    <div className="space-y-8">
      <Card className="shadow-soft">
        <CardHeader className="flex-row items-center justify-between">
            <div>
                <CardTitle>تاریخچه روزه‌داری</CardTitle>
                <CardDescription>جلسات گذشته روزه‌داری خود را مرور کنید.</CardDescription>
            </div>
            <Button variant="ghost" size="icon">
                <Filter className="h-5 w-5"/>
            </Button>
        </CardHeader>
        <CardContent className="space-y-4">
            {mockHistory.map(log => (
                <Card key={log.id} className="shadow-soft hover:bg-secondary/50 transition-colors">
                    <CardContent className="p-4 flex justify-between items-center">
                        <div>
                            <p className="font-semibold">{log.date}</p>
                            <p className="text-sm text-muted-foreground">برنامه {log.schedule}</p>
                        </div>
                        <p className="font-bold text-primary font-mono">{log.duration}</p>
                    </CardContent>
                </Card>
            ))}
        </CardContent>
      </Card>
    </div>
  );
}
