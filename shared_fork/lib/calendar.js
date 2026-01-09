export function getDaysInMonth(year, month) {
    return new Date(year, month + 1, 0).getDate();
}

export function getFirstDayOfMonth(year, month) {
    return new Date(year, month, 1).getDay();
}

export function generateCalendarGrid(year, month) {
    const daysInMonth = getDaysInMonth(year, month);
    const firstDay = getFirstDayOfMonth(year, month);
    const days = [];

    // Previous month padding
    for (let i = 0; i < firstDay; i++) {
        days.push({ day: null, date: null, type: 'padding' });
    }

    // Current month
    for (let i = 1; i <= daysInMonth; i++) {
        const date = new Date(year, month, i);
        days.push({ day: i, date: date, type: 'current' });
    }

    // Next month padding to fill grid (optional, usually 35 or 42 cells)
    const remaining = 7 - (days.length % 7);
    if (remaining < 7) {
        for (let i = 0; i < remaining; i++) {
            days.push({ day: null, date: null, type: 'padding' });
        }
    }

    return days;
}

export const MONTH_NAMES = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
];

export const WEEK_DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
