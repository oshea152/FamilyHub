import { WEEK_DAYS } from '../lib/calendar';
import { useEvents } from '../contexts/EventContext';
import { useAuth } from '../contexts/AuthContext';

export default function CalendarWeek({ currentDate, onDateClick, onEventClick }) {
    const { getEventsForDate } = useEvents();
    const { users } = useAuth();

    // Calculate start of week (Sunday)
    const startOfWeek = new Date(currentDate);
    startOfWeek.setDate(currentDate.getDate() - currentDate.getDay());

    const days = [];
    for (let i = 0; i < 7; i++) {
        const d = new Date(startOfWeek);
        d.setDate(startOfWeek.getDate() + i);
        days.push(d);
    }

    const getUserColor = (userId) => {
        const user = users.find(u => u.id === userId);
        return user ? user.color : '#ccc';
    };

    return (
        <div className="calendar-week">
            <div className="week-grid">
                {days.map((date, idx) => {
                    const dateEvents = getEventsForDate(date);
                    const isToday = new Date().toDateString() === date.toDateString();

                    return (
                        <div key={idx} className="day-column" style={{ display: 'flex', flexDirection: 'column' }}>
                            <div
                                className={`header ${isToday ? 'today' : ''}`}
                                onClick={() => onDateClick(date)}
                                style={{
                                    textAlign: 'center',
                                    padding: '0.5rem',
                                    borderBottom: '1px solid var(--border)',
                                    background: isToday ? 'var(--primary)' : 'rgba(255,255,255,0.5)',
                                    color: isToday ? 'white' : 'inherit',
                                    borderRadius: '0.5rem 0.5rem 0 0',
                                    cursor: 'pointer'
                                }}
                            >
                                <div style={{ fontSize: '0.8rem', opacity: 0.8 }}>{WEEK_DAYS[date.getDay()]}</div>
                                <div style={{ fontSize: '1.2rem', fontWeight: 'bold' }}>{date.getDate()}</div>
                            </div>

                            <div className="events-container" style={{ flex: 1, padding: '0.5rem', background: 'rgba(255,255,255,0.3)', minHeight: '200px' }}>
                                {dateEvents.map(event => (
                                    <div
                                        key={event.id}
                                        className="event-card"
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            onEventClick(event);
                                        }}
                                        style={{
                                            padding: '0.5rem',
                                            marginBottom: '0.5rem',
                                            backgroundColor: 'white',
                                            borderLeft: `4px solid ${getUserColor(event.userId)}`,
                                            borderRadius: '0.25rem',
                                            boxShadow: 'var(--shadow-sm)',
                                            fontSize: '0.85rem',
                                            cursor: 'pointer'
                                        }}
                                    >
                                        <div style={{ fontWeight: '600' }}>{event.title}</div>
                                        {event.description && <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{event.description}</div>}
                                    </div>
                                ))}
                                <button
                                    onClick={() => onDateClick(date)}
                                    className="add-btn-hidden"
                                    style={{ width: '100%', padding: '0.25rem', border: '1px dashed var(--border)', background: 'transparent', color: 'var(--text-muted)', fontSize: '0.8rem', borderRadius: '0.25rem', marginTop: '0.5rem', cursor: 'pointer' }}
                                >
                                    +
                                </button>
                            </div>
                        </div>
                    );
                })}
            </div>
            <style jsx>{`
        .calendar-week {
          overflow-x: auto;
        }
        .week-grid {
          display: grid;
          grid-template-columns: repeat(7, minmax(120px, 1fr));
          gap: 0.5rem;
        }
        @media (max-width: 768px) {
          .week-grid {
             grid-template-columns: 1fr;
          }
           .day-column {
             margin-bottom: 1rem;
           }
        }
      `}</style>
        </div>
    );
}
