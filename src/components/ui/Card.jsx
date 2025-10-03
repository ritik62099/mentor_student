// src/components/ui/Card.jsx
export default function Card({ children, className = '' }) {
  return (
    <>
      <style>{`
        .card {
          background: white;
          border-radius: 0.5rem;
          box-shadow: 0 4px 6px -1px rgba(0,0,0,0.1), 0 2px 4px -1px rgba(0,0,0,0.06);
          padding: 1.25rem;
          margin-bottom: 1rem;
        }
      `}</style>

      <div className={`card ${className}`}>
        {children}
      </div>
    </>
  );
}