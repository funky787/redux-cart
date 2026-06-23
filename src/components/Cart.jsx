import { useDispatch, useSelector } from "react-redux";

import {
  increment,
  decrement,
  addItem,
} from "../store/cartSlice";

function Cart() {
  const products = useSelector(
    state => state.cart
  );

  const dispatch = useDispatch();

  const addProduct = () => {
    const title = prompt(
      "Введите название товара"
    );

    if (!title) return;

    dispatch(addItem(title));
  };

  return (
    <div className="cart">
      <button
        className="add-btn"
        onClick={addProduct}
      >
        Добавить товар
      </button>

      {products.map(product => (
        <div
          key={product.id}
          className="item"
        >
          <span>{product.title}</span>

          <div className="controls">
            <button
              onClick={() =>
                dispatch(
                  increment(product.id)
                )
              }
            >
              +
            </button>

            <span>{product.count}</span>

            <button
              onClick={() =>
                dispatch(
                  decrement(product.id)
                )
              }
            >
              -
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

export default Cart;