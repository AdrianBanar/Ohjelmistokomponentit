import { useParams, Link } from 'react-router-dom';

function ItemDetail({ items, loading }) {
  const { id } = useParams();
  const item = items.find((entry) => String(entry.id) === id);

  if (loading) {
    return <p className="status-line">Ladataan tietoja...</p>;
  }

  if (!item) {
    return (
      <section>
        <h2>Tieto ei löytynyt</h2>
        <p>Tietoa, jota haettiin, ei löydy. Varmista että ID on oikea.</p>
        <Link to="/" className="button-primary">
          Palaa listaan
        </Link>
      </section>
    );
  }

  return (
    <section>
      <h2>Tiedon tiedot</h2>
      <p>
        <strong>ID:</strong> {item.id}
      </p>
      <p>
        <strong>Otsikko:</strong> {item.title}
      </p>
      <p>
        <strong>Teksti:</strong> {item.body}
      </p>
      <div className="button-group">
        <Link to="/" className="button-small">
          Takaisin
        </Link>
        <Link to={`/edit/${item.id}`} className="button-primary">
          Muokkaa
        </Link>
      </div>
    </section>
  );
}

export default ItemDetail;
