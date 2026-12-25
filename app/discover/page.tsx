import type { Metadata } from 'next';
import { Catalog } from '@/components/Catalog';
import { Routine } from '@/components/Routine';

export const metadata: Metadata = {
  title: 'Discover supplements | Daily Dose',
  description:
    'Search common dietary supplements by name or purpose and add them to your morning or evening routine.',
};

export default function DiscoverPage() {
  return (
    <main id="main" className="page-section workspace" tabIndex={-1}>
      <Catalog />
      <Routine sidebar />
    </main>
  );
}
