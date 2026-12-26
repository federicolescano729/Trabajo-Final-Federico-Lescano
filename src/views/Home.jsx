import { useState, useEffect } from "react"
import { ProductCard } from "../components/ProductCard"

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

    const handleDelete = (id) => {
        setProducts(products.filter((product)=> product.id !== id))
    }

    return (
        <>
        <h1>Mis Productos</h1>
        {loading && <p>Cargando productos... </p>}
        {error && <p>{error} </p>}

        <section>

            {products.map((product)=>(
                <ProductCard key={product.id} product={product} onDelete={handleDelete} />
            ))}
        </section>
        </>
    )
}

export {Home}