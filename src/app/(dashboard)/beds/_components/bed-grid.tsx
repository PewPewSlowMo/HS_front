'use client';

import React from 'react';
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Button } from '@/components/ui/button';
import { beds, patients } from '@/lib/data';
import type { Bed } from '@/lib/types';
import { Bed as BedIcon, MoreVertical, User, Wrench } from 'lucide-react';

const statusMap: Record<
  Bed['status'],
  { label: string; className: string; icon: React.ElementType }
> = {
  ready: { label: 'Готова', className: 'bg-green-100 text-green-800 border-green-300 dark:bg-green-900/50 dark:text-green-300 dark:border-green-700', icon: BedIcon },
  occupied: { label: 'Занята', className: 'bg-blue-100 text-blue-800 border-blue-300 dark:bg-blue-900/50 dark:text-blue-300 dark:border-blue-700', icon: User },
  reserved: { label: 'Резерв', className: 'bg-yellow-100 text-yellow-800 border-yellow-300 dark:bg-yellow-900/50 dark:text-yellow-300 dark:border-yellow-700', icon: BedIcon },
  repair: { label: 'Ремонт', className: 'bg-red-100 text-red-800 border-red-300 dark:bg-red-900/50 dark:text-red-300 dark:border-red-700', icon: Wrench },
};

function BedCard({ bed }: { bed: Bed }) {
  const patient = bed.patientId ? patients.find((p) => p.id === bed.patientId) : null;
  const StatusIcon = statusMap[bed.status].icon;
  
  return (
    <Card className="flex flex-col">
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle className="text-base font-medium flex items-center gap-2">
            <StatusIcon className="h-4 w-4 text-muted-foreground" />
            {bed.id}
        </CardTitle>
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="h-6 w-6">
                    <MoreVertical className="h-4 w-4" />
                </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
                <DropdownMenuItem>Изменить статус</DropdownMenuItem>
                <DropdownMenuItem>Запланировать выписку</DropdownMenuItem>
                <DropdownMenuItem>Перевод</DropdownMenuItem>
            </DropdownMenuContent>
        </DropdownMenu>
      </CardHeader>
      <CardContent className="flex-1">
        <p className="text-sm font-semibold">{bed.department}</p>
        <p className="text-xs text-muted-foreground">
          {patient ? patient.name : 'Свободна'}
        </p>
      </CardContent>
      <CardFooter>
        <Badge className={statusMap[bed.status].className} variant="outline">
          {statusMap[bed.status].label}
        </Badge>
      </CardFooter>
    </Card>
  );
}


export function BedGrid({ floor }: { floor: number }) {
  const bedsOnFloor = beds.filter((bed) => bed.floor === floor);
  const departments = [...new Set(bedsOnFloor.map(bed => bed.department))];

  return (
    <div className="space-y-6 pt-4">
        {departments.map(dept => (
            <div key={dept}>
                <h3 className="text-lg font-semibold mb-3">{dept}</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4">
                    {bedsOnFloor.filter(bed => bed.department === dept).map((bed) => (
                        <BedCard key={bed.id} bed={bed} />
                    ))}
                </div>
            </div>
        ))}
    </div>
  );
}
