// Главный компонент приложения

import './App.css';
import Footer from './components/Footer';
import Header from './components/Header';
import CatalogPage from './pages/CatalogPage';
import OrderPage from './pages/OrderPage';

function App() {
  return (
    <div className="app">
      <Header />

      <main className="app-main app-main--stack">
        <CatalogPage />
        <OrderPage />
      </main>

      <Footer />
    </div>
  );
}

export default App;
