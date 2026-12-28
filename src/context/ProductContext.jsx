import {createContext, useState, useEffect} from "react"


const ProductContext = createContext()

const ProductProvider = ({children}) => {
    const [products, setProducts] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState("")

    const fetchingProducts = async () => {
        try {
            const response = await fetch ("https://dummyjson.com/products/category/smartphones", {method:"GET"})

            if (response.ok) {
                const data = await response.json()
                setProducts(data.products)
            } else {
                setError ("Error al consultar al backend")
            }
        } catch {
            setError ("No se pudo conectar, intentalo de nuevo")
        }
        setLoading(false)
    }
    useEffect(()=> {
        fetchingProducts()
    }, [])

    return (
        <ProductContext.Provider value={{products, setProducts, loading, error, setLoading, setError}}>
            {children}
        </ProductContext.Provider>
    )
}

export {ProductContext, ProductProvider}