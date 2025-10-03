// src/components/ui/Button.jsx
export default function Button({ children, onClick, variant = 'primary', type = 'button' }) {
  return (
    <>
      <style>{`
        .btn {
          padding: 0.5rem 1rem;
          border: none;
          border-radius: 0.375rem;
          font-weight: 500;
          cursor: pointer;
          transition: background-color 0.2s, transform 0.1s;
        }
        .btn:hover {
          transform: translateY(-2px);
        }
        .btn-primary {
          background-color: #4f46e5;
          color: white;
        }
        .btn-primary:hover {
          background-color: #4338ca;
        }
        .btn-outline {
          background-color: transparent;
          border: 1px solid #d1d5db;
          color: #374151;
        }
        .btn-outline:hover {
          background-color: #f3f4f6;
        }
        .btn:active {
          transform: translateY(0);
        }
      `}</style>

      <button
        type={type}
        className={`btn btn-${variant}`}
        onClick={onClick}
      >
        {children}
      </button>
    </>
  );
}