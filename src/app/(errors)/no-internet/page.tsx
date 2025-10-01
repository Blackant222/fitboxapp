import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { WifiOff } from 'lucide-react';

export default function NoInternetPage() {
  return (
    <div className="flex items-center justify-center min-h-[calc(100vh-theme(space.16)-theme(space.20))]">
      <Card className="w-full max-w-sm text-center p-8 bg-card/60 backdrop-blur-sm">
        <CardContent className="space-y-6">
          <WifiOff className="mx-auto h-20 w-20 text-muted-foreground" />
          <div className="space-y-2">
            <h1 className="text-3xl font-bold">اتصال به اینترنت قطع است</h1>
            <p className="text-muted-foreground">لطفاً اتصال اینترنت خود را بررسی کرده و دوباره امتحان کنید.</p>
          </div>
          <Button onClick={() => window.location.reload()} className="w-full bg-accent text-accent-foreground hover:bg-accent/90">
            تلاش دوباره
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
