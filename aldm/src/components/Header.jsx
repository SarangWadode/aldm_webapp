import React from 'react';

function Header() {
  return (
    <header style={styles.header}>
      <h1 style={styles.title}>aLDM</h1>
      <nav>
        <a href="/" style={styles.link}>Home</a>
        <a href="/about" style={styles.link}>About</a>
        <a href="/contact" style={styles.link}>Contact</a>
      </nav>
    </header>
  );
}

const styles = {
  header: {
    backgroundColor: '#282c34',
    padding: '1rem',
    color: 'white',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center'
  },
  title: {
    margin: 0,
    fontSize: '1.5rem'
  },
  link: {
    color: 'white',
    marginLeft: '1rem',
    textDecoration: 'none'
  }
};

export default Header;
