import { BrowserRouter, Link, Routes, Route } from 'react-router-dom';
import { useEffect, useState } from 'react';
import ItemList from './components/ItemList';
import ItemDetail from './components/ItemDetail';
import ItemForm from './components/ItemForm';
import NotFound from './components/NotFound';

const API_URL = 'https://jsonplaceholder.typicode.com/posts';

function App() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchItems();
  }, []);

  const fetchItems = async () => {
    setLoading(true);
    setError('');

    try {
      const response = await fetch(API_URL);
      if (!response.ok) {
        throw new Error('Palvelin palautti virheen');
      }
      const data = await response.json();
      setItems(data.slice(0, 12));
    } catch (err) {
      console.error(err);
      setError('Tietojen haku epäonnistui.');
    } finally {
      setLoading(false);
    }
  };

  const addItem = async (item) => {
    try {
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(item)
      });
      const newItem = await response.json();
      setItems((prev) => [newItem, ...prev]);
      return true;
    } catch (err) {
      console.error(err);
      return false;
    }
  };

  const updateItem = async (updatedItem) => {
    try {
      const response = await fetch(`${API_URL}/${updatedItem.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updatedItem)
      });
      const data = await response.json();
      setItems((prev) => prev.map((item) => (item.id === data.id ? data : item)));
      return true;
    } catch (err) {
      console.error(err);
      return false;
    }
  };

  const deleteItem = async (id) => {
    try {
      await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
      setItems((prev) => prev.filter((item) => item.id !== id));
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <BrowserRouter>
      <div className="app-container">
        <header className="app-header">
          <div>
            <h1>React Router + REST</h1>
            <p>Tässä sovelluksessa näet reitityksen ja REST-pyyntöjen esimerkin.</p>
          </div>
          <nav>
            <Link to="/" className="nav-link">
              Lista
            </Link>
            <Link to="/add" className="nav-link">
              Lisää uusi
            </Link>
            <button type="button" className="nav-button" onClick={fetchItems}>
              Päivitä tiedot
            </button>
          </nav>
        </header>

        <main>
          <Routes>
            <Route
              path="/"
              element={<ItemList items={items} loading={loading} error={error} onDelete={deleteItem} />}
            />
            <Route path="/item/:id" element={<ItemDetail items={items} loading={loading} />} />
            <Route path="/add" element={<ItemForm onSubmit={addItem} />} />
            <Route path="/edit/:id" element={<ItemForm items={items} onSubmit={updateItem} />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;
