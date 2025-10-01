import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { ServerCrash } from 'lucide-react';

export default function ServerErrorPage() {
  return (
    <div className="flex items-center justify-center min-h-[calc(100vh-theme(space.16)-theme(space.20))]">
      <Card className="w-full max-w-sm text-center p-8 bg-card/60 backdrop-blur-sm">
        <CardContent className="space-y-6">
          <ServerCrash className="mx-auto h-20 w-20 text-destructive" />
          <div className="space-y-2">
            <h1 className="text-3xl font-bold">خطایی در سرور رخ داد</h1>
            <p className="text-muted-foreground">مشکلی در سمت سرور ما پیش آمده است. لطفا بعدا تلاش کنید.</p>
          </div>
          <div className='flex gap-2'>
            <Button onClick={() => window.location.reload()} variant="outline" className="w-full">
                تلاش دوباره
            </Button>
            <Button asChild className="w-full bg-accent text-accent-foreground hover:bg-accent/90">
                <Link href="/">بازگشت به خانه</Link>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
