import React from 'react';
import Navbar from './Navbar';
import Footer from './Footer';
import Sidebar from './Sidebar';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout = ({ children }: LayoutProps) => {
  return (
    <div className="d-flex flex-column" style={{ minHeight: '100vh' }}>
      <Navbar />
      <div className="d-flex flex-grow-1 overflow-auto">
        <Sidebar />
        <main className="flex-grow-1 p-3">
          {children}
        </main>
      </div>
      <Footer />
    </div>
  );
};

export default Layout;