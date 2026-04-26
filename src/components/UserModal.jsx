const styles = {
  overlay: {
    position: 'fixed',
    top: 0, left: 0, right: 0, bottom: 0,
    backgroundColor: 'rgba(0,0,0,0.5)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 1000,
    padding: '20px',
  },
  modal: {
    backgroundColor: 'white',
    borderRadius: '16px',
    padding: '28px',
    maxWidth: '440px',
    width: '100%',
    position: 'relative',
    fontFamily: 'Arial, sans-serif',
  },
  closeBtn: {
    position: 'absolute',
    top: '16px',
    right: '16px',
    background: 'none',
    border: 'none',
    fontSize: '22px',
    cursor: 'pointer',
    color: '#64748b',
  },
  infoRow: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    fontSize: '14px',
    color: '#475569',
    marginBottom: '8px',
  },
  sectionTitle: {
    color: '#475569',
    marginBottom: '10px',
    marginTop: '0',
    fontSize: '15px',
  },
  divider: {
    margin: '16px 0',
    borderColor: '#e2e8f0',
    border: 'none',
    borderTop: '1px solid #e2e8f0',
  },
  closeButton: {
    marginTop: '20px',
    width: '100%',
    padding: '12px',
    backgroundColor: '#3b82f6',
    color: 'white',
    border: 'none',
    borderRadius: '8px',
    fontSize: '15px',
    cursor: 'pointer',
  },
};

function UserModal({ user, onClose }) {
  // user    → tanlangan foydalanuvchi (null bo'lsa — modal ko'rinmaydi)
  // onClose → modal yopilganda chaqiriladigan funksiya

  // Agar user yo'q bo'lsa — hech narsa ko'rsatmaymiz
  if (!user) return null;

  return (
    // Orqa fonga bosish — modalni yopadi
    <div style={styles.overlay} onClick={onClose}>

      {/* stopPropagation — modal ichiga bosish orqa fonni yopmasin */}
      <div style={styles.modal} onClick={(e) => e.stopPropagation()}>

        {/* YOPISH TUGMASI */}
        <button style={styles.closeBtn} onClick={onClose}>✕</button>

        <h2 style={{ color: '#1e293b', marginBottom: '20px' }}>
          👤 {user.name}
        </h2>

        {/* ASOSIY MA'LUMOTLAR */}
        <div style={styles.infoRow}>
          <span>🏷️</span><strong>Username:</strong><span>@{user.username}</span>
        </div>
        <div style={styles.infoRow}>
          <span>📧</span><strong>Email:</strong><span>{user.email}</span>
        </div>
        <div style={styles.infoRow}>
          <span>📞</span><strong>Telefon:</strong><span>{user.phone}</span>
        </div>
        <div style={styles.infoRow}>
          <span>🌐</span><strong>Vebsayt:</strong><span>{user.website}</span>
        </div>

        <hr style={styles.divider} />

        {/* MANZIL */}
        <h3 style={styles.sectionTitle}>📍 Manzil</h3>
        <div style={styles.infoRow}>
          <span>{user.address.street}, {user.address.suite}</span>
        </div>
        <div style={styles.infoRow}>
          <span>{user.address.city}, {user.address.zipcode}</span>
        </div>

        <hr style={styles.divider} />

        {/* KOMPANIYA */}
        <h3 style={styles.sectionTitle}>🏢 Kompaniya</h3>
        <div style={{ fontWeight: 'bold', marginBottom: '6px', fontSize: '14px' }}>
          {user.company.name}
        </div>
        <div style={{ fontSize: '13px', color: '#64748b', fontStyle: 'italic' }}>
          "{user.company.catchPhrase}"
        </div>

        <button style={styles.closeButton} onClick={onClose}>
          Yopish
        </button>

      </div>
    </div>
  );
}

export default UserModal;