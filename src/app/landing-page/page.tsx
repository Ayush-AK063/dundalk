import type { Metadata } from 'next';
import LandingPageInteractive from './components/LandingPageInteractive';

export const metadata: Metadata = {
  title: 'Dundalk Tourism - Land of Legends Between Dublin & Belfast',
  description: 'Discover Dundalk, Ireland\'s strategic gateway between Dublin and Belfast. Book authentic accommodations, dining, and experiences with exclusive local deals and comprehensive visitor information.',
};

export default function LandingPage() {
  return <LandingPageInteractive />;
}