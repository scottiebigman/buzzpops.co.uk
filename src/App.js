import React from "react";

export default function BuzzPopsLandingPage() {
  const images = {
    hero:
      "https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?auto=format&fit=crop&w=1400&q=70",
  
    product:
      "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=1400&q=70",
  
    party:
      "https://images.unsplash.com/photo-1505236858219-8359eb29e329?auto=format&fit=crop&w=1400&q=70",
  };
  const flavours = [
    {
      name: "STRAWBERRY KIWI DAIQUIRI",
      colour: "#ff2f92",
      description:
        "Sweet strawberry & kiwi swirl with a splash of lime and a shimmer of sparkle.",
    },
    {
      name: "WATERMELON LIME VODKA",
      colour: "#9dff00",
      description: "Crisp vodka with juicy watermelon & zesty lime swirl.",
    },
    {
      name: "TROPICAL SUNSET RUM",
      colour: "#ff9800",
      description: "Rum blended with mango, pineapple & passionfruit swirl.",
    },
    {
      name: "MOJITO SWIRL",
      colour: "#b7ff00",
      description: "White rum with lime, mint & a touch of coconut swirl.",
    },
  ];

  const styles = {
    page: {
      background: "#050505",
      color: "#fff",
      minHeight: "100vh",
      fontFamily: "Arial, sans-serif",
    },
    nav: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      padding: "20px 40px",
      borderBottom: "1px solid #222",
      flexWrap: "wrap",
      background: "#050505",
    },
    logo: {
      fontSize: "46px",
      fontWeight: "900",
      fontStyle: "italic",
      color: "#fff",
      lineHeight: "0.9",
    },
    hero: {
      minHeight: "680px",
      display: "grid",
      gridTemplateColumns: "1fr 1.1fr",
      alignItems: "center",
      gap: "30px",
      padding: "70px 6vw",
      backgroundImage: `linear-gradient(90deg, rgba(0,0,0,.95) 0%, rgba(0,0,0,.75) 42%, rgba(0,0,0,.2) 100%), url(${images.hero})`,
      backgroundSize: "cover",
      backgroundPosition: "center",
      borderBottom: "3px solid #ff2f92",
    },
    title: {
      fontSize: "clamp(54px, 8vw, 100px)",
      lineHeight: "0.9",
      fontWeight: "900",
      fontStyle: "italic",
      marginBottom: "25px",
      textShadow: "0 0 18px rgba(0,0,0,.8)",
    },
    button: {
      display: "inline-block",
      padding: "14px 28px",
      marginRight: "15px",
      border: "2px solid #ff2f92",
      color: "#ff2f92",
      textDecoration: "none",
      fontWeight: "bold",
      marginTop: "20px",
      boxShadow: "0 0 18px rgba(255,47,146,.4)",
    },
    launchBox: {
      background: "#b7ff00",
      color: "#000",
      display: "inline-block",
      padding: "15px 35px",
      fontSize: "40px",
      fontWeight: "900",
      fontStyle: "italic",
      marginTop: "35px",
      transform: "rotate(-3deg)",
      boxShadow: "0 0 25px rgba(183,255,0,.45)",
    },
    sectionTitle: {
      textAlign: "center",
      fontSize: "clamp(42px, 6vw, 66px)",
      fontWeight: "900",
      fontStyle: "italic",
      marginBottom: "40px",
    },
    flavourGrid: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
      gap: "25px",
      padding: "0 30px 60px",
    },
    flavourCard: {
      background: "#0d0d0d",
      border: "1px solid #222",
      padding: "25px",
      textAlign: "center",
      boxShadow: "0 0 20px rgba(255,47,146,.15)",
    },
    lolly: {
      width: "90px",
      height: "180px",
      borderRadius: "40px 40px 18px 18px",
      margin: "0 auto 60px",
      position: "relative",
      boxShadow: "0 0 25px rgba(255,255,255,.25)",
    },
    imagePanel: {
      minHeight: "300px",
      borderRadius: "26px",
      backgroundSize: "cover",
      backgroundPosition: "center",
      border: "2px solid rgba(255,47,146,.65)",
      boxShadow: "0 0 35px rgba(255,47,146,.3)",
    },
    footer: {
      padding: "50px 30px",
      borderTop: "1px solid #222",
      textAlign: "center",
      marginTop: "60px",
    },
  };

  return (
    <div style={styles.page}>
      <nav style={styles.nav}>
        <div style={styles.logo}>
          BUZZ
          <div style={{ color: "#9dff00" }}>POPS</div>
        </div>

        <div
          style={{
            display: "flex",
            gap: "25px",
            fontWeight: "bold",
            flexWrap: "wrap",
          }}
        >
          <span>HOME</span>
          <span>OUR LOLLIES</span>
          <span>EVENTS</span>
          <span>CONTACT</span>
          <a
            href="https://instagram.com/buzzpopsuk"
            target="_blank"
            rel="noreferrer"
            style={{ color: "#ff2f92", textDecoration: "none" }}
          >
            INSTAGRAM
          </a>
        </div>
      </nav>

      <section style={styles.hero}>
        <div>
          <h1 style={styles.title}>
            COCKTAILS.
            <br />
            <span style={{ color: "#9dff00" }}>FROZEN.</span>
            <br />
            <span style={{ color: "#ff2f92" }}>UNFORGETTABLE.</span>
          </h1>

          <p
            style={{
              fontSize: "22px",
              lineHeight: "1.6",
              color: "#eee",
              maxWidth: "520px",
            }}
          >
            Premium alcohol infused ice lollies made to chill, made to thrill.
          </p>

          <div style={styles.launchBox}>LAUNCHING SOON</div>

          <div>
            <a href="#signup" style={styles.button}>
              GET THE BUZZ
            </a>
            <a href="#lollies" style={styles.button}>
              VIEW LOLLIES
            </a>
          </div>
        </div>

        <div
          style={{
            ...styles.imagePanel,
            backgroundImage: `linear-gradient(rgba(0,0,0,.15), rgba(0,0,0,.25)), url(${images.party})`,
          }}
        />
      </section>

      <section id="lollies" style={{ padding: "65px 0 20px" }}>
        <h2 style={styles.sectionTitle}>
          EXPLORE OUR{" "}
          <span style={{ color: "#ff2f92" }}>COCKTAIL LOLLIES</span>
        </h2>

        <div style={styles.flavourGrid}>
          {flavours.map((flavour, index) => (
            <div key={index} style={styles.flavourCard}>
              <div
                style={{
                  ...styles.lolly,
                  background: `linear-gradient(145deg, ${flavour.colour}, #ffffff, ${flavour.colour})`,
                }}
              >
                <div
                  style={{
                    position: "absolute",
                    bottom: "-55px",
                    left: "50%",
                    transform: "translateX(-50%)",
                    width: "24px",
                    height: "60px",
                    background: "#d9985b",
                    borderRadius: "10px",
                  }}
                />
              </div>

              <h3
                style={{
                  color: flavour.colour,
                  fontSize: "28px",
                  lineHeight: "1.1",
                }}
              >
                {flavour.name}
              </h3>

              <p style={{ color: "#ccc", lineHeight: "1.6" }}>
                {flavour.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(280px,1fr))",
          borderTop: "2px solid #ff2f92",
          borderBottom: "2px solid #ff2f92",
        }}
      >
        {[
          ["CHILL.", "#ff2f92", images.hero],
          ["SWIRL.", "#9dff00", images.product],
          ["ENJOY.", "#ff9800", images.party],
        ].map((item, index) => (
          <div
            key={index}
            style={{
              minHeight: "280px",
              padding: "35px",
              backgroundImage: `linear-gradient(rgba(0,0,0,.25), rgba(0,0,0,.75)), url(${item[2]})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
              display: "flex",
              flexDirection: "column",
              justifyContent: "flex-end",
            }}
          >
            <h2
              style={{
                color: item[1],
                fontSize: "60px",
                fontWeight: "900",
                fontStyle: "italic",
              }}
            >
              {item[0]}
            </h2>
            <p style={{ color: "#eee", lineHeight: "1.6" }}>
              Premium frozen cocktail vibes for parties, beach days and
              unforgettable nights.
            </p>
          </div>
        ))}
      </section>

      <section
        style={{
          padding: "70px 6vw",
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "35px",
          alignItems: "center",
        }}
      >
        <div
          style={{
            ...styles.imagePanel,
            minHeight: "420px",
            backgroundImage: `linear-gradient(rgba(0,0,0,.1), rgba(0,0,0,.25)), url(${images.product})`,
          }}
        />

        <div>
          <p style={{ color: "#9dff00", fontWeight: "900" }}>
            BOLD. FRESH. DELICIOUS.
          </p>
          <h2
            style={{
              fontSize: "clamp(42px, 6vw, 70px)",
              lineHeight: "1",
              fontStyle: "italic",
            }}
          >
            MADE TO CHILL.
            <br />
            <span style={{ color: "#ff2f92" }}>MADE TO THRILL.</span>
          </h2>
          <p style={{ color: "#ddd", fontSize: "18px", lineHeight: "1.6" }}>
            Buzz Pops are premium frozen cocktail lollies crafted with real
            fruit, premium spirits and bold flavours. Perfect for parties,
            festivals, beach days and every unforgettable moment.
          </p>
        </div>
      </section>

      <section
        id="signup"
        style={{
          margin: "50px 30px",
          border: "2px solid #ff2f92",
          padding: "35px",
          borderRadius: "25px",
          textAlign: "center",
          boxShadow: "0 0 30px rgba(255,47,146,.3)",
        }}
      >
        <h2
          style={{
            color: "#ff2f92",
            fontSize: "clamp(38px, 6vw, 55px)",
            fontStyle: "italic",
          }}
        >
          BE THE FIRST TO GET THE BUZZ!
        </h2>

        <p style={{ color: "#ddd", marginBottom: "25px" }}>
          Exclusive drops. Early access. New flavours.
        </p>

        <input
          placeholder="Enter your email"
          style={{
            padding: "15px",
            width: "300px",
            maxWidth: "90%",
            border: "1px solid #ff2f92",
            background: "#050505",
            color: "#fff",
          }}
        />

        <button
          style={{
            padding: "15px 25px",
            background: "#ff2f92",
            color: "#fff",
            border: "none",
            marginLeft: "10px",
            fontWeight: "bold",
          }}
        >
          NOTIFY ME
        </button>
      </section>

      <footer style={styles.footer}>
        <div
          style={{
            fontSize: "50px",
            fontWeight: "900",
            fontStyle: "italic",
          }}
        >
          BUZZ <span style={{ color: "#9dff00" }}>POPS</span>
        </div>

        <div style={{ marginTop: "25px" }}>
          <a
            href="https://instagram.com/buzzpopsuk"
            target="_blank"
            rel="noreferrer"
            style={{
              color: "#ff2f92",
              textDecoration: "none",
              fontWeight: "bold",
              fontSize: "22px",
            }}
          >
            📸 Instagram
          </a>
        </div>

        <p style={{ color: "#888", marginTop: "20px" }}>
          © 2026 Buzz Pops. All rights reserved.
        </p>
      </footer>

      <style>{`
        @media (max-width: 850px) {
          section {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  );
}