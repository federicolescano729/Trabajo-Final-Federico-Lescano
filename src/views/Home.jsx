import { useState, useEffect } from "react"

const Home = () => {
    const [products, setProducts] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState("")

    const fetchingProducts = async () => {
        try {
        const response = await fetch("https://dummyjson.com/products", {method:"GET"})

        if (response.ok) {
            const data = await response.json()
            setProducts(data.products)
        } else {
            setError("Error al consultar al backend")
        }
    } catch {
        setError("No se pudo conectar, intentalo de nuevo")
    }

    setLoading(false)
    }


    useEffect (() => {
        fetchingProducts()
    }, [])

    return (
        <>
        <h1>Mis Productos</h1>
        {loading && <p>Cargando productos... </p>}
        {error && <p>{error} </p>}
        
        <section>
            {products.map((product)=> (
                <div key = {product.id}>
                    <img src = {product.thumbnail} alt={product.title} width="150" />
                    <h2>{product.title}</h2>
                    <p>Precio: ${product.price}</p>
                    <p>Categoria: {product.category}</p>
                </div>
            ))}
        </section>
        </>
    )
}

export {Home}