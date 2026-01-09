import { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import UserSelector from '../components/UserSelector';
import CalendarMonth from '../components/CalendarMonth';
import CalendarWeek from '../components/CalendarWeek';
import CalendarDay from '../components/CalendarDay';
import EventModal from '../components/EventModal';
import { MONTH_NAMES } from '../lib/calendar';

export default function Home() {
    const { user, loading, logout } = useAuth();
    const [currentDate, setCurrentDate] = useState(new Date());
    const [view, setView] = useState('month'); // 'month', 'week', 'day'
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedDate, setSelectedDate] = useState(new Date());
    const [selectedEvent, setSelectedEvent] = useState(null);

    const next = () => {
        const newDate = new Date(currentDate);
        if (view === 'month') {
            newDate.setMonth(newDate.getMonth() + 1);
        } else if (view === 'week') {
            newDate.setDate(newDate.getDate() + 7);
        } else {
            newDate.setDate(newDate.getDate() + 1);
        }
        setCurrentDate(newDate);
    };

    const prev = () => {
        const newDate = new Date(currentDate);
        if (view === 'month') {
            newDate.setMonth(newDate.getMonth() - 1);
        } else if (view === 'week') {
            newDate.setDate(newDate.getDate() - 7);
        } else {
            newDate.setDate(newDate.getDate() - 1);
        }
        setCurrentDate(newDate);
    };

    const handleDateClick = (date) => {
        setSelectedDate(date);
        setSelectedEvent(null);
        setIsModalOpen(true);
    };

    const handleEventClick = (event) => {
        setSelectedEvent(event);
        setSelectedDate(new Date(event.start));
        setIsModalOpen(true);
    };

    if (loading) return (
        <div className="container" style={{ paddingTop: '4rem', textAlign: 'center' }}>
            <div className="glass" style={{ padding: '2rem', display: 'inline-block' }}>Loading...</div>
        </div>
    );

    const getHeaderTitle = () => {
        if (view === 'month') {
            return `${MONTH_NAMES[currentDate.getMonth()]} ${currentDate.getFullYear()}`;
        } else if (view === 'week') {
            // Simple week range
            const start = new Date(currentDate);
            start.setDate(currentDate.getDate() - currentDate.getDay());
            const end = new Date(start);
            end.setDate(start.getDate() + 6);
            return `${MONTH_NAMES[start.getMonth()]} ${start.getDate()} - ${MONTH_NAMES[end.getMonth()]} ${end.getDate()}`;
        } else {
            return `${currentDate.toDateString()}`;
        }
    };

    return (
        <div className="container" style={{ paddingTop: '2rem', paddingBottom: '4rem' }}>
            <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                <h1 style={{ fontSize: '2rem', fontWeight: '800', background: 'linear-gradient(to right, var(--primary), var(--secondary))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                    Family Hub
                </h1>
                {user && (
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                        <div className="glass" style={{ padding: '0.5rem 1rem', borderRadius: '2rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <span>{user.avatar}</span>
                            <span style={{ color: user.color, fontWeight: 'bold' }}>{user.name}</span>
                        </div>
                        <button onClick={logout} className="btn btn-ghost" style={{ fontSize: '0.8rem' }}>Log Out</button>
                    </div>
                )}
            </header>

            {!user ? (
                <UserSelector />
            ) : (
                <>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', flexWrap: 'wrap', gap: '1rem' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                            <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold', minWidth: '200px' }}>
                                {getHeaderTitle()}
                            </h2>
                            <div className="glass" style={{ display: 'flex', borderRadius: '0.5rem', padding: '0.25rem' }}>
                                <button onClick={prev} className="btn btn-ghost" style={{ padding: '0.25rem 0.75rem' }}>←</button>
                                <button onClick={() => setCurrentDate(new Date())} className="btn btn-ghost" style={{ padding: '0.25rem 0.75rem', fontSize: '0.8rem' }}>Today</button>
                                <button onClick={next} className="btn btn-ghost" style={{ padding: '0.25rem 0.75rem' }}>→</button>
                            </div>
                        </div>

                        <div style={{ display: 'flex', gap: '1rem' }}>
                            <div className="glass" style={{ display: 'flex', borderRadius: '0.5rem', padding: '0.25rem' }}>
                                <button onClick={() => setView('month')} className={`btn ${view === 'month' ? 'btn-primary' : 'btn-ghost'}`}>Month</button>
                                <button onClick={() => setView('week')} className={`btn ${view === 'week' ? 'btn-primary' : 'btn-ghost'}`}>Week</button>
                                <button onClick={() => setView('day')} className={`btn ${view === 'day' ? 'btn-primary' : 'btn-ghost'}`}>Day</button>
                            </div>
                            <button className="btn btn-primary" onClick={() => handleDateClick(new Date())}>
                                + Add Event
                            </button>
                        </div>
                    </div>

                    <div className="glass" style={{ padding: '1rem', borderRadius: 'var(--radius)' }}>
                        {view === 'month' && <CalendarMonth currentDate={currentDate} onDateClick={handleDateClick} onEventClick={handleEventClick} />}
                        {view === 'week' && <CalendarWeek currentDate={currentDate} onDateClick={handleDateClick} onEventClick={handleEventClick} />}
                        {view === 'day' && <CalendarDay currentDate={currentDate} onDateClick={handleDateClick} onEventClick={handleEventClick} />}
                    </div>

                    <EventModal
                        isOpen={isModalOpen}
                        onClose={() => setIsModalOpen(false)}
                        defaultDate={selectedDate}
                        eventToEdit={selectedEvent}
                    />
                </>
            )}
        </div>
    );
}
