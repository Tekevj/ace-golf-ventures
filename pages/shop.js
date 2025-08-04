import { Box, Container, Grid, Heading, Text } from '@chakra-ui/react';

export default function Shop() {
  const products = [
    {
      id: 1,
      name: 'EZ-GO Express S4',
      price: 9999.99,
      image: '/images/placeholder-product.jpg',
      description: 'The EZ-GO Express S4 is a high-performance electric golf cart with premium features.',
    },
    // Add more products as needed
  ];

  return (
    <Container maxW="container.xl" py={8}>
      <Heading as="h1" mb={8} textAlign="center">Our Products</Heading>
      <Grid templateColumns={{ base: '1fr', md: 'repeat(2, 1fr)', lg: 'repeat(3, 1fr)' }} gap={6}>
        {products.map((product) => (
          <Box key={product.id} borderWidth="1px" borderRadius="lg" p={4}>
            <Box h="200px" bg="gray.100" mb={4} borderRadius="md" />
            <Heading as="h3" size="md" mb={2}>{product.name}</Heading>
            <Text fontWeight="bold" mb={2}>${product.price.toFixed(2)}</Text>
            <Text>{product.description}</Text>
          </Box>
        ))}
      </Grid>
    </Container>
  );
}
