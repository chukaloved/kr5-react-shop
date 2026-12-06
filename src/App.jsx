// Главный компонент приложения

import './App.css';
import Footer from './components/Footer';
import Header from './components/Header';
import CatalogPage from './pages/CatalogPage';

function App() {
  return (
    <div className="app">
      <Header />

      <main className="app-main">
        <CatalogPage />
      </main>

      <Footer />
    </div>
  );
}

export default App;
