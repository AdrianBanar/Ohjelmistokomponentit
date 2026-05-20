import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';

function ItemForm({ items = [], onSubmit }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const editing = Boolean(id);

  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [status, setStatus] = useState('');

  useEffect(() => {
    if (editing) {
      const target = items.find((item) => String(item.id) === id);
      if (target) {
        setTitle(target.title);
        setBody(target.body);
      }
    }
  }, [editing, id, items]);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setStatus('');

    if (!title.trim() || !body.trim()) {
      setStatus('Täytä otsikko ja teksti.');
      return;
    }

    const itemData = { title, body, userId: 1, ...(editing ? { id: Number(id) } : {}) };
    const success = await onSubmit(itemData);
    if (success) {
      navigate('/');
    } else {
      setStatus('Tallennus epäonnistui, yritä uudelleen.');
    }
  };

  return (
    <section>
      <h2>{editing ? 'Muokkaa tietoa' : 'Lisää uusi tieto'}</h2>
      {status && <div className="error-box">{status}</div>}
      <form onSubmit={handleSubmit}>
        <label htmlFor="title">Otsikko</label>
        <input
          id="title"
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          placeholder="Kirjoita otsikko"
        />

        <label htmlFor="body">Teksti</label>
        <textarea
          id="body"
          value={body}
          onChange={(event) => setBody(event.target.value)}
          placeholder="Kirjoita teksti"
        />

        <div className="button-group">
          <button type="submit" className="button-primary">
            {editing ? 'Tallenna muutokset' : 'Lähetä uusi'}
          </button>
          <button type="button" className="button-small" onClick={() => navigate('/')}>Paluu lista</button>
        </div>
      </form>
    </section>
  );
}

export default ItemForm;
