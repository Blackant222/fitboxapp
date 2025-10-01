// src/app/design-system/page.tsx
'use client';

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Switch } from '@/components/ui/switch';
import { Apple, Dumbbell, Home, Settings, Trophy, Search, Bell, ChevronLeft, Filter } from 'lucide-react';
import { notFound } from 'next/navigation';
import { SiteHeader } from '@/components/site-header';
import { BottomNav } from '@/components/bottom-nav';
import { ThemeToggle } from '@/components/theme-toggle';
import { Spinner } from '@/components/Spinner';

function CodeBlock({ code }: { code: string }) {
  return (
    <pre className="mt-4 p-4 bg-muted rounded-lg shadow-inner text-xs overflow-x-auto">
      <code>{code}</code>
    </pre>
  );
}

export default function DesignSystemPage() {
    // In a real app, this might be process.env.NODE_ENV !== 'development'
    // For this environment, we will allow it.
//   if (process.env.NODE_ENV !== 'development') {
//     notFound();
//   }

  const colors = [
    { name: 'Primary', class: 'bg-primary', description: 'Brand logo, primary buttons, active states.' },
    { name: 'Secondary', class: 'bg-secondary', description: 'Secondary buttons, icons, links.' },
    { name: 'Accent', class: 'bg-accent', description: 'Progress bars, badges, highlights.' },
    { name: 'Background', class: 'bg-background border', description: 'Main app background.' },
    { name: 'Foreground', class: 'bg-foreground', description: 'Default text color.' },
    { name: 'Card', class: 'bg-card border', description: 'Background for card components.' },
    { name: 'Destructive', class: 'bg-destructive', description: 'For delete or error actions.' },
  ];

  return (
    <div className="space-y-12">
      <div className="text-center">
        <h1 className="text-3xl font-bold text-primary">نظام طراحی فیت‌باکس</h1>
        <p className="text-muted-foreground">مرجع کامل اجزای رابط کاربری برای توسعه‌دهندگان</p>
      </div>

      {/* Colors Section */}
      <Card className="bg-glass/80 backdrop-blur-2xl border border-white/10 shadow-glass">
        <CardHeader>
          <CardTitle>رنگ‌ها</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
            {colors.map((color) => (
              <div key={color.name}>
                <div className={`h-16 w-full rounded-lg ${color.class}`}></div>
                <p className="mt-2 text-sm font-medium">{color.name}</p>
                <p className="text-xs text-muted-foreground">{color.description}</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
      
      {/* Typography Section */}
      <Card className="bg-glass/80 backdrop-blur-2xl border border-white/10 shadow-glass">
        <CardHeader>
          <CardTitle>تایپوگرافی (فونت وزیر)</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
            <div>
                <p className="text-sm text-muted-foreground">Headline (text-3xl font-bold)</p>
                <p className="text-3xl font-bold">این یک عنوان اصلی است</p>
            </div>
             <div>
                <p className="text-sm text-muted-foreground">Card Title (text-2xl font-semibold)</p>
                <p className="text-2xl font-semibold">این یک عنوان کارت است</p>
            </div>
             <div>
                <p className="text-sm text-muted-foreground">Body (text-sm)</p>
                <p className="text-sm">این یک متن معمولی برای بدنه است که برای پاراگراف‌ها استفاده می‌شود.</p>
            </div>
             <div>
                <p className="text-sm text-muted-foreground">Label (text-xs)</p>
                <p className="text-xs">این یک برچسب کوچک است.</p>
            </div>
        </CardContent>
      </Card>

       {/* Icons Section */}
      <Card className="bg-glass/80 backdrop-blur-2xl border border-white/10 shadow-glass">
        <CardHeader>
          <CardTitle>آیکن‌ها</CardTitle>
        </CardHeader>
        <CardContent>
            <p className='text-muted-foreground text-sm mb-4'>Nav Icons (24px)</p>
            <div className="flex gap-6">
                <Home className="h-6 w-6"/>
                <Dumbbell className="h-6 w-6"/>
                <Trophy className="h-6 w-6"/>
                <Apple className="h-6 w-6"/>
                <Settings className="h-6 w-6"/>
            </div>
            <p className='text-muted-foreground text-sm mt-6 mb-4'>Inline Icons (16px)</p>
            <div className="flex gap-6">
                <Search className="h-4 w-4"/>
                <Bell className="h-4 w-4"/>
                <ChevronLeft className="h-4 w-4"/>
                <Filter className="h-4 w-4"/>
            </div>
        </CardContent>
      </Card>


      {/* Components Section */}
      <div className="space-y-8">
        <h2 className="text-2xl font-bold text-center">کامپوننت‌ها</h2>

        {/* Header */}
        <Accordion type="single" collapsible>
            <AccordionItem value="header">
                <AccordionTrigger>Header</AccordionTrigger>
                <AccordionContent>
                    <p className='text-sm text-muted-foreground mb-4'>هدر ۶۴ پیکسلی با افکت glassmorphic</p>
                    <SiteHeader />
                    <CodeBlock code={`<SiteHeader />`} />
                </AccordionContent>
            </AccordionItem>
        </Accordion>

        {/* Bottom Navigation */}
        <Accordion type="single" collapsible>
            <AccordionItem value="bottom-nav">
                <AccordionTrigger>Bottom Navigation</AccordionTrigger>
                <AccordionContent>
                    <p className='text-sm text-muted-foreground mb-4'>نوار ناوبری پایین ۸۰ پیکسلی با ۵ آیتم</p>
                    <div className="relative h-24">
                        <BottomNav />
                    </div>
                     <CodeBlock code={`<BottomNav />`} />
                </AccordionContent>
            </AccordionItem>
        </Accordion>
        
        {/* Card */}
        <Accordion type="single" collapsible>
            <AccordionItem value="card">
                <AccordionTrigger>Card</AccordionTrigger>
                <AccordionContent>
                     <p className='text-sm text-muted-foreground mb-4'>کارت با استایل Glassmorphic</p>
                    <Card className="bg-glass/80 backdrop-blur-2xl border border-white/10 shadow-glass">
                        <CardHeader><CardTitle>عنوان کارت</CardTitle></CardHeader>
                        <CardContent><p>این محتوای داخل کارت است.</p></CardContent>
                    </Card>
                     <CodeBlock code={`<Card className="bg-glass/80 backdrop-blur-2xl border border-white/10 shadow-glass">
  <CardHeader><CardTitle>عنوان</CardTitle></CardHeader>
  <CardContent><p>محتوا</p></CardContent>
</Card>`} />
                </AccordionContent>
            </AccordionItem>
        </Accordion>

         {/* Buttons */}
        <Accordion type="single" collapsible>
            <AccordionItem value="buttons">
                <AccordionTrigger>Buttons</AccordionTrigger>
                <AccordionContent>
                     <p className='text-sm text-muted-foreground mb-4'>دکمه‌ها با استایل مدرن</p>
                    <div className='space-y-4'>
                        <div className="flex gap-4 items-center">
                            <Button>دکمه اصلی</Button>
                            <p className='text-xs font-mono'>variant="default" (primary color)</p>
                        </div>
                         <div className="flex gap-4 items-center">
                            <Button variant="secondary">دکمه ثانویه</Button>
                             <p className='text-xs font-mono'>variant="secondary"</p>
                        </div>
                         <div className="flex gap-4 items-center">
                            <Button variant="destructive">دکمه خطر</Button>
                            <p className='text-xs font-mono'>variant="destructive"</p>
                        </div>
                         <div className="flex gap-4 items-center">
                            <Button variant="ghost">دکمه Ghost</Button>
                            <p className='text-xs font-mono'>variant="ghost"</p>
                        </div>
                    </div>
                     <CodeBlock code={`<Button>Click Me</Button>
<Button variant="secondary">Secondary</Button>`} />
                </AccordionContent>
            </AccordionItem>
        </Accordion>

        {/* Inputs */}
        <Accordion type="single" collapsible>
            <AccordionItem value="inputs">
                <AccordionTrigger>Inputs</AccordionTrigger>
                <AccordionContent>
                    <div className="space-y-6">
                        <div>
                             <Label htmlFor="text-input">ورودی متن</Label>
                             <Input id="text-input" placeholder="مثال..." className="bg-glass"/>
                        </div>
                         <div>
                             <Label>گروه رادیویی</Label>
                              <RadioGroup defaultValue="option-one" className="mt-2">
                                <div className="flex items-center space-x-2 space-x-reverse">
                                    <RadioGroupItem value="option-one" id="r1" />
                                    <Label htmlFor="r1">گزینه اول</Label>
                                </div>
                                <div className="flex items-center space-x-2 space-x-reverse">
                                    <RadioGroupItem value="option-two" id="r2" />
                                    <Label htmlFor="r2">گزینه دوم</Label>
                                </div>
                            </RadioGroup>
                        </div>
                         <div>
                            <div className="flex items-center space-x-2 space-x-reverse">
                                <Checkbox id="terms-ds" />
                                <Label htmlFor="terms-ds">مرا به خاطر بسپار</Label>
                            </div>
                        </div>
                    </div>
                     <CodeBlock code={`<Input placeholder="Text" className="bg-glass"/>
<RadioGroup>...</RadioGroup>
<Checkbox />`} />
                </AccordionContent>
            </AccordionItem>
        </Accordion>

        {/* Toggle & Modals */}
         <Accordion type="single" collapsible>
            <AccordionItem value="toggles-modals">
                <AccordionTrigger>Toggles & Modals</AccordionTrigger>
                <AccordionContent>
                    <div className='space-y-6'>
                        <div className="flex items-center justify-between rounded-lg border p-4 shadow-glass bg-glass/80 backdrop-blur-2xl">
                            <Label htmlFor="airplane-mode">حالت هواپیما</Label>
                            <Switch id="airplane-mode" />
                        </div>

                        <div className="flex gap-4">
                            <Dialog>
                                <DialogTrigger asChild>
                                    <Button variant="outline">باز کردن دیالوگ</Button>
                                </DialogTrigger>
                                <DialogContent className="bg-glass/80 backdrop-blur-2xl">
                                    <DialogHeader>
                                    <DialogTitle>آیا مطمئن هستید؟</DialogTitle>
                                    <DialogDescription>
                                        این کار قابل بازگشت نیست.
                                    </DialogDescription>
                                    </DialogHeader>
                                </DialogContent>
                            </Dialog>
                             <AlertDialog>
                                <AlertDialogTrigger asChild>
                                    <Button variant="destructive">نمایش آلرت</Button>
                                </AlertDialogTrigger>
                                <AlertDialogContent className="bg-glass/80 backdrop-blur-2xl">
                                    <AlertDialogHeader>
                                    <AlertDialogTitle>هشدار</AlertDialogTitle>
                                    <AlertDialogDescription>
                                        این یک پیام هشدار برای تایید کاربر است.
                                    </AlertDialogDescription>
                                    </AlertDialogHeader>
                                    <AlertDialogFooter>
                                    <AlertDialogCancel>لغو</AlertDialogCancel>
                                    <AlertDialogAction>ادامه</AlertDialogAction>
                                    </AlertDialogFooter>
                                </AlertDialogContent>
                            </AlertDialog>
                        </div>
                    </div>
                     <CodeBlock code={`<Switch />\n<Dialog>...</Dialog>\n<AlertDialog>...</AlertDialog>`} />
                </AccordionContent>
            </AccordionItem>
        </Accordion>

         {/* Spinner & Accordion */}
         <Accordion type="single" collapsible>
            <AccordionItem value="spinners-accordions">
                <AccordionTrigger>Spinner & Accordion</AccordionTrigger>
                <AccordionContent>
                    <div className="space-y-6">
                        <div>
                            <p className="text-sm text-muted-foreground mb-2">اسپینر</p>
                            <Spinner className="h-8 w-8 text-primary" />
                        </div>
                        <div>
                            <p className="text-sm text-muted-foreground mb-2">آکاردئون</p>
                             <Accordion type="single" collapsible>
                                <AccordionItem value="item-1">
                                    <AccordionTrigger>آیتم اول</AccordionTrigger>
                                    <AccordionContent>
                                    محتوای آیتم اول در اینجا قرار می‌گیرد.
                                    </AccordionContent>
                                </AccordionItem>
                                <AccordionItem value="item-2">
                                    <AccordionTrigger>آیتم دوم</AccordionTrigger>
                                    <AccordionContent>
                                    محتوای آیتم دوم در اینجا قرار می‌گیرد.
                                    </AccordionContent>
                                </AccordionItem>
                            </Accordion>
                        </div>
                    </div>
                    <CodeBlock code={`<Spinner className="h-8 w-8 text-primary" />\n<Accordion>...</Accordion>`} />
                </AccordionContent>
            </AccordionItem>
        </Accordion>
      </div>

       {/* Modes Section */}
      <Card className="bg-glass/80 backdrop-blur-2xl border border-white/10 shadow-glass">
        <CardHeader>
          <CardTitle>حالت‌ها (Light/Dark)</CardTitle>
        </CardHeader>
        <CardContent>
            <div className='flex items-center justify-between'>
                <p>تغییر تم برنامه</p>
                <ThemeToggle />
            </div>
             <p className='text-xs text-muted-foreground mt-4'>
                تمام کامپوننت‌ها به صورت خودکار با تغییر تم، استایل خود را تطبیق می‌دهند.
            </p>
        </CardContent>
      </Card>

    </div>
  );
}
