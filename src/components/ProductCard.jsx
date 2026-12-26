const ProductCard = ({product}) => {
    return (
        <div>
            <img src={product.thumbnail} alt={product.title} width="150" />
            <h2>{product.title}</h2>
            <p>Precio: ${product.title}</p>
            <p>Categoria:{product.category}</p>
        </div>
    )
}

export {ProductCard}