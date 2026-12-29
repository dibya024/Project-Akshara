import { useState, useEffect } from 'react';
import { saveDailyUsageSecs } from '../api/AppUsage';

export function sessionClock(userId) {
    const [seconds, setSeconds] = useState(0);

    useEffect(() => {
        setSeconds(0);
        if (!userId) return;

        let totalMS = 0, pendingMS= 0;
        let startedAt = document.visibilityState === "visible" ? Date.now() : null;

        const sendPending= (flush =false) => {
            const pendingSecs= Math.floor(pendingMS / 1000);

            if(pendingSecs < 30 && !flush) return;

            const secondstoSend= Math.min(pendingSecs, 60);
            if (secondstoSend === 0) return;

            pendingMS -= secondstoSend * 1000;

            const timezone= Intl.DateTimeFormat().resolvedOptions().timeZone;

            saveDailyUsageSecs({seconds: secondstoSend,timezone}).catch(
                (error) => {
                    console.error("Failed to save app usage: ", error.message);
                }
            );
        };

        const update = () => {
            if (startedAt == null) return;

            const now = Date.now();
            totalMS += now - startedAt;
            pendingMS += now - startedAt;
            startedAt = now;

            setSeconds(Math.floor(totalMS / 1000));
            sendPending();
        };

        const handleVisibilityChange = () => {
            if (document.visibilityState === "hidden") {
                update();
                sendPending(true);
                startedAt = null;
            }
            else if (startedAt === null) {
                startedAt = Date.now();
            }
        };

        const intervalId = window.setInterval(update, 1000);
        document.addEventListener("visibilitychange", handleVisibilityChange);

        return () => {
            window.clearInterval(intervalId);
            document.removeEventListener("visibilitychange", handleVisibilityChange);
        };
    }, [userId]);

    return seconds;
}
