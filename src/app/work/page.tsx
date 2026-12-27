import type { Metadata } from 'next';
import { WorkPage } from '@/features/work/work-page';

export const metadata: Metadata = { title: 'Work' };

export default function WorkRoute() {
  return <WorkPage />;
}
