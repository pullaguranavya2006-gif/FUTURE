function App() {
  return (
    <div
      style={{
        background: "#0f172a",
        color: "white",
        minHeight: "100vh",
        padding: "40px",
        fontFamily: "Arial",
      }}
    >
      <div style={{ textAlign: "center" }}>
        <h1 style={{ fontSize: "50px" }}>
          Hi, I'm Navya
        </h1>

        <p style={{ color: "#cbd5e1", fontSize: "22px" }}>
          Full Stack Web Development Intern
        </p>
      </div>

      <div
        style={{
          maxWidth: "900px",
          margin: "50px auto",
        }}
      >
        <h2>About Me</h2>

        <p style={{ lineHeight: "30px" }}>
          I am a Computer Science student interested in
          web development, programming, and software development.
        </p>

        <h2 style={{ marginTop: "40px" }}>
          Skills
        </h2>

        <div
          style={{
            display: "flex",
            gap: "15px",
            flexWrap: "wrap",
          }}
        >
          <div style={box}>HTML</div>
          <div style={box}>CSS</div>
          <div style={box}>JavaScript</div>
          <div style={box}>React</div>
          <div style={box}>GitHub</div>
        </div>

        <h2 style={{ marginTop: "40px" }}>
          Projects
        </h2>

        <div style={card}>
          <h3>Portfolio Website</h3>

          <p>
            Personal portfolio website built using React.
          </p>
        </div>

        <h2 style={{ marginTop: "40px" }}>
          Contact
        </h2>

        <p>Email: navya@example.com</p>
      </div>
    </div>
  )
}

const box = {
  background: "#1e293b",
  padding: "12px 20px",
  borderRadius: "10px",
}

const card = {
  background: "#1e293b",
  padding: "20px",
  borderRadius: "10px",
  marginTop: "20px",
}

export default App