import { useState, useEffect } from 'react';
import { createBook, updateBook } from '../../services/bookService';

export default function BookForm({ bookToEdit, onActionComplete }) {
  const initialState = {
    id: '', name: '', author: '', publicationDate: '', availabilityDate: '',
    price: 0, weight: 0, width: 0, height: 0, depth: 0,
    available: true, isFragile: false
  };

  const [formData, setFormData] = useState(initialState);
  const [loading, setLoading] = useState(false);
  const [feedback, setFeedback] = useState({ type: '', msg: '' });

  useEffect(() => {
    if (bookToEdit) setFormData(bookToEdit);
    else setFormData(initialState);
  }, [bookToEdit]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setFeedback({ type: 'info', msg: 'Guardando cambios...' });

    const dataToSend = {
      ...formData,
      id: parseInt(formData.id),
      price: parseFloat(formData.price),
      weight: parseFloat(formData.weight),
      width: parseFloat(formData.width),
      height: parseFloat(formData.height),
      depth: parseFloat(formData.depth)
    };

    try {
      if (bookToEdit) {
        await updateBook(dataToSend.id, dataToSend);
      } else {
        await createBook(dataToSend);
      }

      setFeedback({ type: 'success', msg: `✔️ ¡"${dataToSend.name}" guardado correctamente!` });
      
      onActionComplete(); 

      setTimeout(() => {
        setFeedback({ type: '', msg: '' });
        if (!bookToEdit) setFormData(initialState);
      }, 2000);

    } catch (err) {
      const errorMsg = err.response?.data?.message || err.response?.data || "Error de conexión";
      setFeedback({ type: 'error', msg: `❌ Error: ${errorMsg}` });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.container}>
      <form onSubmit={handleSubmit}>
        <h3>{bookToEdit ? '📝 Editar Libro' : '➕ Registrar Nuevo Libro'}</h3>

        {feedback.msg && (
          <div style={{ ...styles.feedback, ...styles[feedback.type] }}>
            {feedback.msg}
          </div>
        )}

        <div style={styles.grid}>
          <input type="number" placeholder="ID" value={formData.id} disabled={!!bookToEdit || loading}
                 onChange={e => setFormData({...formData, id: e.target.value})} required />
          
          <input type="text" placeholder="Título" value={formData.name} disabled={loading}
                 onChange={e => setFormData({...formData, name: e.target.value})} required />
          
          <input type="text" placeholder="Autor" value={formData.author} disabled={loading}
                 onChange={e => setFormData({...formData, author: e.target.value})} required />
          
          <div style={styles.inputGroup}>
            <label style={styles.label}>Fecha Publicación:</label>
            <input type="date" value={formData.publicationDate} disabled={loading}
                   onChange={e => setFormData({...formData, publicationDate: e.target.value})} required />
          </div>

          <div style={styles.inputGroup}>
            <label style={styles.label}>Fecha Disponibilidad:</label>
            <input type="date" value={formData.availabilityDate} disabled={loading}
                   onChange={e => setFormData({...formData, availabilityDate: e.target.value})} required />
          </div>

          <input type="number" step="0.01" placeholder="Precio (€)" value={formData.price} disabled={loading}
                 onChange={e => setFormData({...formData, price: e.target.value})} required />
          
          <input type="number" step="0.01" placeholder="Peso (kg)" value={formData.weight} disabled={loading}
                 onChange={e => setFormData({...formData, weight: e.target.value})} required />

          <div style={styles.dimensions}>
            <input type="number" step="0.1" placeholder="Ancho" value={formData.width} disabled={loading}
                   onChange={e => setFormData({...formData, width: e.target.value})} required />
            <input type="number" step="0.1" placeholder="Alto" value={formData.height} disabled={loading}
                   onChange={e => setFormData({...formData, height: e.target.value})} required />
            <input type="number" step="0.1" placeholder="Fondo" value={formData.depth} disabled={loading}
                   onChange={e => setFormData({...formData, depth: e.target.value})} required />
          </div>

          <div style={styles.checkboxes}>
            <label><input type="checkbox" checked={formData.available} disabled={loading}
                   onChange={e => setFormData({...formData, available: e.target.checked})} /> Disponible</label>
            <label><input type="checkbox" checked={formData.isFragile} disabled={loading}
                   onChange={e => setFormData({...formData, isFragile: e.target.checked})} /> Frágil</label>
          </div>
        </div>

        <div style={styles.actions}>
          <button type="submit" disabled={loading} style={loading ? styles.btnDisabled : styles.btnSubmit}>
            {loading ? 'Procesando...' : (bookToEdit ? 'Guardar Cambios' : 'Crear Libro')}
          </button>
          {bookToEdit && !loading && (
            <button type="button" onClick={() => onActionComplete()} style={styles.btnCancel}>Cancelar</button>
          )}
        </div>
      </form>
    </div>
  );
}

const styles = {
  container: { padding: '20px', backgroundColor: '#fff', borderRadius: '8px', boxShadow: '0 2px 10px rgba(0,0,0,0.1)', marginBottom: '20px' },
  grid: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px', marginBottom: '15px' },
  feedback: { padding: '12px', borderRadius: '4px', marginBottom: '15px', fontWeight: 'bold' },
  success: { backgroundColor: '#d4edda', color: '#155724', border: '1px solid #c3e6cb' },
  error: { backgroundColor: '#f8d7da', color: '#721c24', border: '1px solid #f5c6cb' },
  info: { backgroundColor: '#e2e3e5', color: '#383d41', border: '1px solid #d6d8db' },
  btnSubmit: { backgroundColor: '#007bff', color: 'white', padding: '10px 20px', border: 'none', borderRadius: '4px', cursor: 'pointer' },
  btnDisabled: { backgroundColor: '#6c757d', color: 'white', padding: '10px 20px', border: 'none', borderRadius: '4px', cursor: 'not-allowed' },
  btnCancel: { marginLeft: '10px', padding: '10px', background: 'none', border: '1px solid #ccc', cursor: 'pointer', borderRadius: '4px' },
  inputGroup: { display: 'flex', flexDirection: 'column', gap: '5px' },
  label: { fontSize: '12px', color: '#666' },
  dimensions: { display: 'flex', gap: '5px' },
  checkboxes: { display: 'flex', gap: '20px', alignItems: 'center' },
  actions: { marginTop: '20px' }
};