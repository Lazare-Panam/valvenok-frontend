'use client';

import React from 'react';
import { Box, Typography, Button, Paper } from '@mui/material';
import HighlightOffIcon from '@mui/icons-material/HighlightOff';
import { useRouter } from 'next/navigation';
import ShopHero, { shopCard, pillBtn } from '@/src/app/cart/components/ShopHero';

export default function GuestCheckoutCancelledPage() {
  const router = useRouter();

  return (
    <ShopHero eyebrow="Checkout" title="Checkout Cancelled" maxWidth={760}>
      <Paper
        elevation={0}
        sx={{ ...shopCard, p: { xs: 4, md: 6 }, textAlign: 'center' }}
      >
        <HighlightOffIcon sx={{ fontSize: 64, color: 'warning.main', mb: 2 }} />

        <Typography variant="h4" component="h2" sx={{ fontWeight: 800, mb: 1 }}>
          No Payment Taken
        </Typography>
        <Typography color="text.secondary" sx={{ mb: 4 }}>
          No payment was taken. Your cart is still saved on this device — you can complete your order whenever you&apos;re ready.
        </Typography>

        <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center', flexWrap: 'wrap' }}>
          <Button
            variant="contained"
            onClick={() => router.push('/cart')}
            sx={pillBtn}
          >
            Return to Cart
          </Button>
          <Button
            variant="outlined"
            onClick={() => router.push('/products')}
            sx={pillBtn}
          >
            Browse Catalog
          </Button>
        </Box>
      </Paper>
    </ShopHero>
  );
}
