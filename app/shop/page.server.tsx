import { getServerSideProducts } from "./products"
import ShopPage from "./page"

export default async function ShopPageServer() {
  const initialProducts = await getServerSideProducts()
  
  return <ShopPage initialProducts={initialProducts} />
}
