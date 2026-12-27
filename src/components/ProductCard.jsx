const ProductCard = ({product, onDelete, onEdit}) => {
    return (
        <div>
            {product.thumbnail && <img src={product.thumbnail} alt={product.title} width="150" />}
            <h2>{product.title}</h2>
            <p>Precio: ${product.price}</p>
            <p>Categoria:{product.category}</p>
            <button onClick={() => onEdit(product)}>Editar</button>
            <button onClick={() => onDelete(product.id)}>Borrar</button>
        </div>
    )
}

export {ProductCard}