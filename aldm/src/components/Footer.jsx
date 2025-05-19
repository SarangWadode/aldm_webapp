import React from 'react';

function Footer() {
  return (
    <footer style={styles.footer}>
      <p>@sarangwadode. All rights reserved.</p>
    </footer>
  );
}

const styles = {
  footer: {
    backgroundColor: '#282c34',
    color: 'white',
    textAlign: 'center',
    padding: '1rem',
    position: 'relative',
    bottom: 0,
    width: '100%'
  }
};

export default Footer;
