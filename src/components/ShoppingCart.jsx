import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { increase, decrease, removeItem } from '../redux/cartSlice';
import { Link } from 'react-router-dom';

const ShoppingCart = () => {
  const items = useSelector(state => state.cart.items);
  const totalPrice = useSelector(state => state.cart.totalPrice);
  const dispatch = useDispatch();

  return (
    <div>
      <h2>Shopping Cart</h2>
      {items.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <div>
          {items.map(item => (
            <div key={item.id} className="cart-item">
              <img src={item.thumbnail} alt={item.name} />
              <h4>{item.name}</h4>
              <p>${item.price}</p>
              <p>Quantity: {item.quantity}</p>
              <button onClick={() => dispatch(increase(item.id))}>+</button>
              <button onClick={() => dispatch(decrease(item.id))}>-</button>
              <button onClick={() => dispatch(removeItem(item.id))}>Delete</button>
            </div>
          ))}
          <h3>Total Price: ${totalPrice}</h3>
          <button onClick={() => alert('Coming Soon')}>Checkout</button>
          <Link to="/products">
            <button>Continue Shopping</button>
          </Link>
        </div>
      )}
    </div>
  );
};

export default ShoppingCart;
