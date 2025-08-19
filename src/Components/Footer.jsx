import React from 'react'
import { FaFacebookF, FaInstagram, FaYoutube, FaTiktok } from "react-icons/fa";


function Footer() {
  return (
    <footer
      style={{
        backgroundColor: "black",
        color: "white",
        padding: "3rem 2rem",
        fontFamily: "Clash Display, sans-serif",
        bottom: '0px'
      }}
    >
      {/* Brand Letters */}
      <div style={{
        display: "flex",
        justifyContent: "center",
        gap: "6rem",
        marginBottom: "3rem",
        fontFamily: 'Panchang, sans-serif',
        fontSize: "3rem",
        fontWeight: "bold",
        color: "rgba(255, 255, 255, 0.14)",
        flexWrap: "wrap",
      }}>
        <h1 style={{ fontSize: "5rem", margin: 0, flexShrink: 0 }}>N</h1>
        <h1 style={{ fontSize: "5rem", margin: 0, flexShrink: 0 }}>Ø</h1>
        <h1 style={{ fontSize: "5rem", margin: 0, flexShrink: 0 }}>I</h1>
        <h1 style={{ fontSize: "5rem", margin: 0, flexShrink: 0 }}>R</h1>
      </div>

      <hr className='mb-5 text-grey' />

      {/* Sections */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(120px, 1fr))",
          gap: "2rem",
          textAlign: "left",
          maxWidth: "1200px",
          margin: "0 auto",
        }}
      >
        <div>
          <h4 style={{ marginBottom: "1rem", fontWeight: "400" }}>Locations</h4>
          <p>Bentonville</p>
          <p>Gregg St</p>
          <p>Fay Square</p>
          <p>Rogers</p>
          <p>Momentary</p>
          <p>Springdale</p>
          <p>Bionics</p>
        </div>

        <div>
          <h4 style={{ marginBottom: "1rem", fontWeight: "400" }}>About</h4>
          <p>Awards</p>
          <p>Blog</p>
          <p>Our Story</p>
          <p>Sustainability</p>
          <p>Archive</p>
        </div>

        <div>
          <h4 style={{ marginBottom: "1rem", fontWeight: "400" }}>Gifts</h4>
          <p>Box Sets</p>
          <p>Subscriptions</p>
          <p>Drinkware</p>
          <p>Chocolate</p>
          <p>Gift Cards</p>
        </div>

        <div>
          <h4 style={{ marginBottom: "1rem", fontWeight: "400" }}>Learn</h4>
          <p>Classes</p>
          <p>Find My Roast</p>
          <p>Grind Sizes</p>
          <p>Brew Guides</p>
          <p>FAQ</p>
        </div>

        <div>
          <h4 style={{ marginBottom: "1rem", fontWeight: "400" }}>Services</h4>
          <p>Wholesale</p>
          <p>Creative Consulting</p>
          <p>Espresso Repair</p>
          <p>Private Events</p>
          <p>Catering</p>
        </div>
      </div>

      {/* Bottom Section */}
      <div
        style={{
          borderTop: "1px solid rgba(255, 0, 0, 0.57)",
          marginTop: "3rem",
          paddingTop: "1.5rem",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          flexWrap: "wrap",
          fontSize: "0.9rem",
        }}
      >
        <p style={{ flexBasis: "100%", textAlign: "center", margin: "0.5rem 0" }}>©Nøir Coffee Lab. All Rights Reserved.</p>

        <div style={{
          display: "flex",
          gap: "1.2rem",
          justifyContent: "center",
          flexGrow: 1,
          flexBasis: "100%",
          marginTop: "0.5rem",
          fontSize: "1.2rem",
        }}>
          <FaFacebookF style={{ flexShrink: 1 }} />
          <FaInstagram style={{ flexShrink: 1 }} />
          <FaYoutube style={{ flexShrink: 1 }} />
          <FaTiktok style={{ flexShrink: 1 }} />
        </div>
      </div>

      <style>{`
        @media (min-width: 768px) {
          footer > div:nth-child(1) {
            gap: 25rem !important;
            font-size: 5rem !important;
          }
          footer > div:nth-child(3) {
            flex-wrap: nowrap !important;
            justify-content: space-between !important;
          }
          footer > div:nth-child(3) > p {
            flex-basis: auto !important;
            text-align: left !important;
            margin: 0 !important;
          }
          footer > div:nth-child(3) > div {
            flex-basis: auto !important;
            margin-top: 0 !important;
            justify-content: flex-end !important;
            
            font-size: 1rem !important;
          }
        }
      `}</style>
    </footer>
  )
}

export default Footer