"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Filter } from "lucide-react";
import { useData } from "@/hooks/use-data";

export default function FastingHistoryPage() {
  const { fastingLogs } = useData();

  return (
    <div className="space-y-8">
      <Card className="glassmorphic">
        <CardHeader className="flex-row items-center justify-between">
            <div>
                <CardTitle>تاریخچه روزه‌داری</CardTitle>
                <CardDescription>جلسات گذشته روزه‌داری خود را مرور کنید.</CardDescription>
            </div>
            <Button variant="ghost" size="icon" className="glassmorphic">
                <Filter className="h-5 w-5"/>
            </Button>
        </CardHeader>
        <CardContent className="space-y-4">
            {fastingLogs.length === 0 ? (
              <p className="text-muted-foreground text-center py-8">هیچ سابقه‌ای برای روزه‌داری وجود ندارد.</p>
            ) : (
              fastingLogs.map(log => (
                <Card key={log.id} className="glassmorphic hover:bg-primary/10 transition-colors duration-300">
                    <CardContent className="p-4 flex justify-between items-center">
                        <div>
                            <p className="font-semibold">{new Date(log.date).toLocaleDateString('fa-IR')}</p>
                            <p className="text-sm text-muted-foreground">برنامه {log.schedule}</p>
                        </div>
                        <p className="font-bold text-primary font-mono">{log.duration}</p>
                    </CardContent>
                </Card>
              ))
            )}
        </CardContent>
      </Card>
    </div>
  );
}
