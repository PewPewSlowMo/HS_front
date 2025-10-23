'use client';

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { referrals, patients } from '@/lib/data';
import type { Referral } from '@/lib/types';
import { format } from 'date-fns';
import { ru } from 'date-fns/locale';

const priorityMap = {
  high: { label: 'Высокий', variant: 'destructive' as const },
  medium: { label: 'Средний', variant: 'secondary' as const },
  low: { label: 'Низкий', variant: 'outline' as const },
};

const statusMap = {
  'pending-admission': { label: 'Ожидает', className: 'bg-yellow-500/80 text-black' },
  admitted: { label: 'Госпитализирован', className: 'bg-green-500/80 text-white' },
  waitlisted: { label: 'В листе ожидания', className: 'bg-blue-500/80 text-white' },
  discharged: { label: 'Выписан', className: 'bg-gray-500 text-white' },
};


export function ReferralList() {
    const combinedData = referrals.map(referral => {
        const patient = patients.find(p => p.id === referral.patientId);
        return {
            ...referral,
            patientName: patient?.name ?? 'Неизвестный'
        }
    })

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Пациент</TableHead>
          <TableHead>Диагноз</TableHead>
          <TableHead>Приоритет</TableHead>
          <TableHead>Желаемая дата</TableHead>
          <TableHead>Статус</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {combinedData.map((referral) => (
          <TableRow key={referral.id}>
            <TableCell className="font-medium">{referral.patientName}</TableCell>
            <TableCell>{referral.diagnosis}</TableCell>
            <TableCell>
              <Badge variant={priorityMap[referral.priority].variant}>
                {priorityMap[referral.priority].label}
              </Badge>
            </TableCell>
            <TableCell>{format(referral.desiredDate, 'dd.MM.yyyy', {locale: ru})}</TableCell>
            <TableCell>
              <Badge className={statusMap[referral.status].className}>
                {statusMap[referral.status].label}
              </Badge>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
