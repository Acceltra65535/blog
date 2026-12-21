import '../styles.css';

import type { LayoutProps } from 'waku/router';
import { Footer } from '../components/footer';
import { Header } from '../components/header';

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <div>
      <meta name="description" content="Documenting the Internet!" />
      <link rel="icon" type="image/png" href="/images/favicon.png" />
      <Header />
      <main className="flex flex-1 flex-col items-start p-6 *:min-h-64 *:min-w-64">
        {children}
      </main>
      <Footer />
    </div>
  );
}

export const getConfig = async () => {
  return {
    render: 'static',
  } as const;
};
