// src/components/layout/MainLayout.jsx
import Header from './Header';
import Footer from './Footer';

export default function MainLayout({ children }) {
  return (
    <>
      <style>{`
        body {
          margin: 0;
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
          min-height: 100vh;
          display: flex;
          flex-direction: column;
        }
        .main-content {
          flex: 1;
        }
      `}</style>

      <Header />
      <main className="main-content">{children}</main>
      <Footer />
    </>
  );
}