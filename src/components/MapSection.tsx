
export default function MapSection() {
  return (
    <section className="map-section" id="location">
      <div className="map-container">
        <span className="section-label">FIND OUR LOCATION</span>
        <h2>Visit ARUN CONSTRUCTION</h2>
        <p>
          Government Boys Higher Secondary School,
          Kadathur, Dharmapuri, Tamil Nadu - 635303.
        </p>

        <div className="map-frame">
          <iframe
            src="https://www.google.com/maps?q=Government+Boys+Higher+Secondary+School+Kadathur+635303&output=embed"
            width="100%"
            height="400"
            style={{ border: 0 }}
            loading="lazy"
            allowFullScreen
            referrerPolicy="no-referrer-when-downgrade"
            title="ARUN CONSTRUCTION office location map"
          />
        </div>
      </div>
    </section>
  );
}
