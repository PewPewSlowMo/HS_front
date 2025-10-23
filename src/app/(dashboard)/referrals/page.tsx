import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ReferralForm } from './_components/referral-form';
import { ReferralList } from './_components/referral-list';

export default function ReferralsPage() {
  return (
    <Tabs defaultValue="create">
      <TabsList className="grid w-full grid-cols-2 md:w-[400px]">
        <TabsTrigger value="create">Создать направление</TabsTrigger>
        <TabsTrigger value="list">Список направлений</TabsTrigger>
      </TabsList>
      <TabsContent value="create">
        <Card>
          <CardHeader>
            <CardTitle>Новое направление</CardTitle>
            <CardDescription>
              Заполните данные для создания направления на госпитализацию.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ReferralForm />
          </CardContent>
        </Card>
      </TabsContent>
      <TabsContent value="list">
        <Card>
          <CardHeader>
            <CardTitle>Список направлений</CardTitle>
            <CardDescription>
              Просмотр и управление существующими направлениями.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ReferralList />
          </CardContent>
        </Card>
      </TabsContent>
    </Tabs>
  );
}
