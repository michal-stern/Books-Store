import React, { lazy, Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import LoginForm from './components/LoginForm/LoginForm';
import RegisterForm from './components/RegisterForm/RegisterForm';
import HomePage from './components/HomePage/HomePage';
import ProductsPage from './components/ProductsPage/ProductsPage';
import ProfilePage from './components/ProfilePage/ProfilePage';
import ProductDetails from './components/ProductDetails/ProductDetails';
import NavbarComponent from './components/NavbarComponent/NavbarComponent';
import Cart from './components/Cart/Cart';
import SystemMessageToast from './components/SystemMessageToast/SystemMessageToast';

// טעינה עצלה
const AddProductForm = lazy(() => import('./components/AddProductForm/AddProductForm'));

function App() {
  return (
    <Router>
      <NavbarComponent />
      <div style={{ paddingTop: '70px' }}>
        <SystemMessageToast />
        <Suspense fallback={<div className="text-center mt-5">🔄 טוען עמוד...</div>}>
          <Routes>
            <Route path="/" element={<LoginForm />} />
            <Route path="/register" element={<RegisterForm />} />
            <Route path="/home" element={<HomePage />} />
            <Route path="/products" element={<ProductsPage />} />
            <Route path="/profile" element={<ProfilePage />} />
            <Route path="/products/:id" element={<ProductDetails />} />
            <Route path="/add-product" element={<AddProductForm />} />
            <Route path="/cart" element={<Cart />} />
          </Routes>
        </Suspense>
      </div>
    </Router>
  );
}

export default App;
