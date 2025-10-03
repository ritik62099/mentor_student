export default function Input({ label, id, name, type = 'text', value, onChange, placeholder }) {
  return (
    <>
      <style>{`
        .input-group {
          margin-bottom: 1rem;
        }
        .input-label {
          display: block;
          margin-bottom: 0.5rem;
          font-weight: 600;
          color: #1f2937;
        }
        .input-field {
          width: 100%;
          padding: 0.5rem;
          border: 1px solid #d1d5db;
          border-radius: 0.375rem;
          font-size: 1rem;
          box-sizing: border-box;
        }
        .input-field:focus {
          outline: none;
          border-color: #4f46e5;
          box-shadow: 0 0 0 3px rgba(79, 70, 229, 0.2);
        }
      `}</style>

      <div className="input-group">
        {label && <label htmlFor={id} className="input-label">{label}</label>}
        <input
          id={id}
          name={name}   // 👈 yeh add karo
          type={type}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          className="input-field"
        />
      </div>
    </>
  );
}
