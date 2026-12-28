import { useState, useContext } from "react"
import { ProductCard } from "../components/ProductCard"
import { ProductContext } from "../context/ProductContext"

const Home = () => {
    const {products,setProducts, loading, error} = useContext(ProductContext)
    const [title, setTitle] = useState("")
    const [price, setPrice] = useState("")
    const [category, setCategory] = useState("")
    const [productToEdit, setProductToEdit] = useState ({})
    const [search, setSearch] = useState("")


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

    const handleDelete = (id) => {
        setProducts(products.filter((product)=> product.id !== id))

        if (productToEdit.id === id) {
            setTitle("")
            setPrice("")
            setCategory("")
            setProductToEdit({})
        }
    }

    const handleSubmit = (e) => {
        e.preventDefault()
    

    if (!title || !price || !category) {
        alert("Completa todos los campos")
        return
    }

    if (!productToEdit.id){
        const newProduct = {id: crypto.randomUUID(), title, price, category}
    setProducts([newProduct, ...products])
    } else {
        const editingProduct = {
            id: productToEdit.id , title , price , category , thumbnail: productToEdit.thumbnail
        }
        setProducts(products.map((product) => product.id === productToEdit.id ? editingProduct : product))
    }

    setTitle("")
    setPrice("")
    setCategory("")
    setProductToEdit({})
    }

    const handleEdit = (product) => {
        setProductToEdit(product)
        setTitle(product.title)
        setPrice(product.price)
        setCategory(product.category)
    }

    const filteredProducts = products.filter((product)=> product.title.toLowerCase().includes(search.toLowerCase()))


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

            <button>{productToEdit.id ? "Editar" : "Agregar"}</button>
        </form>

        <input
        type="search"
        placeholder="Buscar celulares..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        />
        <p>Total de productos: {filteredProducts.length}</p>

        {loading && <p>Cargando productos... </p>}
        {error && <p>{error} </p>}

        <section>

            {filteredProducts.map((product)=>(
                <ProductCard key={product.id} product={product} onDelete={handleDelete} onEdit={handleEdit} />
            ))}
        </section>
        </>
    )
}

export {Home}