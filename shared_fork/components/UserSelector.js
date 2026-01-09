import { useAuth } from '../contexts/AuthContext';

export default function UserSelector() {
    const { login, users } = useAuth();

    return (
        <div className="user-selector-container">
            <h2 style={{ fontSize: '1.5rem', marginBottom: '1.5rem', textAlign: 'center' }}>Who are you?</h2>
            <div className="user-grid">
                {users.map(user => (
                    <button
                        key={user.id}
                        onClick={() => login(user.id)}
                        className="user-card glass"
                        style={{
                            border: `2px solid ${user.color}`,
                            color: user.color
                        }}
                    >
                        <div className="avatar">{user.avatar}</div>
                        <div className="name">{user.name}</div>
                    </button>
                ))}
            </div>

            <style jsx>{`
        .user-selector-container {
          max-width: 600px;
          margin: 0 auto;
          display: flex;
          flex-direction: column;
          align-items: center;
        }
        .user-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));
          gap: 1.5rem;
          width: 100%;
        }
        .user-card {
          display: flex;
          flex-direction: column;
          align-items: center;
          padding: 2rem;
          border-radius: 1rem;
          background: rgba(255, 255, 255, 0.8);
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          cursor: pointer;
        }
        .user-card:hover {
          transform: translateY(-5px) scale(1.05);
          box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.1);
        }
        .avatar {
          font-size: 3rem;
          margin-bottom: 0.5rem;
        }
        .name {
          font-weight: 700;
          font-size: 1.1rem;
        }
      `}</style>
        </div>
    );
}
