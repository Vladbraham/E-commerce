import "./Narbar.css"
import { Link, useNavigate } from "react-router-dom"
import React from "react"; //rfce
import { useCart } from "../CartContext/CartContext";
const Narbar = ({alternarBuscador}) => { 
  const {carrito}= useCart();
  const navigate =useNavigate();
  const totalProductos =  carrito.reduce((acc,producto)=>
  acc +producto.cantidad, 0)
  const handleHome=()=>{

    alternarBuscador();
    navigate("/")
  }
  return (
    <section className="header">
        <h1 className="logo"> TR <span>ENDY</span></h1>
        <nav className="narbar">
          <ul className="nav-links">
            <li>
              <Link to="/" onClick={() => alternarBuscador(false)}>Home</Link>
            </li>
          </ul>
        </nav>
        <div className="icons">
          <button className="search-button"
          onClick={handleHome}>
            <i className="fas fa-search"></i>
          </button>
          <Link to="/carrito" className="icon-button">
            <i className="fas fa-shopping-cart"></i>
            <span className="counter">
              {
                totalProductos
              }
            </span>
          </Link>
        </div>
    </section>
  );
}
export default Narbar;