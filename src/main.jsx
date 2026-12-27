import { createRoot } from 'react-dom/client'
import './index.css'
import { RouterApp } from './router/RouterApp'
import { ProductProvider } from './context/ProductContext'

createRoot(document.getElementById('root')).render(
  <ProductProvider>
    <RouterApp />
  </ProductProvider>,
)
