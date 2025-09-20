 // app/page.tsx
export default function Home() {
  return (
    <main style={{ display: "flex", flexDirection: "column", height: "100vh", margin: 0 }}>
      {/* Top Heading */}
      <header
        style={{
          width: "100%",
          padding: "20px",
          textAlign: "center",
          backgroundColor: "black",
          color: "white",
          fontSize: "2rem",
          fontWeight: "bold",
        }}
      >
        🍕 Shoaib Pizza Club Lalian
      </header>

      {/* Content Section Split */}
      <div style={{ display: "flex", flex: 1 }}>
        {/* Left Side - Yellow Theme */}
        <section
          style={{
            flex: 1,
            backgroundColor: "yellow",
            color: "black",
            padding: "40px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <h1 style={{ fontSize: "2rem", fontWeight: "bold" }}>Welcome to Pizza World</h1>
          <p style={{ fontSize: "1.2rem", marginTop: "10px", maxWidth: "400px", textAlign: "center" }}>
            Taste the best pizzas in town, baked with love and fresh ingredients. Perfect for family and friends!
          </p>
          <button
            style={{
              marginTop: "20px",
              padding: "12px 24px",
              backgroundColor: "black",
              color: "yellow",
              border: "none",
              borderRadius: "8px",
              cursor: "pointer",
              fontSize: "1rem",
            }}
          >
            Order Now
          </button>
        </section>

        {/* Right Side - Pink Theme */}
        <section
          style={{
            flex: 1,
            backgroundColor: "pink",
            color: "black",
            padding: "40px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <h2 style={{ fontSize: "1.8rem", fontWeight: "bold" }}>Our Pizza Specials</h2>

          {/* Pizza Templates */}
          <div
            style={{
              marginTop: "20px",
              display: "grid",
              gap: "15px",
              maxWidth: "400px",
              width: "100%",
            }}
          >
            <div
              style={{
                background: "white",
                padding: "15px",
                borderRadius: "10px",
                boxShadow: "0 2px 5px rgba(0,0,0,0.2)",
              }}
            >
              <h3 style={{ margin: 0 }}>🍕 Margherita</h3>
              <p style={{ marginTop: "5px" }}>Classic delight with mozzarella & tomato.</p>
            </div>

            <div
              style={{
                background: "white",
                padding: "15px",
                borderRadius: "10px",
                boxShadow: "0 2px 5px rgba(0,0,0,0.2)",
              }}
            >
              <h3 style={{ margin: 0 }}>🍕 Pepperoni</h3>
              <p style={{ marginTop: "5px" }}>Loaded with spicy pepperoni and cheese.</p>
            </div>

            <div
              style={{
                background: "white",
                padding: "15px",
                borderRadius: "10px",
                boxShadow: "0 2px 5px rgba(0,0,0,0.2)",
              }}
            >
              <h3 style={{ margin: 0 }}>🍕 Veggie Supreme</h3>
              <p style={{ marginTop: "5px" }}>Topped with fresh veggies & extra cheese.</p>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
