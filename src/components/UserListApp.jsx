// src/components/UserListApp.jsx
import { useState, useEffect } from 'react';
import UserCard from './UserCard';
import UserModal from './UserModal';

const styles = {
  container: {
    maxWidth: '900px',
    margin: '30px auto',
    padding: '24px',
    fontFamily: 'Arial, sans-serif',
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '20px',
    flexWrap: 'wrap',
    gap: '12px',
  },
  title: {
    fontSize: '28px',
    color: '#1e3a5f',
    margin: 0,
  },
  controlsRow: {
    display: 'flex',
    gap: '12px',
    alignItems: 'center',
    flexWrap: 'wrap',
  },
  searchInput: {
    padding: '10px 16px',
    fontSize: '15px',
    border: '2px solid #e2e8f0',
    borderRadius: '10px',
    width: '280px',
    outline: 'none',
  },
  citySelect: {
    padding: '10px 16px',
    fontSize: '15px',
    border: '2px solid #e2e8f0',
    borderRadius: '10px',
    outline: 'none',
    backgroundColor: 'white',
    cursor: 'pointer',
  },
  refreshBtn: {
    padding: '10px 20px',
    backgroundColor: '#10b981',
    color: 'white',
    border: 'none',
    borderRadius: '8px',
    cursor: 'pointer',
    fontSize: '14px',
  },
  stats: {
    fontSize: '14px',
    color: '#64748b',
    marginBottom: '16px',
  },
  favoritesBar: {
    backgroundColor: '#fef2f2',
    border: '1px solid #fecaca',
    borderRadius: '10px',
    padding: '10px 16px',
    marginBottom: '16px',
    fontSize: '15px',
    color: '#dc2626',
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
  },
  clearFavoritesBtn: {
    marginLeft: 'auto',
    background: 'none',
    border: 'none',
    color: '#dc2626',
    cursor: 'pointer',
    fontSize: '13px',
    textDecoration: 'underline',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
    gap: '16px',
  },
  loading: {
    textAlign: 'center',
    padding: '60px',
    fontSize: '18px',
    color: '#64748b',
  },
  error: {
    backgroundColor: '#fee2e2',
    color: '#dc2626',
    padding: '16px',
    borderRadius: '10px',
    textAlign: 'center',
  },
  noResult: {
    textAlign: 'center',
    padding: '40px',
    color: '#94a3b8',
    fontSize: '16px',
  },
};

function UserListApp() {
  const [users, setUsers] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedUser, setSelectedUser] = useState(null);
  const [selectedCity, setSelectedCity] = useState('');

  // ── SEVIMLILAR STATE (localStorage dan o'qiymiz) ──────
  const [favorites, setFavorites] = useState(() => {
    try {
      const saved = localStorage.getItem('favoriteUsers');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // ── SEVIMLILAR O'ZGARSA → localStorage ga SAQLAYMIZ ──
  useEffect(() => {
    localStorage.setItem('favoriteUsers', JSON.stringify(favorites));
  }, [favorites]);

  // ── API CHAQIRUV ─────────────────────────────────────
  async function fetchUsers() {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch('https://jsonplaceholder.typicode.com/users');
      if (!response.ok) throw new Error('Foydalanuvchilar ma\'lumotini olib bo\'lmadi');
      const data = await response.json();
      setUsers(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchUsers();
  }, []);

  // ── SHAHARLAR RO'YXATI ───────────────────────────────
  const allCities = [...new Set(users.map(u => u.address.city))].sort();

  // ── FILTER ───────────────────────────────────────────
  const filteredUsers = users.filter(user => {
    const q = searchQuery.toLowerCase();
    const matchesSearch =
      user.name.toLowerCase().includes(q) ||
      user.username.toLowerCase().includes(q) ||
      user.email.toLowerCase().includes(q);
    const matchesCity = !selectedCity || user.address.city === selectedCity;
    return matchesSearch && matchesCity;
  });

  // ── SEVIMLILARNI QO'SHISH/O'CHIRISH ──────────────────
  function toggleFavorite(userId) {
    setFavorites(prev => {
      if (prev.includes(userId)) {
        return prev.filter(id => id !== userId);
      } else {
        return [...prev, userId];
      }
    });
  }

  function clearFavorites() {
    setFavorites([]);
  }

  // ── RENDER ───────────────────────────────────────────
  return (
    <div style={styles.container}>
      {/* HEADER */}
      <div style={styles.header}>
        <h1 style={styles.title}>👥 Foydalanuvchilar</h1>
        <div style={styles.controlsRow}>
          <input
            style={styles.searchInput}
            type="text"
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            placeholder="🔍 Ism, email yoki username..."
          />
          <select
            style={styles.citySelect}
            value={selectedCity}
            onChange={e => setSelectedCity(e.target.value)}
          >
            <option value="">🏙️ Barcha shaharlar</option>
            {allCities.map(city => (
              <option key={city} value={city}>{city}</option>
            ))}
          </select>
          <button style={styles.refreshBtn} onClick={fetchUsers}>
            🔄 Yangilash
          </button>
        </div>
      </div>

      {/* SEVIMLILAR PANELI */}
      {favorites.length > 0 && (
        <div style={styles.favoritesBar}>
          <span>❤️</span>
          <span>Sevimlilar: <strong>{favorites.length} ta</strong></span>
          <button style={styles.clearFavoritesBtn} onClick={clearFavorites}>
            Tozalash
          </button>
        </div>
      )}

      {/* STATISTIKA */}
      {!loading && !error && (
        <div style={styles.stats}>
          Jami: <strong>{users.length}</strong> ta |
          Ko'rsatilmoqda: <strong>{filteredUsers.length}</strong> ta
          {searchQuery && ` | Qidiruv: "${searchQuery}"`}
          {selectedCity && ` | Shahar: "${selectedCity}"`}
        </div>
      )}

      {loading && <div style={styles.loading}>⏳ Yuklanmoqda...</div>}

      {error && !loading && (
        <div style={styles.error}>
          <p>❌ {error}</p>
          <button onClick={fetchUsers} style={{ marginTop: '10px', cursor: 'pointer' }}>
            Qayta urinish
          </button>
        </div>
      )}

      {!loading && !error && filteredUsers.length === 0 && (
        <div style={styles.noResult}>🔍 Hech narsa topilmadi.</div>
      )}

      {/* GRID */}
      {!loading && !error && (
        <div style={styles.grid}>
          {filteredUsers.map(user => (
            <UserCard
              key={user.id}
              user={user}
              onClick={setSelectedUser}
              isFavorite={favorites.includes(user.id)}
              onToggleFavorite={() => toggleFavorite(user.id)}
            />
          ))}
        </div>
      )}

      <UserModal user={selectedUser} onClose={() => setSelectedUser(null)} />
    </div>
  );
}

export default UserListApp;