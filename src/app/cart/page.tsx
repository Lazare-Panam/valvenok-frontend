'use client';

import React from 'react';
import { Box, Stack, Button } from "@mui/material";
import { useRouter } from "next/navigation";
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import { useMutation, useQueryClient } from '@tanstack/react-query';

// Store Imports
import { useCartStore } from './hooks/useCartStore';
import { useUserStore } from "@/src/store/useUserStore";
import { useNotificationStore } from "@/src/store/useNotificationStore";

// API Import
import { addToCartApi } from '@/src/api/cartApi';

// Component Imports
import CartHeader from "./components/CartHeader";
import CartItem from "./components/CartItem";
import CartFooter from "./components/CartFooter";
import EmptyCartView from "./components/EmptyCart";
import ShopHero, { shopCard, pillBtn } from "./components/ShopHero";

export default function CartPage() {
  const router = useRouter();
  const queryClient = useQueryClient();
  
  // Store state - removed updateNotes
  const { items, removeItem, updateQuantity } = useCartStore();
  const { isAuthenticated } = useUserStore();
  const showNotification = useNotificationStore(state => state.showNotification);

  // ── TANSTACK MUTATION ──
  const { mutate, isPending } = useMutation({
    mutationFn: async () => {
      const promises = items.map(item => 
         addToCartApi({
            productCode: item.partNumber, // Usually partNumber is the code the backend expects
            productDescription: item.description, // Updated to use item.description
            quantity: item.quantity,
            unitPrice: item.price,
            cloudinaryImageId: item.cloudinaryId
        })
      );
      return Promise.all(promises);
    },
    onSuccess: () => {
      showNotification({ 
        message: "Procurement list saved successfully.", 
        severity: "success" 
      });
      queryClient.invalidateQueries({ queryKey: ['cart'] });
    },
    onError: (error: any) => {
      showNotification({ 
        message: error.response?.data?.title || "Failed to save cart.", 
        severity: "error" 
      });
    }
  });

  const handleAction = () => {
    if (!isAuthenticated) {
      router.push("/login?redirect=/cart");
    } else {
      mutate();
    }
  };

  if (items.length === 0) {
    return <EmptyCartView />;
  }

  return (
    <ShopHero
      eyebrow="Your enquiry"
      title="Procurement List"
      intro="Check quantities, then send the list as an enquiry. We confirm price, stock and lead time in our reply. Prices shown are a guide, ex VAT."
      aside={
        <Stack direction="row" spacing={1.5} alignItems="center">
          <Button
            variant="outlined"
            startIcon={<ArrowBackIcon />}
            onClick={() => router.push('/categories')}
            sx={{ ...pillBtn, bgcolor: 'background.paper' }}
          >
            Return to Catalog
          </Button>
          <Box sx={{ px: 2, py: 1, borderRadius: 999, bgcolor: 'background.paper', border: '1px solid', borderColor: 'divider', fontWeight: 700, color: 'text.primary', whiteSpace: 'nowrap' }}>
            {items.length} Items Selected
          </Box>
        </Stack>
      }
    >
      {/* ── CART TABLE ── */}
      <Box sx={shopCard}>
        <CartHeader />
        <Box>
          {items.map(item => (
            <CartItem
              key={item.id}
              item={item}
              onUpdateQuantity={updateQuantity}
              onRemove={removeItem}
            />
          ))}
        </Box>
      </Box>

      {/* ── SUMMARY & SUBMIT ── */}
      <CartFooter
        onSave={handleAction}
        isSaving={isPending}
        saveLabel={isAuthenticated ? "Save Cart" : "Login to Save Cart"}
      />
    </ShopHero>
  );
}