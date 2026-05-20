import { Link } from 'react-router-dom';

function ItemList({ items, loading, error, onDelete }) {
  if (loading) {
    return <p className="status-line">Ladataan tietoja...</p>;
  }

  if (error) {
    return <div className="error-box">{error}</div>;
  }

  return (
    <section>
      <h2>Kaikki tiedot</h2>
      <p className="status-line">Näytetään {items.length} ensimmäistä tietoa JSONPlaceholderista.</p>
      <div className="table-wrapper">
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Otsikko</th>
              <th>Teksti</th>
              <th>Toiminnot</th>
            </tr>
          </thead>
          <tbody>
            {items.map((item) => (
              <tr key={item.id}>
                <td>{item.id}</td>
                <td>{item.title}</td>
                <td>{item.body.slice(0, 45)}...</td>
                <td>
                  <div className="button-group">
                    <Link className="button-small" to={`/item/${item.id}`}>
                      Näytä
                    </Link>
                    <Link className="button-small" to={`/edit/${item.id}`}>
                      Muokkaa
                    </Link>
                    <button className="button-danger button-small" onClick={() => onDelete(item.id)}>
                      Poista
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export default ItemList;
