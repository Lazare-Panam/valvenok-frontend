'use client';

import React, { useEffect } from 'react';
import { Box, Typography, Button, Paper } from '@mui/material';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline';
import { useRouter } from 'next/navigation';
import ShopHero, { shopCard, pillBtn } from '@/src/app/cart/components/ShopHero';
import { useCartStore } from '@/src/app/cart/hooks/useCartStore';

export default function GuestCheckoutSuccessPage() {
  const router = useRouter();
  const clearCart = useCartStore((state) => state.clearCart);

  useEffect(() => {
    clearCart();
  }, [clearCart]);

  return (
    <ShopHero eyebrow="Order received" title="Order Confirmed" maxWidth={760}>
      <Paper
        elevation={0}
        sx={{ ...shopCard, p: { xs: 4, md: 6 }, textAlign: 'center' }}
      >
        <CheckCircleOutlineIcon sx={{ fontSize: 64, color: 'success.main', mb: 2 }} />

        <Typography variant="h4" component="h2" sx={{ fontWeight: 800, mb: 1 }}>
          Payment Received
        </Typography>
        <Typography color="text.secondary" sx={{ mb: 4 }}>
          Your payment was successful. We&apos;ll email you shortly to confirm your order and arrange delivery.
        </Typography>

        <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center', flexWrap: 'wrap' }}>
          <Button
            variant="contained"
            onClick={() => router.push('/products')}
            sx={pillBtn}
          >
            Continue Browsing
          </Button>
        </Box>
      </Paper>
    </ShopHero>
  );
}
