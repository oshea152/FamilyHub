import { createContext, useContext, useEffect, useState, useRef } from 'react';

const EventContext = createContext();

const BIN_ID = process.env.NEXT_PUBLIC_JSONBIN_BIN_ID;
const API_KEY = process.env.NEXT_PUBLIC_JSONBIN_API_KEY;
const USE_CLOUD = !!(BIN_ID && API_KEY);

export function EventProvider({ children }) {
    const [events, setEvents] = useState([]);
    const isLoaded = useRef(false);
    const debouncer = useRef(null);

    // Load Events on Mount
    useEffect(() => {
        async function loadEvents() {
            if (USE_CLOUD) {
                console.log("☁️ Loading from Cloud (JSONBin)...");
                try {
                    const res = await fetch(`https://api.jsonbin.io/v3/b/${BIN_ID}/latest`, {
                        headers: { 'X-Master-Key': API_KEY }
                    });
                    if (res.ok) {
                        const data = await res.json();
                        // JSONBin wraps data in 'record'
                        setEvents(Array.isArray(data.record) ? data.record : []);
                    } else {
                        console.error("Failed to load cloud events");
                    }
                } catch (err) {
                    console.error("Cloud Error:", err);
                }
            } else {
                console.log("🏠 Loading from LocalStorage (Setup JSONBin for Shared Access)");
                const saved = localStorage.getItem('family_events');
                if (saved) {
                    setEvents(JSON.parse(saved));
                } else {
                    // Default mock events
                    setEvents(require('../lib/store').INITIAL_EVENTS);
                }
            }
            isLoaded.current = true;
        }
        loadEvents();
    }, []);

    // Save Events on Change (Debounced for Cloud)
    useEffect(() => {
        if (!isLoaded.current) return;

        if (USE_CLOUD) {
            if (debouncer.current) clearTimeout(debouncer.current);
            debouncer.current = setTimeout(async () => {
                console.log("☁️ Saving to Cloud...");
                try {
                    await fetch(`https://api.jsonbin.io/v3/b/${BIN_ID}`, {
                        method: 'PUT',
                        headers: {
                            'Content-Type': 'application/json',
                            'X-Master-Key': API_KEY
                        },
                        body: JSON.stringify(events)
                    });
                } catch (err) {
                    console.error("Save Error:", err);
                }
            }, 2000); // 2 second debounce to save API calls
        } else {
            localStorage.setItem('family_events', JSON.stringify(events));
        }
    }, [events]);

    const addEvent = (newEvent) => {
        setEvents(prev => [...prev, { ...newEvent, id: Date.now().toString() }]);
    };

    const updateEvent = (updatedEvent) => {
        setEvents(prev => prev.map(e => e.id === updatedEvent.id ? updatedEvent : e));
    };

    const deleteEvent = (eventId) => {
        setEvents(prev => prev.filter(e => e.id !== eventId));
    };

    const getEventsForDate = (date) => {
        const dateStr = new Date(date).toISOString().split('T')[0];
        return events.filter(e => new Date(e.start).toISOString().split('T')[0] === dateStr);
    };

    return (
        <EventContext.Provider value={{ events, addEvent, updateEvent, deleteEvent, getEventsForDate }}>
            {children}
        </EventContext.Provider>
    );
}

export function useEvents() {
    return useContext(EventContext);
}
