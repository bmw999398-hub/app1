// src/components/UserCard.jsx
// ─────────────────────────────────────────────────────────────
// MAQSAD: Bitta foydalanuvchi ma'lumotini kartochka ko'rinishida ko'rsatish
// QABUL QILADI (props): user, onClick, isFavorite, onToggleFavorite
// ─────────────────────────────────────────────────────────────

import { useState } from 'react';

const styles = {
  card: {
    backgroundColor: 'white',
    border: '1px solid #e2e8f0',
    borderRadius: '12px',
    padding: '20px',
    cursor: 'pointer',
    transition: 'all 0.2s',
    boxShadow: '0 1px 4px rgba(0,0,0,0.06)',
    position: 'relative',
  },
  cardHover: {
    boxShadow: '0 4px 12px rgba(0,0,0,0.12)',
    transform: 'translateY(-2px)',
  },
  avatar: {
    width: '52px',
    height: '52px',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '22px',
    fontWeight: 'bold',
    color: 'white',
    marginBottom: '12px',
  },
  userName: {
    fontSize: '17px',
    fontWeight: 'bold',
    color: '#1e293b',
    marginBottom: '4px',
  },
  userHandle: {
    fontSize: '13px',
    color: '#94a3b8',
    marginBottom: '12px',
  },
  infoRow: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    fontSize: '13px',
    color: '#475569',
    marginBottom: '6px',
  },
  // ── YANGI STILLAR ─────────────────────────────────────
  favoriteBtn: {
    position: 'absolute',
    top: '12px',
    right: '12px',
    background: 'none',
    border: 'none',
    fontSize: '22px',
    cursor: 'pointer',
    padding: '4px',
    borderRadius: '50%',
    transition: 'transform 0.2s',
    zIndex: 2,
  },
  favoriteActive: {
    transform: 'scale(1.2)',
  },
  websiteBtn: {
    width: '100%',
    marginTop: '10px',
    padding: '8px 12px',
    backgroundColor: '#3b82f6',
    color: 'white',
    border: 'none',
    borderRadius: '8px',
    fontSize: '13px',
    cursor: 'pointer',
    transition: 'background-color 0.2s',
  },
  websiteBtnHover: {
    backgroundColor: '#2563eb',
  },
};

function UserCard({ user, onClick, isFavorite, onToggleFavorite }) {
  const [hovered, setHovered] = useState(false);

  const initials = user.name.charAt(0).toUpperCase();
  const colors = ['#3b82f6', '#8b5cf6', '#ec4899', '#f97316', '#10b981'];
  const avatarColor = colors[user.id % colors.length];

  // ── MASHQ 1: Vebsaytga o'tish ──────────────────────────
  function handleWebsiteClick(e) {
    e.stopPropagation(); // Kartochka onClick ishlamasin
    const url = user.website.startsWith('http')
      ? user.website
      : 'https://' + user.website;
    window.open(url, '_blank');
  }

  // ── MASHQ 3: Sevimlilarni bosish ──────────────────────
  function handleFavoriteClick(e) {
    e.stopPropagation(); // Kartochka onClick ishlamasin
    onToggleFavorite();
  }

  return (
    <div
      style={{
        ...styles.card,
        ...(hovered ? styles.cardHover : {}),
      }}
      onClick={() => onClick(user)}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* ── MASHQ 3: SEVIMLI TUGMASI ──────────────────── */}
      <button
        style={{
          ...styles.favoriteBtn,
          ...(isFavorite ? styles.favoriteActive : {}),
        }}
        onClick={handleFavoriteClick}
        title={isFavorite ? 'Sevimlilardan o\'chirish' : 'Sevimlilarga qo\'shish'}
      >
        {isFavorite ? '❤️' : '🤍'}
      </button>

      {/* AVATAR */}
      <div style={{ ...styles.avatar, backgroundColor: avatarColor }}>
        {initials}
      </div>

      {/* ISM */}
      <div style={styles.userName}>{user.name}</div>

      {/* USERNAME */}
      <div style={styles.userHandle}>@{user.username}</div>

      {/* EMAIL */}
      <div style={styles.infoRow}>
        <span>📧</span><span>{user.email}</span>
      </div>

      {/* TELEFON */}
      <div style={styles.infoRow}>
        <span>📞</span><span>{user.phone}</span>
      </div>

      {/* SHAHAR */}
      <div style={styles.infoRow}>
        <span>📍</span><span>{user.address.city}</span>
      </div>

      {/* KOMPANIYA */}
      <div style={styles.infoRow}>
        <span>🏢</span><span>{user.company.name}</span>
      </div>

      {/* ── MASHQ 1: VEB-SAYTGA O'TISH TUGMASI ──────────── */}
      <button
        style={styles.websiteBtn}
        onClick={handleWebsiteClick}
        onMouseEnter={(e) => e.target.style.backgroundColor = '#2563eb'}
        onMouseLeave={(e) => e.target.style.backgroundColor = '#3b82f6'}
      >
        🌐 Vebsaytga o'tish
      </button>
    </div>
  );
}

export default UserCard;