'use client';

import React, { useState } from 'react';
import { Box, Typography, Divider } from '@mui/material';
import LocalShippingIcon from '@mui/icons-material/LocalShipping';
import SearchIcon from '@mui/icons-material/Search';
import EmailIcon from '@mui/icons-material/Email';
import { useQuery } from '@tanstack/react-query';
import { fetchDealsByNameApi, fetchDealsByEmailApi, Deal } from '@/src/api/hubspotApi';
import SearchBar from './SearchBar';
import DealList from './DealList';
import EmptyState from './EmptyState';
import ShopHero from '@/src/app/cart/components/ShopHero';

export default function TrackOrderPage() {
  const [nameInput, setNameInput] = useState('');
  const [dealName, setDealName] = useState('');

  const [emailInput, setEmailInput] = useState('');
  const [email, setEmail] = useState('');

  const {
    data: dealsByName, isLoading: loadingName,
    isError: errorName, isFetched: fetchedName,
  } = useQuery<Deal[]>({
    queryKey: ['deals-by-name', dealName],
    queryFn: () => fetchDealsByNameApi(dealName),
    enabled: !!dealName,
    retry: false,
  });

  const {
    data: dealsByEmail, isLoading: loadingEmail,
    isError: errorEmail, isFetched: fetchedEmail,
  } = useQuery<Deal[]>({
    queryKey: ['deals-by-email', email],
    queryFn: () => fetchDealsByEmailApi(email),
    enabled: !!email,
    retry: false,
  });

  return (
    <ShopHero
      eyebrow="Order status"
      title="Track Your Valvenok Order"
      intro="Search by order reference or email address to view status and line items."
      maxWidth={960}
      aside={
        <Box sx={{ width: 56, height: 56, borderRadius: '16px', bgcolor: 'background.paper', border: '1px solid', borderColor: 'divider', display: { xs: 'none', md: 'flex' }, alignItems: 'center', justifyContent: 'center' }}>
          <LocalShippingIcon sx={{ color: 'primary.dark', fontSize: 28 }} />
        </Box>
      }
    >
      {/* ── BY ORDER REFERENCE ── */}
      <Typography component="h2" sx={{ fontWeight: 700, fontSize: '0.95rem', color: 'text.primary', display: 'block', mb: 1 }}>
        Search by Order Reference
      </Typography>
      <SearchBar
        value={nameInput}
        onChange={setNameInput}
        onSearch={() => { if (nameInput.trim()) setDealName(nameInput.trim()); }}
        loading={loadingName}
        placeholder="e.g. VN-1002"
        icon={<SearchIcon sx={{ color: 'text.secondary' }} />}
      />
      {errorName && <EmptyState term={dealName} isError />}
      {fetchedName && !loadingName && !errorName && dealsByName?.length === 0 && <EmptyState term={dealName} />}
      {dealsByName && dealsByName.length > 0 && <DealList deals={dealsByName} />}

      <Divider sx={{ my: 5 }} />

      {/* ── BY EMAIL ── */}
      <Typography component="h2" sx={{ fontWeight: 700, fontSize: '0.95rem', color: 'text.primary', display: 'block', mb: 1 }}>
        Search by Email Address
      </Typography>
      <SearchBar
        value={emailInput}
        onChange={setEmailInput}
        onSearch={() => { if (emailInput.trim()) setEmail(emailInput.trim()); }}
        loading={loadingEmail}
        placeholder="e.g. customer@example.com"
        icon={<EmailIcon sx={{ color: 'text.secondary' }} />}
      />
      {errorEmail && <EmptyState term={email} isError />}
      {fetchedEmail && !loadingEmail && !errorEmail && dealsByEmail?.length === 0 && <EmptyState term={email} />}
      {dealsByEmail && dealsByEmail.length > 0 && <DealList deals={dealsByEmail} />}

    </ShopHero>
  );
}