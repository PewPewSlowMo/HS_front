'use client';

import React from 'react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Badge } from '@/components/ui/badge';
import {
  Building,
  Bed as BedIcon,
  Wrench,
  User,
  Plus,
  MoreVertical,
  DoorOpen,
  Trash2,
  Edit,
  Hotel,
} from 'lucide-react';

import { departments as initialDepartments, patients } from '@/lib/data';
import type { Department, Ward, Bed } from '@/lib/types';
import { cn } from '@/lib/utils';


const statusMap: Record<
  Bed['status'],
  { label: string; className: string; icon: React.ElementType }
> = {
  ready: { label: 'Готова', className: 'bg-green-100 text-green-800 border-green-300 dark:bg-green-900/50 dark:text-green-300 dark:border-green-700', icon: BedIcon },
  occupied: { label: 'Занята', className: 'bg-blue-100 text-blue-800 border-blue-300 dark:bg-blue-900/50 dark:text-blue-300 dark:border-blue-700', icon: User },
  repair: { label: 'Ремонт', className: 'bg-red-100 text-red-800 border-red-300 dark:bg-red-900/50 dark:text-red-300 dark:border-red-700', icon: Wrench },
};

const genderMap = {
    male: { label: 'Мужская', className: 'bg-sky-100 text-sky-800 dark:bg-sky-900/50 dark:text-sky-300' },
    female: { label: 'Женская', className: 'bg-pink-100 text-pink-800 dark:bg-pink-900/50 dark:text-pink-300' },
    mixed: { label: 'Смешанная', className: 'bg-purple-100 text-purple-800 dark:bg-purple-900/50 dark:text-purple-300' }
}

function BedCard({ bed }: { bed: Bed }) {
  const patient = bed.patientId ? patients.find((p) => p.id === bed.patientId) : null;
  const StatusIcon = statusMap[bed.status].icon;

  return (
    <div className="rounded-lg border bg-card text-card-foreground p-3 space-y-2 flex flex-col justify-between">
        <div className="flex justify-between items-start">
            <div className='space-y-1'>
                <p className="font-semibold flex items-center gap-2 text-sm">
                    <StatusIcon className="h-4 w-4" />
                    Койка {bed.number}
                </p>
                <p className="text-xs text-muted-foreground">
                    {patient ? `Пациент: ${patient.name}` : 'Свободна'}
                </p>
            </div>
             <DropdownMenu>
                <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon" className="h-6 w-6 flex-shrink-0">
                        <MoreVertical className="h-4 w-4" />
                    </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                    <DropdownMenuItem>
                        <Edit className='mr-2'/> Изменить статус
                    </DropdownMenuItem>
                    <DropdownMenuItem className='text-red-600 dark:text-red-500'>
                        <Trash2 className='mr-2'/> Удалить
                    </DropdownMenuItem>
                </DropdownMenuContent>
            </DropdownMenu>
        </div>
        <Badge className={cn('self-start', statusMap[bed.status].className)} variant="outline">
            {statusMap[bed.status].label}
        </Badge>
    </div>
  );
}


function WardCard({ ward }: { ward: Ward }) {
  return (
    <div className="rounded-xl border bg-card/50">
      <div className="p-4 border-b flex justify-between items-center">
        <div>
            <h4 className="font-semibold flex items-center gap-2">
                <DoorOpen className="h-5 w-5" />
                {ward.name}
            </h4>
            <Badge variant="secondary" className={cn("mt-2", genderMap[ward.gender].className)}>{genderMap[ward.gender].label}</Badge>
        </div>
        <div className="flex items-center gap-1">
             <Button variant="outline" size="sm">
                <Plus className="mr-1 h-4 w-4" /> Добавить койку
            </Button>
            <DropdownMenu>
                <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon" className="h-8 w-8">
                        <MoreVertical className="h-4 w-4" />
                    </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                    <DropdownMenuItem>
                         <Edit className='mr-2'/> Редактировать
                    </DropdownMenuItem>
                    <DropdownMenuItem className='text-red-600 dark:text-red-500'>
                        <Trash2 className='mr-2'/> Удалить
                    </DropdownMenuItem>
                </DropdownMenuContent>
            </DropdownMenu>
        </div>
      </div>
      <div className="p-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {ward.beds.sort((a,b) => parseInt(a.number) - parseInt(b.number)).map((bed) => (
          <BedCard key={bed.id} bed={bed} />
        ))}
      </div>
    </div>
  );
}

export function BedManagement() {
  const [departments, setDepartments] = React.useState<Department[]>(initialDepartments);

  return (
    <div className="space-y-4">
      <div className="flex justify-end">
        <Button>
          <Plus className="mr-2" /> Добавить отделение
        </Button>
      </div>
      <Accordion type="multiple" defaultValue={departments.map(d => d.id)} className="w-full space-y-4">
        {departments.map((department) => (
          <AccordionItem key={department.id} value={department.id} className="border-none rounded-2xl bg-card/40 overflow-hidden">
            <AccordionTrigger className="p-4 hover:no-underline bg-card/60">
              <div className="flex justify-between items-center w-full">
                <h3 className="text-lg font-semibold flex items-center gap-3">
                  <Building className="h-6 w-6 text-primary" />
                  {department.name}
                </h3>
                 <div className="flex items-center gap-2 pr-4">
                    <Button variant="outline" size="sm" onClick={(e) => e.stopPropagation()}>
                        <Hotel className="mr-1 h-4 w-4" /> Добавить палату
                    </Button>
                     <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="icon" className="h-8 w-8" onClick={(e) => e.stopPropagation()}>
                                <MoreVertical className="h-4 w-4" />
                            </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                            <DropdownMenuItem>
                               <Edit className='mr-2'/> Редактировать
                            </DropdownMenuItem>
                            <DropdownMenuItem className='text-red-600 dark:text-red-500'>
                                <Trash2 className='mr-2'/> Удалить
                            </DropdownMenuItem>
                        </DropdownMenuContent>
                    </DropdownMenu>
                </div>
              </div>
            </AccordionTrigger>
            <AccordionContent className="p-4 space-y-4">
              {department.wards.map((ward) => (
                <WardCard key={ward.id} ward={ward} />
              ))}
               {department.wards.length === 0 && (
                <div className='text-center py-8 text-muted-foreground'>В этом отделении пока нет палат.</div>
              )}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  );
}
