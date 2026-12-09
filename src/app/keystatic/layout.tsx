import type { Metadata } from 'next';
import KeystaticApp from './keystatic';

export const metadata: Metadata = {
  title: 'ihatetools Blog CMS',
  robots: {
    index: false,
    follow: false,
  },
};

export default function KeystaticLayout() {
  return <KeystaticApp />;
}
