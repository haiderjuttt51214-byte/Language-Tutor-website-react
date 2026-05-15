import Navbar from '../../components/Navbar/page';
import Footer from '../../components/Footer/page';

export default function Services() {
  return (
    <>
      <Navbar />

      <section className="page-hero">
        <h1>Our Courses</h1>
        <p>Expert-led, structured programmes for every skill level — beginner to advanced.</p>
      </section>

      <div className="services-grid">
        <div className="service-card">
          <span className="service-icon">????</span>
          <h3>English</h3>
          <p>Grammar, vocabulary, speaking confidence and professional writing — all levels.</p>
        </div>
        <div className="service-card">
          <span className="service-icon">????</span>
          <h3>Arabic</h3>
          <p>Modern Standard Arabic, Quranic reading, and everyday conversational skills.</p>
        </div>
        <div className="service-card">
          <span className="service-icon">????</span>
          <h3>Mandarin Chinese</h3>
          <p>Tones, characters, Pinyin and everyday Mandarin conversation from scratch.</p>
        </div>
        <div className="service-card">
          <span className="service-icon">????</span>
          <h3>French</h3>
          <p>Pronunciation, travel phrases, grammar fundamentals and fluency building.</p>
        </div>
        <div className="service-card">
          <span className="service-icon">????</span>
          <h3>Spanish</h3>
          <p>Latin American and European Spanish — speaking, reading and writing skills.</p>
        </div>
        <div className="service-card">
          <span className="service-icon">????</span>
          <h3>German</h3>
          <p>Structured German learning from A1 beginner to B2 professional level.</p>
        </div>
      </div>

      <Footer />
    </>
  );
}
