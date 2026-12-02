'use client'

// Single tubing part: shared tubing product page (fittings-tubing/tubing/components/TubingDetail.tsx)
import { useParams } from 'next/navigation'
import TubingDetail from '@/src/app/fittings-tubing/tubing/components/TubingDetail'

export default function Page() {
  const { id } = useParams<{ id: string }>()
  return <TubingDetail id={id} base="/high-pressure/tubing/products" />
}
