'use client';

import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import { alpha } from '@mui/material/styles';
import Link from 'next/link';
import { ProductQuickOrder } from '../app/quick-order/product';
interface Props {
  product: ProductQuickOrder;
}

export default function RelatedProductCard({ product }: Props) {
  return (
    <Link href={`/quick-order/${product.sku}`} style={{ textDecoration: 'none' }}>
      <Box
        sx={{
          border: '1px solid',
          borderColor: 'divider',
          p: 1.5,
          cursor: 'pointer',
          transition: 'all 0.15s',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          bgcolor: 'background.paper',
          '&:hover': {
            borderColor: 'primary.main',
            bgcolor: 'background.paper',
          
          },
        }}
      >
        <Box sx={{ height: 160, aspectRatio: '1/1', mb: 1.5, display: 'flex', alignItems: 'center', justifyContent: 'center', bgcolor: (t) => alpha(t.palette.text.primary, 0.02), p: 1.5, flexShrink: 0 }}>
          <img src={product.cloudinaryId} alt={product.name} style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
        </Box>
         <Typography className="nocap" sx={{ fontSize: '13px', fontWeight: 700, textTransform: 'none', letterSpacing: '0.02em', color: 'primary.main', mb: 0.75 }}>
          {product.sku}
        </Typography>
        <Typography sx={{ fontSize: '14px', fontWeight: 600, color: 'text.primary', lineHeight: 1.3, mb: 'auto', pb: 1.5, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
          {product.name}
        </Typography>
        <Typography sx={{ fontSize: '17px', fontWeight: 800, color: 'text.primary', mt: 1.5 }}>
          {`£${product.price.toFixed(2)}`}
        </Typography>
      </Box>
    </Link>
  );
}