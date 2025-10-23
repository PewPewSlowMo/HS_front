'use client';

import React from 'react';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  SheetFooter,
  SheetClose
} from '@/components/ui/sheet';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import { Loader2 } from 'lucide-react';

import { referrals, patients, departments } from '@/lib/data';
import { format } from 'date-fns';
import { ru } from 'date-fns/locale';

const priorityMap = {
  high: { label: 'Высокий', variant: 'destructive' as const },
  medium: { label: 'Средний', variant: 'secondary' as const },
  low: { label: 'Низкий', variant: 'outline' as const },
};

function ManageAdmissionSheet({ patientName }: { patientName: string }) {
  const { toast } = useToast();
  const [isLoading, setIsLoading] = React.useState(false);
  
  const availableBeds = departments.flatMap(dept => 
    dept.wards.flatMap(ward => 
      ward.beds.filter(bed => bed.status === 'ready').map(bed => ({...bed, department: dept.name, ward: ward.name}))
    )
  );

  const handleAdmission = () => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      toast({
        title: 'Пациент госпитализирован',
        description: `${patientName} был успешно размещен.`,
      });
    }, 1500);
  };

  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button size="sm">Управлять</Button>
      </SheetTrigger>
      <SheetContent>
        <SheetHeader>
          <SheetTitle>Оформление госпитализации</SheetTitle>
          <SheetDescription>
            Пациент: <span className="font-semibold">{patientName}</span>
          </SheetDescription>
        </SheetHeader>
        <div className="grid gap-6 py-8">
          <div className="flex items-center space-x-2">
            <Checkbox id="med-exam" defaultChecked />
            <Label htmlFor="med-exam">Медицинский осмотр проведен</Label>
          </div>
          <div className="flex items-center space-x-2">
            <Checkbox id="consent" />
            <Label htmlFor="consent">
              Информированное согласие подписано
            </Label>
          </div>
          <div className="grid gap-2">
            <Label htmlFor="bed-select">Выбор койки</Label>
            <Select>
              <SelectTrigger id="bed-select">
                <SelectValue placeholder="Выберите доступную койку" />
              </SelectTrigger>
              <SelectContent>
                {availableBeds.map((bed) => (
                  <SelectItem key={bed.id} value={bed.id}>
                    {bed.department} - {bed.ward} - Койка {bed.number}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
        <SheetFooter>
          <SheetClose asChild>
             <Button
                type="submit"
                onClick={handleAdmission}
                disabled={isLoading}
              >
                {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                Завершить госпитализацию
              </Button>
          </SheetClose>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
}

export function AdmissionsTable() {
  const pendingAdmissions = referrals
    .filter((r) => r.status === 'pending-admission')
    .map((referral) => {
      const patient = patients.find((p) => p.id === referral.patientId);
      return {
        ...referral,
        patientName: patient?.name ?? 'Неизвестный',
      };
    })
    .sort((a,b) => a.desiredDate.getTime() - b.desiredDate.getTime());

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Пациент</TableHead>
          <TableHead>Диагноз</TableHead>
          <TableHead>Приоритет</TableHead>
          <TableHead>Дата</TableHead>
          <TableHead className="text-right">Действие</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {pendingAdmissions.map((admission) => (
          <TableRow key={admission.id}>
            <TableCell className="font-medium">{admission.patientName}</TableCell>
            <TableCell>{admission.diagnosis}</TableCell>
            <TableCell>
              <Badge variant={priorityMap[admission.priority].variant}>
                {priorityMap[admission.priority].label}
              </Badge>
            </TableCell>
            <TableCell>
              {format(admission.desiredDate, 'dd.MM.yyyy', { locale: ru })}
            </TableCell>
            <TableCell className="text-right">
              <ManageAdmissionSheet patientName={admission.patientName} />
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
