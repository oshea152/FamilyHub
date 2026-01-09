// Basic in-memory store structure for now, can be expanded to local storage
export const INITIAL_USERS = [
    { id: 'u1', name: 'Mom', color: '#ec4899', avatar: '👩' },
    { id: 'u2', name: 'Dad', color: '#6366f1', avatar: '👨' },
    { id: 'u3', name: 'Kid', color: '#8b5cf6', avatar: '👶' },
];

export const INITIAL_EVENTS = [
    { id: 'e1', title: 'Soccer Practice', start: new Date().toISOString(), userId: 'u3', type: 'activity' },
    { id: 'e2', title: 'Family Dinner', start: new Date().toISOString(), userId: 'u1', type: 'meal' },
];
