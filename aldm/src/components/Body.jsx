function Body() {

  return (
    <div style={styles.container}>
      {/* Sidebar */}
      <aside style={styles.sidebar}>
        <h3>Contents</h3>
        <nav>
          <ul style={styles.navList}>
            <li><a href="#home" style={styles.link}>Tables</a></li>
            <li><a href="#services" style={styles.link}>Extracts</a></li>
            <li><a href="#contact" style={styles.link}>Reports</a></li>
          </ul>
        </nav>
        {/* <img 
          src="https://via.placeholder.com/150" 
          alt="Sample" 
          style={{ width: '100%', marginTop: '1rem', borderRadius: '8px' }}
        /> */}
      </aside>

      {/* Main content */}
      <section style={styles.mainContent}>
        <h2>Amdocs Logical Data Model</h2>

        {/* Cards */}
        <div style={styles.cardsContainer}>
          <div style={styles.card}>
            <h4>aLDM Tables</h4>
            <p>This is the first card with some example tables.</p>
            <button style={styles.button}>Next ..</button>
          </div>
          <div style={styles.card}>
            <h4>Extracts</h4>
            <p>This is the second card with some example extracts.</p>
            <button style={styles.button}>Next ..</button>
          </div>
        </div>

 
      </section>
    </div>
  );
}

const styles = {
  container: {
    display: 'flex',
    gap: '2rem',
    padding: '1rem',
    maxWidth: '1000px',
    margin: '0 auto',
  },
  sidebar: {
    flex: '1',
    backgroundColor: '#f5f5f5',
    padding: '1rem',
    borderRadius: '8px',
    boxShadow: '0 0 6px rgba(0,0,0,0.1)'
  },
  navList: {
    listStyleType: 'none',
    paddingLeft: 0
  },
  link: {
    textDecoration: 'none',
    color: '#333',
    display: 'block',
    marginBottom: '0.5rem',
    fontWeight: '500'
  },
  mainContent: {
    flex: '3',
  },
  card: {
    flex: '1',
    padding: '1rem',
    border: '1px solid #ddd',
    borderRadius: '8px',
    boxShadow: '0 2px 6px rgba(0,0,0,0.1)',
  },
  button: {
    marginTop: '1rem',
    padding: '0.5rem 1rem',
    backgroundColor: '#007bff',
    border: 'none',
    color: 'white',
    borderRadius: '4px',
    cursor: 'pointer'
  }
};

export default Body;
