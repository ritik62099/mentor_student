// // src/components/layout/Header.jsx
// import { Link } from 'react-router-dom';

// export default function Header() {
//   return (
//     <>
    //   <style>{`
    //     .header {
    //       background-color: white;
    //       box-shadow: 0 2px 4px rgba(0,0,0,0.1);
    //       position: sticky;
    //       top: 0;
    //       z-index: 100;
    //     }
    //     .container {
    //       max-width: 1200px;
    //       margin: 0 auto;
    //       padding: 0.75rem 1rem;
    //       display: flex;
    //       justify-content: space-between;
    //       align-items: center;
    //     }
    //     .logo {
    //       font-size: 1.5rem;
    //       font-weight: bold;
    //       color: #4f46e5; /* indigo-600 */
    //       text-decoration: none;
    //     }
    //     .nav-list {
    //       display: flex;
    //       list-style: none;
    //       margin: 0;
    //       padding: 0;
    //       gap: 1.5rem;
    //     }
    //     .nav-link {
    //       color: #4b5563; /* gray-600 */
    //       text-decoration: none;
    //       transition: color 0.2s;
    //     }
    //     .nav-link:hover {
    //       color: #4f46e5;
    //     }
    //   `}</style>

//       <header className="header">
//         <div className="container">
//           <Link to="/" className="logo">CareerSathi AI</Link>
//           <nav>
//             <ul className="nav-list">
//               <li><Link to="/dashboard" className="nav-link">Dashboard</Link></li>
//               <li><Link to="/resources" className="nav-link">Resources</Link></li>
//               <li><Link to="/profile" className="nav-link">Profile</Link></li>
//             </ul>
//           </nav>
//         </div>
//       </header>
//     </>
//   );
// }


// src/components/layout/Header.jsx
import { Link, useNavigate } from 'react-router-dom';
import { getCurrentUser, logout } from '../../services/authService'; // 👈 Updated

export default function Header() {
  const navigate = useNavigate();
  const user = getCurrentUser(); // 👈 Get from localStorage

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <>
      {/* ... existing styles ... */}
       <style>{`
        .header {
          background-color: white;
          box-shadow: 0 2px 4px rgba(0,0,0,0.1);
          position: sticky;
          top: 0;
          z-index: 100;
        }
        .container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0.75rem 1rem;
          display: flex;
          justify-content: space-between;
          align-items: center;
        }
        .logo {
          font-size: 1.5rem;
          font-weight: bold;
          color: #4f46e5; /* indigo-600 */
          text-decoration: none;
        }
        .nav-list {
          display: flex;
          list-style: none;
          margin: 0;
          padding: 0;
          gap: 1.5rem;
        }
        .nav-link {
          color: #4b5563; /* gray-600 */
          text-decoration: none;
          transition: color 0.2s;
        }
        .nav-link:hover {
          color: #4f46e5;
        }
      `}</style>
      
      <header className="header">
        <div className="container">
          <Link to="/" className="logo">CareerSathi AI</Link>
          <nav>
            {user ? (
              <ul className="nav-list">
                <li><Link to="/dashboard" className="nav-link">Dashboard</Link></li>
                <li><Link to="/resources" className="nav-link">Resources</Link></li>
                <li><Link to="/profile" className="nav-link">Profile</Link></li>
                <li><button onClick={handleLogout} className="nav-link" style={{ background: 'none', border: 'none', cursor: 'pointer' }}>Logout</button></li>
              </ul>
            ) : (
              <ul className="nav-list">
                <li><Link to="/login" className="nav-link">Login</Link></li>
                <li><Link to="/signup" className="nav-link">Sign Up</Link></li>
              </ul>
            )}
          </nav>
        </div>
      </header>
    </>
  );
}
