import React from 'react';

const Navbar = ({ role, onLogout }) => {
  return (
    <nav style={styles.nav}>
      <h2 style={styles.logo}>🛒 E-Commerce</h2>
      <div>
        {role && <span style={styles.role}>{role.toUpperCase()}</span>}
        {role && (
          <button onClick={onLogout} style={styles.btn}>Logout</button>
        )}
      </div>
    </nav>
  );
};

const styles = {
  nav: { display:'flex', justifyContent:'space-between', alignItems:'center',
    padding:'10px 20px', backgroundColor:'#1a1a2e', color:'white' },
  logo: { margin: 0 },
  role: { marginRight:'15px', color:'#e94560' },
  btn: { padding:'6px 14px', backgroundColor:'#e94560', color:'white',
    border:'none', borderRadius:'5px', cursor:'pointer' }
};

export default Navbar;