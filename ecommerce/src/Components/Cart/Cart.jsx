import { useCart } from "../CartContext/CartContext";
import "./Cart.css";

const Cart = () => {
  const { carrito, actualizarCantidad, eliminarProducto } = useCart();
  const costoEnvio=10;
  const subTotal = Array.isArray(carrito)
  ? carrito.reduce((acc, producto) => acc + producto.precio * producto.cantidad, 0)
  : 0;

  const total=subTotal +costoEnvio
  const handleAumentarCantidad = (productoId) => {
    actualizarCantidad(productoId, 1)

  }
  const handleDisminuirCantidad = (productoId) => {
    const producto = carrito.find((item) => item.id === productoId)
    if (producto.cantidad > 1) {
      actualizarCantidad(productoId, -1)
    }

  }



  return (
    <div className="cart-container">
      <h2>TÚ <span>CARRITO</span></h2>
      {
        carrito.length === 0 ? (
          <p>Tu carrito está vacío</p>
        ) : (
          <>
            <div className="cart-header">
              <p>Producto</p>
              <p>Precio</p>
              <p>Cantidad</p>
              <p>Total</p>
              <p>Acción</p>
            </div>
            <ul className="cart-items">
              {
                carrito.map((producto) => (
                 
                  <li className="cart-item" key={producto.id}>
                    <div className="product-info">
                      <img src={producto.image || "http://via.placeholder.com/150"} alt={producto.nombre} className="product-images" />
                      <span>{producto.nombre}</span>

                    </div>
                    <p>${producto.precio.toFixed(2)}</p>
                    <div className="quantity-controls">
                      <button className="quantity-btn"
                        onClick={() => handleDisminuirCantidad(producto.id)}
                      >
                        -
                      </button>
                      <input
                        type="number"
                        className="quantity-input"
                        readOnly
                        value={producto.cantidad}
                      />
                      <button className="quantity-btn"
                        onClick={() => handleAumentarCantidad(producto.id)}>
                        +
                      </button>
                    </div>
                    <p>${(producto.precio * producto.cantidad).toFixed(2)}</p>
                    
                    <button className="delete-btn"
                    onClick={()=>eliminarProducto(producto.id)}>
                      <i className="fas fa-trash"></i>
                    </button>
                  </li>
                ))
              }
            </ul>
          </>
        )
      }
      <div className="cart-summary">
      <h2>TÚ <span>CARRITO</span></h2>
        <p>Total parcial: <span> ${subTotal.toFixed(2)}</span></p>
        <p>Tarifa de envio: <span>${costoEnvio.toFixed(2)}</span></p>
        <p className="total">Total: <span>${total.toFixed(2)}</span></p>
        <button className="checkout-btn"> Pagar</button>
      </div>
    </div>
  );
};

export default Cart;
