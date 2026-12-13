import ProductLayout from '../../components/products/ProductLayout'
import { productPages } from '../../data/productPages'

export default function SellixPage() {
  return <ProductLayout config={productPages['sellix']} />
}
