import React, { FC, useEffect, useState, useMemo } from 'react';
import axios from 'axios';
import ProductItem from '../ProductItem/ProductItem';
import { Product } from '../../models/product.model';
import { useSelector } from 'react-redux';
import type { RootState } from '../../store/store';

const PRODUCTS_PER_PAGE = 20;

const ProductsPage: FC = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchName, setSearchName] = useState('');
  const [sortBy, setSortBy] = useState('');
  const [currentPage, setCurrentPage] = useState(1);

  const user = useSelector((state: RootState) => state.user.currentUser);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const response = await axios.get<Product[]>('http://localhost:3001/products');
      setProducts(response.data);
    } catch (error) {
      console.error('שגיאה בטעינת המוצרים:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  // שימוש ב־useMemo כדי לחשב רק כשהתלויות משתנות
  const filteredProducts = useMemo(() => {
    let filtered = [...products];

    if (searchName.trim()) {
      filtered = filtered.filter(p =>
        p.title.toLowerCase().includes(searchName.toLowerCase())
      );
    }

    if (sortBy === 'priceAsc') {
      filtered.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'priceDesc') {
      filtered.sort((a, b) => b.price - a.price);
    }

    return filtered;
  }, [products, searchName, sortBy]);


  useEffect(() => {
    setCurrentPage(1);
  }, [filteredProducts]);


  const totalPages = useMemo(() => {
    return Math.ceil(filteredProducts.length / PRODUCTS_PER_PAGE);
  }, [filteredProducts]);


  const currentProducts = useMemo(() => {
    const startIndex = (currentPage - 1) * PRODUCTS_PER_PAGE;
    return filteredProducts.slice(startIndex, startIndex + PRODUCTS_PER_PAGE);
  }, [filteredProducts, currentPage]);

  const handleDeleteProduct = async (id: number) => {
    try {
      await axios.delete(`http://localhost:3001/products/${id}`);
      const updated = products.filter(p => p.id !== id);
      setProducts(updated);
    } catch (error) {
      console.error('שגיאה במחיקת מוצר:', error);
    }
  };

  return (
    <div className="container my-5">
      <h2 className="mb-4 text-center">רשימת מוצרים</h2>

      <div className="row mb-4 g-3 justify-content-center">
        <div className="col-sm-6 col-md-4">
          <input
            type="text"
            className="form-control"
            placeholder="חיפוש לפי שם"
            value={searchName}
            onChange={(e) => setSearchName(e.target.value)}
          />
        </div>
        <div className="col-sm-4 col-md-3">
          <select
            className="form-select"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
          >
            <option value="">ללא מיון</option>
            <option value="priceAsc">מחיר - מהזול ליקר</option>
            <option value="priceDesc">מחיר - מהיקר לזול</option>
          </select>
        </div>
      </div>

      {loading ? (
        <div className="text-center">טוען מוצרים...</div>
      ) : (
        <>
          <div className="row row-cols-1 row-cols-md-3 g-4">
            {currentProducts.map((product) => (
              <div key={product.id} className="col">
                <ProductItem
                  {...product}
                  isAdmin={user?.isAdmin ?? false}
                  onDelete={handleDeleteProduct}
                />
              </div>
            ))}
          </div>

         
          <div className="d-flex justify-content-center mt-4">
            <nav>
              <ul className="pagination">
                <li className={`page-item ${currentPage === 1 ? 'disabled' : ''}`}>
                  <button
                    className="page-link"
                    onClick={() => setCurrentPage(p => p - 1)}
                    disabled={currentPage === 1}
                  >
                    הקודם
                  </button>
                </li>

                {Array.from({ length: totalPages }, (_, i) => (
                  <li key={i + 1} className={`page-item ${currentPage === i + 1 ? 'active' : ''}`}>
                    <button className="page-link" onClick={() => setCurrentPage(i + 1)}>
                      {i + 1}
                    </button>
                  </li>
                ))}

                <li className={`page-item ${currentPage === totalPages ? 'disabled' : ''}`}>
                  <button
                    className="page-link"
                    onClick={() => setCurrentPage(p => p + 1)}
                    disabled={currentPage === totalPages}
                  >
                    הבא
                  </button>
                </li>
              </ul>
            </nav>
          </div>
        </>
      )}
    </div>
  );
};

export default ProductsPage;
