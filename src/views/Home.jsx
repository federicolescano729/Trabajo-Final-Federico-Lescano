import { useEffect } from "react"

const Home = () => {
    const [products, setProducts] = useState([])

    const fetchingProducts = async () => {
        const response = await fetch("https://dummyjson.com/products", {method:"GET"})

        if (response.ok) {
            const data = await response.json()
            setProducts(data.products)
        } else {
            alert ("Error al consultar al backend")
        }
    }

    useEffect (() => {
        fetchingProducts()
    }, [])

    return (
        <>
        <h1>Mis Productos</h1>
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