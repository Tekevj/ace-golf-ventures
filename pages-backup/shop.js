import { Box, Container, Grid, Heading, Text } from '@chakra-ui/react';
import ProductCard from '../components/ProductCard';
import { getProducts } from '../lib/api';

export default function Shop({ products }) {
  return (
    <Container maxW="container.xl" py={8}>
      <Heading as="h1" mb={8} textAlign="center">Our Products</Heading>
      <Grid templateColumns={{ base: '1fr', md: 'repeat(2, 1fr)', lg: 'repeat(3, 1fr)' }} gap={6}>
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </Grid>
    </Container>
  );
}

export async function getStaticProps() {
  // In a real app, you would fetch this from your API or database
  const products = [
    {
      id: 1,
      name: 'EZ-GO Express S4',
      price: 9999.99,
      image: '/images/carts/ezgo-express-s4-1.jpg',
      description: 'The EZ-GO Express S4 is a high-performance electric golf cart with premium features.',
    },
    // Add more static products as needed
  ];

  return {
    props: {
      products,
    },
  };
}
