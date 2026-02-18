import { useState } from 'react';
import { getClientById } from '../../services/clientService';

export default function ClientProfile() {
  const [id, setId] = useState('');
  const [client, setClient] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!id) return;

    setLoading(true);
    setError(null);
    setClient(null);

    try {
      const data = await getClientById(id);
      setClient(data);
    } catch (err) {
      const msg = err.response?.data?.message || err.response?.data || "Cliente no encontrado";
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.container}>
      <h2>👤 Perfil de Cliente</h2>
      
      <form onSubmit={handleSearch} style={styles.searchBox}>
        <input
          type="number"
          value={id}
          onChange={(e) => setId(e.target.value)}
          placeholder="Introduce ID del cliente..."
          style={styles.input}
          disabled={loading}
          required
        />
        <button type="submit" disabled={loading} style={loading ? styles.btnDisabled : styles.btnSearch}>
          {loading ? 'Buscando...' : 'Buscar'}
        </button>
      </form>

      {error && (
        <div style={styles.errorCard}>
          <strong>⚠️ Error:</strong> {error}
        </div>
      )}

      {client && (
        <div style={styles.profileCard}>
          <div style={styles.avatar}>
            {client.namePerson ? client.namePerson.charAt(0).toUpperCase() : '?'}
          </div>
          <div style={styles.details}>
            <h3 style={styles.name}>{client.namePerson}</h3>
            <p style={styles.info}><strong>ID Cliente:</strong> {client.idClient}</p>
            <p style={styles.info}><strong>DNI/NIE:</strong> {client.idPerson}</p>
            <p style={styles.info}><strong>Email:</strong> {client.email}</p>
            <p style={styles.info}><strong>Teléfono:</strong> {client.phone}</p>
            <p style={styles.info}><strong>Dirección:</strong> {client.address}</p>
            <p style={styles.info}><strong>Fecha registro:</strong> {client.registrationDate}</p>
          </div>
        </div>
      )}

      {!client && !error && !loading && (
        <div style={styles.emptyState}>
          Introduce un ID para consultar los datos del cliente.
        </div>
      )}
    </div>
  );
}

const styles = {
  container: { maxWidth: '600px', margin: '0 auto', padding: '20px' },
  searchBox: { display: 'flex', gap: '10px', marginBottom: '30px' },
  input: { flex: 1, padding: '12px', borderRadius: '8px', border: '1px solid #ccc' },
  btnSearch: { padding: '12px 24px', backgroundColor: '#007AFF', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer' },
  btnDisabled: { padding: '12px 24px', backgroundColor: '#ccc', color: 'white', border: 'none', borderRadius: '8px' },
  errorCard: { padding: '15px', backgroundColor: '#fff5f5', color: '#ff4d4f', borderRadius: '8px', border: '1px solid #ffa39e', marginBottom: '20px' },
  profileCard: { display: 'flex', alignItems: 'flex-start', gap: '20px', padding: '25px', backgroundColor: '#fff', borderRadius: '12px', boxShadow: '0 4px 12px rgba(0,0,0,0.1)', border: '1px solid #eee' },
  avatar: { width: '50px', height: '50px', backgroundColor: '#007AFF', color: 'white', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '20px', fontWeight: 'bold', flexShrink: 0 },
  name: { margin: '0 0 15px 0', fontSize: '20px', color: '#333' },
  info: { margin: '6px 0', color: '#555', fontSize: '14px' },
  emptyState: { textAlign: 'center', padding: '40px', color: '#999', border: '2px dashed #eee', borderRadius: '12px' }
};