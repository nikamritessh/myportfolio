'use client';

import Navbar from './Navbar';
import Footer from './Footer';
import PageTransition from './PageTransition';

export default function SiteChrome({ children }) {
  return (
    <>
      <Navbar />
      <PageTransition>{children}</PageTransition>
      <Footer />
    </>
  );
}
