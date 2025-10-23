import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Bed,
  TrendingUp,
  UserCheck,
  UserMinus,
} from 'lucide-react';
import { AdmissionsByDeptChart } from './_components/admissions-by-dept-chart';
import { AdmissionsOverTimeChart } from './_components/admissions-over-time-chart';
import { analyticsData } from '@/lib/data';

export default function AnalyticsDashboardPage() {
  const { kpis } = analyticsData;

  return (
    <div className="flex flex-col gap-8">
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Загруженность коек</CardTitle>
            <Bed className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{kpis.bedOccupancy}%</div>
            <p className="text-xs text-muted-foreground">
              на основе всех доступных коек
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Средняя длительность пребывания
            </CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{kpis.avgStay} дней</div>
            <p className="text-xs text-muted-foreground">
              за последние 30 дней
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Поступления сегодня
            </CardTitle>
            <UserCheck className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">+{kpis.admissionsToday}</div>
            <p className="text-xs text-muted-foreground">
              всего пациентов принято
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Выписки сегодня</CardTitle>
            <UserMinus className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">-{kpis.dischargesToday}</div>
            <p className="text-xs text-muted-foreground">
              всего пациентов выписано
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-8 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Динамика поступлений</CardTitle>
            <CardDescription>За последние 30 дней</CardDescription>
          </CardHeader>
          <CardContent>
            <AdmissionsOverTimeChart />
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Поступления по отделениям</CardTitle>
            <CardDescription>
              Распределение пациентов по отделениям
            </CardDescription>
          </CardHeader>
          <CardContent>
            <AdmissionsByDeptChart />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
