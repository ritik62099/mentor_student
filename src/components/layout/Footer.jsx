// src/components/layout/Footer.jsx
export default function Footer() {
  return (
    <>
      <style>{`
        .footer {
          background-color: #f9fafb;
          border-top: 1px solid #e5e7eb;
          margin-top: 3rem;
          padding: 1.5rem 1rem;
          text-align: center;
        }
        .footer-text {
          color: #6b7280; /* gray-500 */
          font-size: 0.875rem;
        }
      `}</style>

      <footer className="footer">
        <div className="footer-text">
          © {new Date().getFullYear()} CareerSathi AI. Made with ❤️ for students.
        </div>
      </footer>
    </>
  );
}