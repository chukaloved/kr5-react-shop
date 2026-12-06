// Главный компонент приложения

import './App.css';
import Footer from './components/Footer';
import Header from './components/Header';
import ProductList from './components/ProductList';
import { products } from './data/products';

function App() {
  return (
    <div className="app">
      <Header />

      <main className="app-main">
        <ProductList products={products} />
      </main>

      <Footer />
    </div>
  );
}

export default App;
