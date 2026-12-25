import ProductLayout from '../../components/products/ProductLayout'
import { productPages } from '../../data/productPages'

export default function SiteCommons() {
  return <ProductLayout config={productPages['sitecommons']} />
}
