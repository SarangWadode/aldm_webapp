import './App.css';
import Header from './components/Header';
import Footer from './components/Footer';
import Body from './components/Body';

function App() {
  return (
    <div style={styles.app}>
      <Header />
      <main style={styles.main}>
        <Body />
      </main>
      <Footer />
    </div>
  );
}

const styles = {
  app: {
    display: 'flex',
    flexDirection: 'column',
    minHeight: '100vh' 
  },
  main: {
    flex: 1,
    padding: '1rem'
  }
};

export default App;
