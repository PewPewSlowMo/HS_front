'use client';

import React, { useState, useEffect } from 'react';
import { referrals, patients } from '@/lib/data';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { Volume2 } from 'lucide-react';

type Language = 'RU' | 'KZ';

const translations = {
  RU: {
    title: 'Табло вызова пациентов',
    headerNum: '#',
    headerPatient: 'Пациент',
    headerRoom: 'Кабинет',
    headerTime: 'Время',
  },
  KZ: {
    title: 'Пациенттерді шақыру тақтасы',
    headerNum: '№',
    headerPatient: 'Пациент',
    headerRoom: 'Кабинет',
    headerTime: 'Уақыт',
  },
};

const initialQueue = referrals
  .filter(r => r.status === 'pending-admission' || r.status === 'admitted')
  .map((referral, index) => {
    const patient = patients.find(p => p.id === referral.patientId);
    return {
      ...referral,
      patientName: patient?.maskedName ?? 'Аноним',
      queueNumber: index + 1,
    };
  })
  .sort((a, b) => new Date(a.desiredDate).getTime() - new Date(b.desiredDate).getTime());

export default function QueueDisplayPage() {
  const [time, setTime] = useState<Date | null>(null);
  const [language, setLanguage] = useState<Language>('RU');
  const [queue, setQueue] = useState(initialQueue.slice(0, 10));
  const [calledPatient, setCalledPatient] = useState<string | null>(null);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);


  useEffect(() => {
    if (queue.length > 0) {
      const queueInterval = setInterval(() => {
        setCalledPatient(queue[0].id);
        setTimeout(() => {
           setQueue(prevQueue => {
              const [, ...rest] = prevQueue;
              return rest;
           });
           setCalledPatient(null);
        }, 4000);
      }, 15000);
      return () => clearInterval(queueInterval);
    }
  }, [queue]);

  const t = translations[language];

  return (
    <div className="bg-gray-900 text-white min-h-screen flex flex-col p-4 sm:p-6 lg:p-8 font-headline">
      <header className="flex justify-between items-center pb-4 border-b border-gray-700">
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-primary-foreground">{t.title}</h1>
        <div className="flex items-center gap-4">
          <div className="text-xl sm:text-2xl md:text-3xl font-semibold tracking-wider">
            {isClient && time ? time.toLocaleTimeString('ru-RU') : '00:00:00'}
          </div>
          <div className="flex gap-1">
            <Button
              size="sm"
              variant={language === 'RU' ? 'secondary' : 'ghost'}
              onClick={() => setLanguage('RU')}
              className="text-xs"
            >
              RU
            </Button>
            <Button
              size="sm"
              variant={language === 'KZ' ? 'secondary' : 'ghost'}
              onClick={() => setLanguage('KZ')}
               className="text-xs"
            >
              KZ
            </Button>
          </div>
        </div>
      </header>

      <div className="flex-grow mt-6">
        <div className="grid grid-cols-[1fr_4fr_2fr_2fr] gap-4 text-lg sm:text-xl text-gray-400 font-medium px-4 py-2">
          <div>{t.headerNum}</div>
          <div>{t.headerPatient}</div>
          <div>{t.headerRoom}</div>
          <div className="text-right">{t.headerTime}</div>
        </div>
        <div className="space-y-3 mt-2">
          {queue.map((item, index) => (
            <div
              key={item.id}
              className={cn(
                "grid grid-cols-[1fr_4fr_2fr_2fr] gap-4 items-center text-2xl sm:text-3xl md:text-4xl font-bold p-4 rounded-lg transition-all duration-500",
                index === 0 ? 'bg-primary/20 text-white' : 'bg-gray-800 text-gray-200',
                calledPatient === item.id && 'animate-pulse bg-accent text-accent-foreground'
              )}
            >
              <div>{item.queueNumber}</div>
              <div>{item.patientName}</div>
              <div className="flex items-center gap-2">
                {item.consultingRoom}
                {calledPatient === item.id && <Volume2 className="h-8 w-8 text-accent-foreground" />}
                </div>
              <div className="text-right">{item.admissionTime}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
