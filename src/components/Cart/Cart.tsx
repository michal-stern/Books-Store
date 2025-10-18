import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { RootState } from "../../store/store";
import {removeFromCart,increaseQuantity,decreaseQuantity,clearCart,} from "../../store/cartSlice";

const Cart = () => {
  const items = useSelector((state: RootState) => state.cart.items);
  const dispatch = useDispatch();

  const handleRemove = (id: number) => {
    dispatch(removeFromCart(id));
  };

  const handleCheckout = () => {
    alert("🎉 ההזמנה התקבלה בהצלחה! תודה שקניתם אצלנו 🛍️");
    dispatch(clearCart());
  };

  if (items.length === 0) {
    return <div className="container mt-5 text-center">הסל ריק 🛒</div>;
  }

  return (
    <div className="container mt-5">
      <h2 className="mb-4">הסל שלי</h2>
      <ul className="list-group">
        {items.map((item) => (
          <li
            key={item.id}
            className="list-group-item d-flex justify-content-between align-items-center"
          >
            <div className="d-flex align-items-center">
              <img
                src={item.image}
                alt={item.title}
                style={{ width: 50, marginRight: 10 }}
              />
              <span>{item.title}</span>
              <div className="ms-3 d-flex align-items-center">
                <button
                  className="btn btn-outline-secondary btn-sm"
                  onClick={() => dispatch(decreaseQuantity(item.id))}
                >
                  -
                </button>
                <span className="mx-2">{item.quantity}</span>
                <button
                  className="btn btn-outline-secondary btn-sm"
                  onClick={() => dispatch(increaseQuantity(item.id))}
                >
                  +
                </button>
              </div>
            </div>
            <div>
              ₪{(item.price * item.quantity).toFixed(2)}
              <button
                className="btn btn-danger btn-sm ms-3"
                onClick={() => handleRemove(item.id)}
              >
                הסר
              </button>
            </div>
          </li>
        ))}
      </ul>

      <div className="mt-4 d-flex justify-content-between align-items-center">
        <h4>
          סה"כ: ₪
          {items
            .reduce((total, item) => total + item.price * item.quantity, 0)
            .toFixed(2)}
        </h4>
        <button className="btn btn-success" onClick={handleCheckout}>
          לתשלום 💳
        </button>
      </div>
    </div>
  );
};

export default Cart;
