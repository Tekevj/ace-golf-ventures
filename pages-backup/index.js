import { Box, Button, Container, Heading, Text, VStack } from '@chakra-ui/react';
import Link from 'next/link';

export default function Home() {
  return (
    <Container maxW="container.xl" py={16}>
      <VStack spacing={8} textAlign="center">
        <Heading as="h1" size="2xl" mb={4}>
          Welcome to Ace Golf Ventures
        </Heading>
        <Text fontSize="xl" maxW="2xl" mx="auto">
          Your premier destination for high-quality golf carts and accessories.
        </Text>
        <Box pt={4}>
          <Link href="/shop" passHref>
            <Button colorScheme="green" size="lg">
              Shop Now
            </Button>
          </Link>
        </Box>
      </VStack>
    </Container>
  );
}
