import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { addToCart } from '../../store/cartSlice';
import { setMessage } from '../../store/messageSlice';
import { RootState } from '../../store/store';

interface Review {
  id: string;
  userId: number;
  comment: string;
  productId: number;
}

interface Product {
  id: number;
  title: string;
  price: number;
  image: string;
  description?: string;
  category?: string;
  stock: number;
}

const ProductDetails = () => {
  const { id } = useParams<{ id: string }>();
  const [product, setProduct] = useState<Product | null>(null);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);
  const [newComment, setNewComment] = useState('');

  const dispatch = useDispatch();
  const currentUser = useSelector((state: RootState) => state.user.currentUser);

  const handleAddToCart = () => {
    if (product && product.stock > 0) {
      dispatch(addToCart({
        ...product,
        quantity: 1
      }));


      dispatch(setMessage({
        type: 'success',
        text: '✔️ המוצר נוסף לסל בהצלחה!'
      }));
    }
  };

  const fetchData = async () => {
    try {
      const productUrl = `http://localhost:3001/products/${id}`;
      const productReviewsUrl = `http://localhost:3001/reviews?productId=${id}`;

      const [productRes, productReviewsRes] = await Promise.all([
        axios.get<Product>(productUrl),
        axios.get<Review[]>(productReviewsUrl)
      ]);

      setProduct(productRes.data);
      setReviews(productReviewsRes.data);
    } catch (error) {
      console.error('❌ Failed to fetch product or reviews:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [id]);

  const getNextReviewId = async (): Promise<string> => {
    try {
      const res = await axios.get<Review[]>('http://localhost:3001/reviews');
      const allReviews = res.data;
      const maxId = allReviews.reduce((max, r) => {
        const parsed = parseInt(r.id, 10);
        return isNaN(parsed) ? max : Math.max(max, parsed);
      }, 0);
      return (maxId + 1).toString();
    } catch (error) {
      console.error('❌ Failed to fetch all reviews for ID generation:', error);
      return Date.now().toString();
    }
  };

  const handleAddReview = async () => {
    if (!currentUser || currentUser.isAdmin || !newComment.trim()) return;

    const newId = await getNextReviewId();

    try {
      const res = await axios.post('http://localhost:3001/reviews', {
        id: newId,
        userId: currentUser.id,
        productId: Number(id),
        comment: newComment.trim()
      });

      setReviews(prev => [...prev, res.data]);
      setNewComment('');
    } catch (error) {
      console.error('❌ Failed to add review:', error);
    }
  };

  const handleDeleteReview = async (reviewId: string) => {
    if (!currentUser || currentUser.isAdmin) return;

    try {
      await axios.delete(`http://localhost:3001/reviews/${reviewId}`);
      setReviews(prev => prev.filter(r => r.id !== reviewId));
    } catch (error) {
      console.error('❌ Failed to delete review:', error);
    }
  };

  if (loading) return <div className="text-center mt-5">טוען פרטי מוצר...</div>;
  if (!product) return <div className="alert alert-warning mt-5">המוצר לא נמצא.</div>;

  return (
    <div className="container my-5">
      <div className="row">
        <div className="col-md-5 text-center mb-4">
          {product.image ? (
            <img
              src={product.image}
              alt={product.title}
              className="img-fluid rounded shadow-sm"
              style={{ maxHeight: '400px', objectFit: 'cover' }}
            />
          ) : (
            <div className="text-muted">אין תמונה זמינה</div>
          )}
        </div>
        <div className="col-md-7">
          <h2 className="mb-3">{product.title}</h2>
          {product.description && <p>{product.description}</p>}
          <h4 className="text-success">מחיר: ₪{product.price.toFixed(2)}</h4>
          <p className={`mt-2 ${product.stock > 0 ? 'text-primary' : 'text-danger'}`}>
            {product.stock > 0
              ? `במלאי: ${product.stock} יחידות`
              : 'המוצר אזל מהמלאי'}
          </p>

          <button
            onClick={handleAddToCart}
            className="btn btn-primary mt-3"
            disabled={product.stock === 0}
          >
            הוסף לסל 🛒
          </button>

          <hr />
          <h3 className="mt-4">חוות דעת</h3>

          {currentUser && !currentUser.isAdmin && (
            <div className="mb-3">
              <textarea
                className="form-control mb-2"
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
                placeholder="כתוב חוות דעת..."
              />
              <button
                className="btn btn-success"
                onClick={handleAddReview}
              >
                שלח חוות דעת
              </button>
            </div>
          )}

          {reviews.length === 0 ? (
            <p className="text-muted">אין חוות דעת עבור מוצר זה.</p>
          ) : (
            <ul className="list-group">
              {reviews.map((review) => (
                <li key={review.id} className="list-group-item d-flex justify-content-between align-items-center">
                  <span>{review.comment}</span>
                  {currentUser && !currentUser.isAdmin && review.userId === currentUser.id && (
                    <button
                      className="btn btn-sm btn-danger"
                      onClick={() => handleDeleteReview(review.id)}
                    >
                      מחק
                    </button>
                  )}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
