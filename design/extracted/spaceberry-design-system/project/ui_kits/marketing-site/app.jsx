// Spaceberry marketing-site root.

const App = () => (
  <div className="page">
    <Nav />
    <Hero />
    <Trust />
    <Plans />
    <Process />
    <Work />
    <Testimonial />
    <FAQ />
    <BigCta />
    <Footer />
  </div>
);

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
