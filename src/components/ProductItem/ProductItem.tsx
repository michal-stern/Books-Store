import React, { FC } from 'react';
import { useNavigate } from 'react-router-dom';
import { Product } from '../../models/product.model';

interface ProductItemProps extends Product {
  isAdmin: boolean;
  onDelete: (id: number) => void;
}

const ProductItem: FC<ProductItemProps> = ({ id, title, price, image, isAdmin, onDelete }) => {
  const navigate = useNavigate();

  const handleClick = () => {
    console.log('Navigating to product id:', id);
    navigate(`/products/${id}`);
  };

  const handleDelete = (e: React.MouseEvent) => {
    e.stopPropagation(); 
    console.log('Delete clicked for product id:', id);
    if (window.confirm("האם אתה בטוח שברצונך למחוק מוצר זה?")) {
      onDelete(id);
    }
  };

  return (
    <div
      className="card h-100 shadow-sm"
      style={{ cursor: 'pointer' }}
      onClick={handleClick}
    >
      <img
        src={image}
        alt={title}
        className="card-img-top"
        style={{
          width: '100px',
          height: '100px',
          objectFit: 'contain',
          margin: '10px auto 0 auto'
        }}
      />
      <div className="card-body d-flex flex-column">
        <h5 className="card-title text-center" style={{ fontSize: '1.25rem' }}>{title}</h5>
        <p className="card-text mt-auto fw-bold text-primary text-center" style={{ fontSize: '1.15rem' }}>
          ₪{price.toFixed(2)}
        </p>
        {isAdmin && (
          <button
            className="btn btn-danger mt-2"
            onClick={handleDelete}
          >
            מחק מוצר
          </button>
        )}
      </div>
    </div>
  );
};

export default ProductItem;
