import { Link } from 'react-router-dom';

function NotFound() {
  return (
    <section>
      <h2>Sivua ei löytynyt</h2>
      <p>Reittiä ei ole määritelty. Valitse toinen näkymä yläreunan linkeistä.</p>
      <Link to="/" className="button-primary">
        Palaa etusivulle
      </Link>
    </section>
  );
}

export default NotFound;
