import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <section className="container-lux flex min-h-[80vh] flex-col items-center justify-center pt-24 text-center">
      <p className="eyebrow text-gold-deep">404</p>
      <h1 className="display mt-6 text-6xl lg:text-8xl">This room is <em>empty</em></h1>
      <p className="mt-6 text-[15px] text-taupe">The page you were looking for has moved or no longer exists.</p>
      <div className="mt-10 flex gap-3">
        <Link to="/" className="btn-dark">Return home</Link>
        <Link to="/shop" className="btn-line">Browse the catalogue</Link>
      </div>
    </section>
  );
}
