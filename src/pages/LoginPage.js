import React, { useState } from 'react';
import API from '../utils/api';

const LoginPage = ({ onLogin }) => {
  const [form, setForm] = useState({ email: '', password: '' });
  const [isRegister, setIsRegister] = useState(false);

  const handleSubmit = async () => {
    try {
      if (isRegister) {
        const res = await fetch(`${API}/auth/register`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ ...form, name: form.email.split('@')[0] })
        });
        const data = await res.json();
        alert(data.message || 'Registered! Now login.');
        setIsRegister(false);
      } else {
        const res = await fetch(`${API}/auth/login`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(form)
        });
        const data = await res.json();
        if (!res.ok) return alert(data.message || 'Error');
        localStorage.setItem('token', data.token);
        onLogin(data.role);
      }
    } catch (err) {
      alert('Server error');
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.box}>
        <h2>{isRegister ? 'Register' : 'Login'}</h2>
        <input placeholder="Email" style={styles.input}
          onChange={e => setForm({ ...form, email: e.target.value })} />
        <input placeholder="Password" type="password" style={styles.input}
          onChange={e => setForm({ ...form, password: e.target.value })} />
        <button onClick={handleSubmit} style={styles.btn}>
          {isRegister ? 'Register' : 'Login'}
        </button>
        <p style={styles.toggle} onClick={() => setIsRegister(!isRegister)}>
          {isRegister ? 'Already have account? Login' : "Don't have account? Register"}
        </p>
      </div>
    </div>
  );
};

const styles = {
  container: { display:'flex', justifyContent:'center', alignItems:'center', height:'100vh', backgroundColor:'#1a1a2e' },
  box: { backgroundColor:'white', padding:'30px', borderRadius:'10px', width:'300px', textAlign:'center' },
  input: { width:'90%', padding:'10px', margin:'8px 0', borderRadius:'5px', border:'1px solid #ddd', display:'block' },
  btn: { width:'100%', padding:'10px', backgroundColor:'#e94560', color:'white', border:'none', borderRadius:'5px', cursor:'pointer', marginTop:'10px' },
  toggle: { color:'#1a1a2e', cursor:'pointer', marginTop:'10px', fontSize:'13px' }
};

export default LoginPage;