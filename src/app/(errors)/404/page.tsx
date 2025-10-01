import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { FileQuestion } from 'lucide-react';

export default function NotFoundPage() {
  return (
    <div className="flex items-center justify-center min-h-[calc(100vh-theme(space.16)-theme(space.20))]">
      <Card className="w-full max-w-sm text-center p-8 bg-card/60 backdrop-blur-sm">
        <CardContent className="space-y-6">
          <FileQuestion className="mx-auto h-20 w-20 text-primary" />
          <div className="space-y-2">
            <h1 className="text-3xl font-bold">صفحه مورد نظر یافت نشد</h1>
            <p className="text-muted-foreground">متأسفانه صفحه‌ای که به دنبال آن بودید وجود ندارد.</p>
          </div>
          <Button asChild className="w-full bg-accent text-accent-foreground hover:bg-accent/90">
            <Link href="/">بازگشت به خانه</Link>
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
