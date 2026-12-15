import { Box, Paper, TextField, Button, CircularProgress, InputAdornment } from '@mui/material';
import { ReactNode } from 'react';
import { shopCard, pillBtn } from '@/src/app/cart/components/ShopHero';

interface Props {
  value: string;
  onChange: (val: string) => void;
  onSearch: () => void;
  loading: boolean;
  placeholder: string;
  icon: ReactNode;
}

export default function SearchBar({ value, onChange, onSearch, loading, placeholder, icon }: Props) {
  return (
    <Paper elevation={0} sx={{ ...shopCard, p: { xs: 2, md: 3 }, mb: 2 }}>
      <Box sx={{ display: 'flex', gap: 2, flexDirection: { xs: 'column', sm: 'row' } }}>
        <TextField
          fullWidth
          placeholder={placeholder}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onKeyDown={(e) => { if (e.key === 'Enter' && value.trim()) onSearch(); }}
          variant="outlined"
          InputProps={{
            startAdornment: <InputAdornment position="start">{icon}</InputAdornment>,
            sx: { borderRadius: '12px', fontWeight: 600 },
          }}
          sx={{ '& .MuiOutlinedInput-root': { borderRadius: '12px' } }}
        />
        <Button
          variant="contained"
          onClick={onSearch}
          disabled={loading || !value.trim()}
          sx={{ ...pillBtn, px: 4, whiteSpace: 'nowrap' }}
        >
          {loading ? <CircularProgress size={20} sx={{ color: '#fff' }} /> : 'Track'}
        </Button>
      </Box>
    </Paper>
  );
}