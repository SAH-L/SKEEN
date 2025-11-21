import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Header } from './components/Header';
import { HomePage } from './pages/HomePage';
import { SkinScanPage } from './pages/SkinScanPage';
import { ResultsPage } from './pages/ResultsPage';
import { ShopPage } from './pages/ShopPage';

export default function App() {
  return (
    <Router>
      <div className="min-h-screen">
        <Header />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/scan" element={<SkinScanPage />} />
          <Route path="/results" element={<ResultsPage />} />
          <Route path="/shop" element={<ShopPage />} />
          <Route path="*" element={<HomePage />} />
        </Routes>
      </div>
    </Router>
  );
}