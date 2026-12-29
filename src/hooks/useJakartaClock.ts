import { useEffect, useState } from 'react';

const format = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Jakarta', hour: '2-digit', minute: '2-digit', hour12: false });

export function useJakartaClock() {
  const [time, setTime] = useState('--:--');
  useEffect(() => {
    const update = () => setTime(format.format(new Date()));
    update();
    const timer = window.setInterval(update, 30_000);
    return () => window.clearInterval(timer);
  }, []);
  return time;
}
