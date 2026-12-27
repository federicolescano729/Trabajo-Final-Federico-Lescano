import { useState, useEffect } from "react"
import { ProductCard } from "../components/ProductCard"

const Home = () => {
    const [products, setProducts] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState("")
    const [title, setTitle] = useState("")
    const [price, setPrice] = useState("")
    const [category, setCategory] = useState("")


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

    const handleSubmit = (e) => {
        e.preventDefault()
    

    if (!title || !price || !category) {
        alert("Completa todos los campos")
        return
    }

    const newProduct = {id: crypto.randomUUID(), title, price, category}
    setProducts([newProduct, ...products])

    setTitle("")
    setPrice("")
    setCategory("")
    }

    return (
        <>
        <h1>Mis Productos</h1>
        <form onSubmit={handleSubmit}>
            <input 
            type="text" 
            placeholder="Nombre" 
            value={title} 
            onChange={(e)=> setTitle(e.target.value)} 
            />

            <input 
            type="number" 
            placeholder="Precio" 
            value={price} 
            onChange={(e)=> setPrice(e.target.value)} 
            />

            <input 
            type="text" 
            placeholder="Categoria" 
            value={category} 
            onChange={(e)=> setCategory(e.target.value)} 
            />

            <button>Agregar</button>
        </form>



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