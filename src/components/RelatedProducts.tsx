'use client';

import { useMemo } from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import { ProductQuickOrder, PRODUCTS } from '../app/quick-order/product';
import RelatedProductCard from './RelatedProductCard';

import { Eyebrow } from '@/src/components/ui';
import { UI } from '@/src/theme/brand';
interface Props {
  currentSku: string;
  category: string;
  count?: number;
}

export default function RelatedProducts({ currentSku, category, count = 6 }: Props) {
  const related = useMemo(() => {
    const sameCategory = PRODUCTS.filter(
      (p) => p.category === category && p.sku !== currentSku
    );
    // Stable "shuffle" keyed on the page's SKU: Math.random() gave the server
    // and the browser different lists (hydration error).
    const key = (sku: string) => {
      let h = 0;
      for (const c of currentSku + sku) h = (h * 31 + c.charCodeAt(0)) | 0;
      return h;
    };
    return [...sameCategory].sort((a, b) => key(a.sku) - key(b.sku)).slice(0, count);
  }, [currentSku, category, count]);

  if (related.length === 0) return null;

  return (
    <Box sx={{ mt: 8 }}>
      {/* Same heading style as every other section (site theme, 15 Dec 2026) */}
      <Box sx={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: 2, flexWrap: 'wrap', mb: 3 }}>
        <Box>
          <Box sx={{ mb: 1 }}><Eyebrow>More In This Category</Eyebrow></Box>
          <Box component="h2" sx={{ m: 0, fontWeight: 800, fontSize: { xs: '1.4rem', md: '1.75rem' }, letterSpacing: '-0.02em', color: UI.ink, textTransform: 'capitalize' }}>
            {category}
          </Box>
        </Box>
        <Button href="/quick-order" variant="outlined" sx={{ fontWeight: 700 }}>
          View All →
        </Button>
      </Box>
      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: 'repeat(2, 1fr)', sm: 'repeat(3, 1fr)', md: 'repeat(6, 1fr)' }, gap: 1.5 }}>
        {related.map((p) => (
          <RelatedProductCard key={p.sku} product={p} />
        ))}
      </Box>
    </Box>
  );
}