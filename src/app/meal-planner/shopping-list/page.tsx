'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { cn } from '@/lib/utils';

// Mock data
const shoppingListItems = [
  { id: '1', name: 'سینه مرغ: ۵۰۰ گرم', checked: false },
  { id: '2', name: 'کلم بروکلی: ۱ عدد', checked: true },
  { id: '3', name: 'کینوا: ۱ بسته', checked: false },
  { id: '4', name: 'روغن زیتون: ۱ بطری', checked: false },
];

export default function ShoppingListPage() {
  const [items, setItems] = useState(shoppingListItems);

  const handleToggle = (id: string) => {
    setItems(
      items.map(item =>
        item.id === id ? { ...item, checked: !item.checked } : item
      )
    );
  };

  return (
    <div className="space-y-8">
      <Card className="bg-glass backdrop-blur-lg border border-white/10 shadow-glass">
        <CardHeader>
          <CardTitle>لیست خرید</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {items.map(item => (
            <div
              key={item.id}
              className="flex items-center gap-4 rounded-lg p-3 bg-secondary/30 transition-colors"
            >
              <Checkbox
                id={item.id}
                checked={item.checked}
                onCheckedChange={() => handleToggle(item.id)}
              />
              <Label
                htmlFor={item.id}
                className={cn('flex-1 cursor-pointer', item.checked && 'line-through text-muted-foreground')}
              >
                {item.name}
              </Label>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
