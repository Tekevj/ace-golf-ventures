import { notFound } from 'next/navigation';
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import ProductClient from "./ProductClient"

// Import products data
import products from "@/data/products.json"

// Define the product interface
interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category?: string;
  condition?: string;
  stock?: number;
  images?: string[];
}

// This function generates static paths at build time
export async function generateStaticParams() {
  return products.map((product) => ({
    id: product.id.toString(),
  }));
}

// This function fetches a single product (simulated)
async function getProduct(id: string): Promise<Product | undefined> {
  // In a real app, you would fetch from an API or database
  return new Promise((resolve) => {
    // Simulate API call
    setTimeout(() => {
      const product = products.find((p) => p.id === id);
      resolve(product);
    }, 100);
  });
}

export default async function ProductPage({ params }: { params: { id: string } }) {
  const product = await getProduct(params.id);

  if (!product) {
    notFound();
  }

  return (
    <div className="min-h-screen flex flex-col bg-gray-100 dark:bg-gray-900">
      <Navbar />
      <main className="flex-grow">
        <ProductClient product={product} />
      </main>
      <Footer />
    </div>
  );
}
