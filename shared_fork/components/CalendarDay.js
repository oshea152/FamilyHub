import { useEvents } from '../contexts/EventContext';
import { useAuth } from '../contexts/AuthContext';

export default function CalendarDay({ currentDate, onDateClick, onEventClick }) {
    const { getEventsForDate } = useEvents();
    const { users } = useAuth();

    const events = getEventsForDate(currentDate);

    const hours = Array.from({ length: 24 }, (_, i) => i);

    const getUserColor = (userId) => {
        const user = users.find(u => u.id === userId);
        return user ? user.color : '#ccc';
    };

    const getEventsForHour = (hour) => {
        return events.filter(e => {
            if (!e.hasTime) return hour === 0; // All day events show at top? Or separate section.
            const d = new Date(e.start);
            return d.getHours() === hour;
        });
    };

    // Separate all-day/no-time events
    const allDayEvents = events.filter(e => !e.hasTime);

    return (
        <div className="calendar-day">
            <div className="day-header" style={{ padding: '1rem', borderBottom: '1px solid var(--border)', textAlign: 'center' }}>
                <h3 style={{ fontSize: '1.5rem' }}>{currentDate.toDateString()}</h3>
            </div>

            {allDayEvents.length > 0 && (
                <div style={{ padding: '0.5rem', borderBottom: '1px solid var(--border)', background: 'rgba(255,255,255,0.5)' }}>
                    <span style={{ fontSize: '0.8rem', fontWeight: 'bold', color: 'var(--text-muted)' }}>ALL DAY</span>
                    {allDayEvents.map(event => (
                        <div
                            key={event.id}
                            className="event-pill"
                            onClick={(e) => {
                                e.stopPropagation();
                                onEventClick(event);
                            }}
                            style={{
                                margin: '0.25rem 0',
                                padding: '0.5rem',
                                backgroundColor: 'white',
                                borderLeft: `3px solid ${getUserColor(event.userId)}`,
                                borderRadius: '0.25rem',
                                boxShadow: 'var(--shadow-sm)',
                                cursor: 'pointer'
                            }}
                        >
                            {event.title}
                        </div>
                    ))}
                </div>
            )}

            <div className="hourly-grid">
                {hours.map(hour => {
                    const hourEvents = getEventsForHour(hour);
                    return (
                        <div key={hour} className="hour-row" style={{ display: 'flex', borderBottom: '1px solid var(--border)', minHeight: '60px' }}>
                            <div className="time-col" style={{ width: '60px', padding: '0.5rem', textAlign: 'right', color: 'var(--text-muted)', fontSize: '0.8rem', borderRight: '1px solid var(--border)' }}>
                                {hour}:00
                            </div>
                            <div className="content-col" style={{ flex: 1, padding: '0.25rem', position: 'relative' }} onClick={() => onDateClick(currentDate)}>
                                {hourEvents.map(event => (
                                    <div
                                        key={event.id}
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            onEventClick(event);
                                        }}
                                        style={{
                                            padding: '0.25rem 0.5rem',
                                            background: getUserColor(event.userId),
                                            color: 'white',
                                            borderRadius: '0.25rem',
                                            fontSize: '0.9rem',
                                            marginBottom: '0.25rem',
                                            cursor: 'pointer'
                                        }}
                                    >
                                        {event.title} <span style={{ opacity: 0.8, fontSize: '0.8em' }}>{new Date(event.start).getMinutes().toString().padStart(2, '0')}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}
