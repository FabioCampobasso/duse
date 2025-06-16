// Helper functions from original implementation
function isAndroid() {
    return /Android/i.test(navigator.userAgent);
}

function formatDate(date) {
    return date.toISOString().replace(/[-:]/g, '').split('.')[0] + "Z";
}

function createGoogleCalendarUrl(title, description, startTime, endTime) {
    const formattedStart = formatDate(new Date(startTime));
    const formattedEnd = formatDate(new Date(endTime));
    return `https://www.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(title)}&details=${encodeURIComponent(description)}&dates=${formattedStart}/${formattedEnd}&sf=true`;
}

function createAndroidCalendarUrl(title, description, startTime, endTime) {
    return `content://com.android.calendar/events?title=${encodeURIComponent(title)}&description=${encodeURIComponent(description)}&beginTime=${startTime}&endTime=${endTime}&eventTimezone=Europe/Rome`;
}

function createICSContent(title, description, startTime, endTime) {
    const formattedStart = formatDate(new Date(startTime));
    const formattedEnd = formatDate(new Date(endTime));
    return `BEGIN:VCALENDAR
VERSION:2.0
BEGIN:VEVENT
DTSTART:${formattedStart}
DTEND:${formattedEnd}
SUMMARY:${title}
DESCRIPTION:${description}
BEGIN:VALARM
ACTION:DISPLAY
TRIGGER:-PT0M
DESCRIPTION:${title}
END:VALARM
END:VEVENT
END:VCALENDAR`;
}

function tryOpenUrl(url, timeout = 1000) {
    return new Promise((resolve) => {
        const windowRef = window.open(url, '_blank');
        setTimeout(() => {
            if (windowRef) {
                windowRef.close();
            }
            resolve(false);
        }, timeout);
    });
}

function downloadICSFile(title, description, startTime, endTime) {
    const icsContent = createICSContent(title, description, startTime, endTime);
    const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'promemoria.ics';
    link.click();
    URL.revokeObjectURL(url);
}

export async function setReminder(reminderDate, onSuccess) {
    const [day, month, year] = reminderDate.split('/');
    const startTime = new Date(year, month - 1, day, 10, 0);
    const endTime = new Date(startTime.getTime() + (60 * 60 * 1000));

    const movieTitle = import.meta.env.VITE_FILM_TITLE;
    const title = `"${movieTitle}" da oggi è al cinema!`;    
    const calendarDescription = `"${movieTitle}" da oggi è al cinema!`;

    if (isAndroid()) {
        const googleCalendarUrl = createGoogleCalendarUrl(title, calendarDescription, startTime, endTime);
        const googleCalendarOpened = await tryOpenUrl(googleCalendarUrl, 300);

        if (!googleCalendarOpened) {
            const androidCalendarUrl = createAndroidCalendarUrl(title, calendarDescription, startTime, endTime);
            const androidCalendarOpened = await tryOpenUrl(androidCalendarUrl, 300);

            if (!androidCalendarOpened) {
                downloadICSFile(title, calendarDescription, startTime, endTime);
            }
        }
    } else {
        downloadICSFile(title, calendarDescription, startTime, endTime);
    }

    if (onSuccess) {
        onSuccess();
    }
}