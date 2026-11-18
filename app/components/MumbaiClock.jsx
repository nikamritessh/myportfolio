'use client';

import { useEffect, useState } from 'react';

export default function MumbaiClock() {
    const [timeStr, setTimeStr] = useState('');

    useEffect(() => {
        const update = () => {
            const now = new Date();
            const options = {
                timeZone: 'Asia/Kolkata',
                hour: '2-digit',
                minute: '2-digit',
                second: '2-digit',
                hour12: false,
            };
            const time = new Intl.DateTimeFormat('en-GB', options).format(now);
            setTimeStr(time);
        };

        update();
        const interval = setInterval(update, 1000);
        return () => clearInterval(interval);
    }, []);

    return (
        <span className="mumbai-clock" title="Current time in Mumbai, India">
            <span className="mumbai-clock__dot" />
            <span>Mumbai, India · {timeStr || '19:37'} IST</span>
        </span>
    );
}
