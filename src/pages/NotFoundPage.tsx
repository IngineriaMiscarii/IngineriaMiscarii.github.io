import { Link } from 'react-router-dom';

export function NotFoundPage() {
  return <section><p className="eyebrow">Pagina nu a fost găsită</p><h1>Să revenim la explorare?</h1><Link to="/">Mergi la Acasă</Link></section>;
}
