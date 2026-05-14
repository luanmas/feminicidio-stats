import { useState, useEffect, useCallback } from 'react';

interface ElapsedTime {
  months: number;
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

interface LiveStats {
  elapsedTime: ElapsedTime;
  tweets: number;
  googleSearches: number;
  emails: number;
  feminicidios: number;
}

// Configurações das taxas (fictícias, baseadas em médias do internetlivestats.com)
const RATES = {
  tweetsPerSecond: 6000,      // ~6.000 tweets por segundo
  searchesPerSecond: 40000,   // ~40.000 buscas Google por segundo
  emailsPerSecond: 3000000,   // ~3 milhões de emails por segundo
};

// Base de feminicídios: 1 a cada 6 horas desde 01/01/2026
// 24 horas / 6 horas = 4 feminicídios por dia
const HORAS_ENTRE_FEMINICIDIOS = 6;
const SEGUNDOS_ENTRE_FEMINICIDIOS = HORAS_ENTRE_FEMINICIDIOS * 3600; // 21600 segundos

export function useLiveStats(): LiveStats {
  const [currentTime, setCurrentTime] = useState<Date>(() => {
    // Inicializa com hora atual no fuso do Brasil (UTC-3)
    const now = new Date();
    // Ajusta para UTC-3 (Brasil sem horário de verão)
    return new Date(now.getTime());
  });

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const calculateStats = useCallback((): LiveStats => {
    // Data de início: 01/01/2026 às 00:00:00 (UTC-3, horário de Brasília)
    const START_OF_2026 = new Date('2026-01-01T00:00:00-03:00');
    
    // Diferença em milissegundos
    const diffMs = currentTime.getTime() - START_OF_2026.getTime();
    
    // Converter para segundos totais desde o início de 2026
    const totalSeconds = Math.max(0, Math.floor(diffMs / 1000));
    
    // Calcular componentes de tempo
    const secondsInMinute = 60;
    const secondsInHour = 3600;
    const secondsInDay = 86400;
    const secondsInMonth = 2592000; // Aproximadamente 30 dias
    
    const months = Math.floor(totalSeconds / secondsInMonth);
    const remainingAfterMonths = totalSeconds % secondsInMonth;
    
    const days = Math.floor(remainingAfterMonths / secondsInDay);
    const remainingAfterDays = remainingAfterMonths % secondsInDay;
    
    const hours = Math.floor(remainingAfterDays / secondsInHour);
    const remainingAfterHours = remainingAfterDays % secondsInHour;
    
    const minutes = Math.floor(remainingAfterHours / secondsInMinute);
    const seconds = remainingAfterHours % secondsInMinute;

    // Calcular estatísticas baseadas no tempo decorrido
    const tweets = totalSeconds * RATES.tweetsPerSecond;
    const googleSearches = totalSeconds * RATES.searchesPerSecond;
    const emails = totalSeconds * RATES.emailsPerSecond;
    
    // Feminicídios: base de 1 + 1 a cada 6 horas (21600 segundos)
    // Se totalSeconds = 0, então ainda é 01/01/2026 00:00:00, conta como 1
    const feminicidios = 1 + Math.floor(totalSeconds / SEGUNDOS_ENTRE_FEMINICIDIOS);

    return {
      elapsedTime: {
        months,
        days,
        hours,
        minutes,
        seconds,
      },
      tweets,
      googleSearches,
      emails,
      feminicidios,
    };
  }, [currentTime]);

  return calculateStats();
}

// Função utilitária para formatar números grandes com pontos (estilo brasileiro)
export function formatNumber(num: number): string {
  return num.toLocaleString('pt-BR');
}

// Função para formatar o tempo de forma legível
export function formatElapsedTime(elapsed: ElapsedTime): string {
  const parts: string[] = [];
  
  if (elapsed.months > 0) {
    parts.push(`${elapsed.months} ${elapsed.months === 1 ? 'mês' : 'meses'}`);
  }
  if (elapsed.days > 0 || elapsed.months > 0) {
    parts.push(`${elapsed.days} ${elapsed.days === 1 ? 'dia' : 'dias'}`);
  }
  parts.push(`${elapsed.hours.toString().padStart(2, '0')} ${elapsed.hours === 1 ? 'hora' : 'horas'}`);
  parts.push(`${elapsed.minutes.toString().padStart(2, '0')} ${elapsed.minutes === 1 ? 'minuto' : 'minutos'}`);
  parts.push(`${elapsed.seconds.toString().padStart(2, '0')} ${elapsed.seconds === 1 ? 'segundo' : 'segundos'}`);
  
  return parts.join(', ').replace(/, ([^,]*)$/, ' e $1');
}
