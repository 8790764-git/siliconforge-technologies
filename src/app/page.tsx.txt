
import Navbar from "@/components/layout/navbar";

export default function Home() {
  return (
    <main>

      <Navbar />

      <section className="hero">

        <div className="container">

          <p className="hero-label">
            SEMICONDUCTOR TECHNOLOGY & INNOVATION
          </p>

          <h1>
            Engineering the
            <br />
            Future of <span>Silicon.</span>
          </h1>

          <p className="hero-description">
            Driving semiconductor innovation through
            engineering solutions, technology products
            and industry-focused learning.
          </p>

          <div className="hero-buttons">

            <a href="/services" className="primary-button">
              Explore Solutions →
            </a>

            <a href="/training" className="secondary-button">
              Explore Training
            </a>

          </div>

        </div>

      </section>

    </main>
  );
}
