import { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useEvents } from '../contexts/EventContext';

export default function EventModal({ isOpen, onClose, defaultDate, eventToEdit = null }) {
    const { user } = useAuth();
    const { addEvent, updateEvent, deleteEvent } = useEvents();

    const [title, setTitle] = useState('');
    const [date, setDate] = useState('');
    const [time, setTime] = useState('');
    const [type, setType] = useState('activity');
    const [description, setDescription] = useState('');

    useEffect(() => {
        if (isOpen) {
            if (eventToEdit) {
                setTitle(eventToEdit.title);
                const d = new Date(eventToEdit.start);
                setDate(d.toISOString().split('T')[0]);
                if (eventToEdit.hasTime) {
                    setTime(d.toTimeString().slice(0, 5));
                } else {
                    setTime('');
                }
                setType(eventToEdit.type || 'activity');
                setDescription(eventToEdit.description || '');
            } else if (defaultDate) {
                const dateStr = defaultDate.toISOString().split('T')[0];
                setDate(dateStr);
                setTime('');
                setTitle('');
                setType('activity');
                setDescription('');
            }
        }
    }, [isOpen, defaultDate, eventToEdit]);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!title || !date) return;

        let startIso = date;
        if (time) {
            const d = new Date(`${date}T${time}`);
            startIso = d.toISOString();
        } else {
            const d = new Date(`${date}T00:00:00`);
            startIso = d.toISOString();
        }

        const eventData = {
            title,
            start: startIso,
            userId: user.id, // Keep original owner? Maybe should be editable or locked. For now, creator.
            description,
            type,
            hasTime: !!time
        };

        if (eventToEdit) {
            updateEvent({ ...eventData, id: eventToEdit.id, userId: eventToEdit.userId });
        } else {
            addEvent(eventData);
        }

        onClose();
        resetForm();
    };

    const handleDelete = () => {
        if (eventToEdit && confirm("Are you sure you want to delete this event?")) {
            deleteEvent(eventToEdit.id);
            onClose();
            resetForm();
        }
    };

    const resetForm = () => {
        setTitle('');
        setTime('');
        setDescription('');
        setType('activity');
    };

    if (!isOpen) return null;

    return (
        <div className="modal-overlay">
            <div className="modal-content glass">
                <h2 style={{ marginBottom: '1.5rem' }}>{eventToEdit ? 'Edit Event' : 'Add New Event'}</h2>

                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label>Title</label>
                        <input
                            type="text"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            placeholder="e.g. Soccer Practice"
                            autoFocus
                        />
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '1rem' }}>
                        <div className="form-group">
                            <label>Date</label>
                            <input
                                type="date"
                                value={date}
                                onChange={(e) => setDate(e.target.value)}
                            />
                        </div>
                        <div className="form-group">
                            <label>Time</label>
                            <input
                                type="time"
                                value={time}
                                onChange={(e) => setTime(e.target.value)}
                            />
                        </div>
                    </div>

                    <div className="form-group">
                        <label>Type</label>
                        <select value={type} onChange={(e) => setType(e.target.value)}>
                            <option value="activity">Activity 🏃‍♂️</option>
                            <option value="meal">Meal 🍽️</option>
                            <option value="work">Work 💼</option>
                            <option value="school">School 📚</option>
                            <option value="other">Other 📌</option>
                        </select>
                    </div>

                    <div className="form-group">
                        <label>Description (Optional)</label>
                        <textarea
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            rows={3}
                        />
                    </div>

                    <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '2rem' }}>
                        {eventToEdit ? (
                            <button type="button" onClick={handleDelete} className="btn" style={{ background: '#ef4444', color: 'white' }}>Delete</button>
                        ) : <div></div>}

                        <div style={{ display: 'flex', gap: '1rem' }}>
                            <button type="button" onClick={onClose} className="btn btn-ghost">Cancel</button>
                            <button type="submit" className="btn btn-primary">{eventToEdit ? 'Update' : 'Save'}</button>
                        </div>
                    </div>
                </form>
            </div>

            <style jsx>{`
        .modal-overlay {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(0, 0, 0, 0.5);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 100;
          backdrop-filter: blur(4px);
        }
        .modal-content {
          background: white;
          padding: 2rem;
          border-radius: var(--radius);
          width: 100%;
          max-width: 500px;
          box-shadow: var(--shadow-lg);
        }
        .form-group {
          margin-bottom: 1rem;
        }
        .form-group label {
          display: block;
          margin-bottom: 0.5rem;
          font-weight: 500;
          font-size: 0.9rem;
          color: var(--text-muted);
        }
        .form-group input,
        .form-group select,
        .form-group textarea {
          width: 100%;
          padding: 0.75rem;
          border: 1px solid var(--border);
          border-radius: 0.5rem;
          font-family: inherit;
          font-size: 1rem;
          background: rgba(255, 255, 255, 0.5);
        }
        .form-group input:focus,
        .form-group select:focus,
        .form-group textarea:focus {
          outline: none;
          border-color: var(--primary);
          box-shadow: 0 0 0 2px rgba(99, 102, 241, 0.2);
        }
      `}</style>
        </div>
    );
}
