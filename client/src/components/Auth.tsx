import { useState } from 'react';

interface AuthProps {
  onLogin: (user: string, pass: string) => void;
  onRegister: (user: string, pass: string) => void;
}

export default function Auth({ onLogin, onRegister }: AuthProps) {
  const [loginUser, setLoginUser] = useState('');
  const [loginPass, setLoginPass] = useState('');
  const [regUser, setRegUser] = useState('');
  const [regPass, setRegPass] = useState('');

  return (
    <div className="auth-forms">
      {/* Login Form */}
      <div>
        <h3>Log In</h3>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            onLogin(loginUser, loginPass);
          }}
        >
          <input
            type="text"
            placeholder="Username"
            value={loginUser}
            onChange={(e) => setLoginUser(e.target.value)}
          />
          <input
            type="password"
            placeholder="Password"
            value={loginPass}
            onChange={(e) => setLoginPass(e.target.value)}
          />
          <button type="submit">Log In</button>
        </form>
      </div>

      {/* Register Form */}
      <div>
        <h3>Create Account</h3>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            onRegister(regUser, regPass);
          }}
        >
          <input
            type="text"
            placeholder="Username"
            value={regUser}
            onChange={(e) => setRegUser(e.target.value)}
          />
          <input
            type="password"
            placeholder="Password"
            value={regPass}
            onChange={(e) => setRegPass(e.target.value)}
          />
          <button type="submit">Register</button>
        </form>
      </div>
    </div>
  );
}