import "./ProductList.css";

import {  useEffect, useState } from "react"
import { useNavigate } from "react-router-dom";

const ProductList = ({buscarTermino}) => {
    /*creamos contante donde almacenaremos los datos de la api*/
    const [productos, setProductos] = useState([]);
    const [error, setError] = useState(null);
    const [orden, setOrden] = useState("Lo mas Nuevo");
    const [filtros, setFiltros] = useState({
        categorias: [],
        tipos: []
    });
    const navigate = useNavigate();

    useEffect(() => {
        const fetchProductos = async () => {
            try {
                const response = await fetch("https://api-ten-jet.vercel.app/products");
                if (!response.ok) {
                    throw new Error("Network response was not ok");
                }
                const data = await response.json();
                setProductos(data);
            } catch (error) {
                setError("Error al cargar los productos");
                console.error("Error fetching products:", error);
            }
        }
        fetchProductos();
    }, []);

    const toggleFiltros = (tipoFiltro, valor) => {
        setFiltros((prev) => ({
            ...prev,    
            [tipoFiltro]: prev[tipoFiltro].includes(valor)
                ? prev[tipoFiltro].filter((item) => item !== valor)
                : [...prev[tipoFiltro], valor],
        }))
    }

   const normalizarTexto = (texto) => {
    if (typeof texto !== "string") return "";
    return texto
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "");
}

    const productosFiltrados = productos.filter((producto) => { 
        const matchCategoria = filtros.categorias.length === 0 || filtros.categorias.includes(producto.categoria);
        const matchTipo = filtros.tipos.length === 0 || filtros.tipos.includes(producto.tipo);
        const matchBuscar =!buscarTermino || normalizarTexto(producto.nombre).includes(normalizarTexto(buscarTermino))||
        normalizarTexto(producto.description).includes(normalizarTexto(buscarTermino));
        return matchCategoria && matchTipo && matchBuscar;
    });

    const handleOrdenChange = (event) => {
        setOrden(event.target.value);
    }
    const productosOrdenados = [...productosFiltrados].sort((a, b) => {
        if (orden === "Precio: Menor a Mayor") {
            return a.precio - b.precio;
        }  if (orden === "Precio: Mayor a Menor") {
            return b.precio - a.precio;
        } 
            return 0; // No cambiar el orden para "Lo mas Nuevo"    
    });

    const handleImageClick = (id) => {
        navigate(`/producto/${id}`);
    }
    return (
        <section className="main-content">
            <aside className="filters">
                <h2>Filtros</h2>
                <div className="filters-category">
                    <div className="filter-category">
                        <h3>Categorias</h3>
                        <label>
                            <input type="checkbox" value="Hombres" 
                            onChange={() => toggleFiltros("categorias", "Hombres")} />
                            <span>Hombres</span>
                        </label>
                        <label>
                            <input type="checkbox" value="Mujeres" 
                            onChange={() => toggleFiltros("categorias", "Mujeres")}/>
                            <span>Mujeres</span>
                        </label>
                        <label>
                            <input type="checkbox" value="Niños" 
                            onChange={() => toggleFiltros("categorias", "Niños")}/>
                            <span>Niños</span>
                        </label>
                    </div>
                    <div className="filter-category">
                        <h3>Tipo de Ropa</h3>
                        <label>
                            <input type="checkbox" value="Abrigos" 
                            onChange={() => toggleFiltros("tipos", "Abrigos")} />
                            <span>Abrigos</span>
                        </label>
                        <label>
                            <input type="checkbox" value="Interior"
                            onChange={() => toggleFiltros("tipos", "Interior")} />
                            <span>Ropa interior</span>
                        </label>
                        <label>
                            <input type="checkbox" value="Calzado" 
                            onChange={() => toggleFiltros("tipos", "Calzado")} />
                            <span>Calzado</span>
                        </label>
                    </div>
                </div>
            </aside>
            <main className="collections">
                <div className="options">
                    <h2>Todas las colecciones</h2>
                    <div className="sort-options">
                        <label>
                            Ordernar por:
                            <select onChange={ handleOrdenChange} value={orden} className="sort-select">
                                <option>Lo mas Nuevo</option>
                                <option>Precio: Menor a Mayor</option>
                                <option>Precio: Mayor a Menor</option>
                            </select>
                        </label>
                    </div>
                </div>

                <div className="products">
                    {error ? (
                        <p className="error-message">{error}</p>
                    ) : productosFiltrados.length > 0 ? (
                        productosOrdenados.map((producto) => (
                            <div key={producto.id} className="product-card">
                                <img
                                    src={producto.image}
                                    alt={producto.name}
                                    className="product-image"
                                    onClick={() => handleImageClick(producto.id)}
                                />
                                <h3>{producto.nombre}</h3>
                                <p>{producto.precio}</p>
                            </div>
                        ))
                    ):(
                        <p className="no-results">
                            No hay productos que coincidan con los filtros aplicados.
                        </p>  

                    ) } 
                </div>

            </main>
        </section>
    )
}

export default ProductList;