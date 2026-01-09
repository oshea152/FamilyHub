import { useState } from 'react';
import { generateCalendarGrid, MONTH_NAMES, WEEK_DAYS } from '../lib/calendar';
import { useEvents } from '../contexts/EventContext';
import { useAuth } from '../contexts/AuthContext';

export default function CalendarMonth({ currentDate, onDateClick, onEventClick }) {
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();
    const days = generateCalendarGrid(year, month);
    const { getEventsForDate } = useEvents();
    const { users } = useAuth();

    const getUserColor = (userId) => {
        const user = users.find(u => u.id === userId);
        return user ? user.color : '#ccc';
    };

    return (
        <div className="calendar-month">
            <div className="week-days-header" style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', marginBottom: '0.5rem' }}>
                {WEEK_DAYS.map(day => (
                    <div key={day} className="calendar-header-cell">{day}</div>
                ))}
            </div>

            <div className="calendar-grid">
                {days.map((cell, idx) => {
                    if (!cell.date) {
                        return <div key={idx} className="calendar-cell padding-cell" style={{ background: 'rgba(0,0,0,0.02)' }} />;
                    }

                    const dayEvents = getEventsForDate(cell.date);
                    const isToday = new Date().toDateString() === cell.date.toDateString();

                    return (
                        <div
                            key={idx}
                            className={`calendar-cell ${cell.type}`}
                            onClick={() => onDateClick(cell.date)}
                            style={{ cursor: 'pointer', background: isToday ? 'rgba(255,255,255,0.9)' : undefined }}
                        >
                            <div style={{
                                display: 'flex',
                                justifyContent: 'space-between',
                                marginBottom: '0.25rem',
                                fontWeight: isToday ? 'bold' : 'normal',
                                color: isToday ? 'var(--primary)' : 'inherit'
                            }}>
                                <span>{cell.day}</span>
                            </div>

                            <div className="events-list">
                                {dayEvents.map(event => (
                                    <div
                                        key={event.id}
                                        className="event-pill"
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            onEventClick(event);
                                        }}
                                        style={{
                                            fontSize: '0.75rem',
                                            padding: '0.1rem 0.4rem',
                                            borderRadius: '1rem',
                                            marginBottom: '0.1rem',
                                            backgroundColor: getUserColor(event.userId) + '20', // transparent bg
                                            color: getUserColor(event.userId),
                                            borderLeft: `2px solid ${getUserColor(event.userId)}`,
                                            whiteSpace: 'nowrap',
                                            overflow: 'hidden',
                                            textOverflow: 'ellipsis',
                                            cursor: 'pointer'
                                        }}
                                        title={event.title}
                                    >
                                        {event.title}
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
