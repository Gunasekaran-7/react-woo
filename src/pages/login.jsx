import { useState ,useContext } from 'react';
import './login.css';
import { useNavigate } from 'react-router-dom';
import { shopcontext } from '../context/shopcontext';
export const Login = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [success ,setSuccess] = useState('');
  const [error ,setError] = useState('');
  const navigate  = useNavigate();
  
  const { setCurrentUser} = useContext(shopcontext);

  const handleSubmit = (e) => {
    e.preventDefault();

    const existingUsers = JSON.parse(localStorage.getItem('All Users')) || {};
    const randomNumber = Math.floor(Math.random() * 10000) + 1;

    if (isLogin) {
      // LOGIN FLOW
      if (!existingUsers[email]) {
        setError(`${email} not found!`);
        return;
      }

      if (existingUsers[email].password !== password) {
        setError('Incorrect password!');
        return;
      }

      const storedUserId = existingUsers[email].userId;

      setSuccess(`Welcome back, ${existingUsers[email].name}!`);

      const currentUser = {
        name: existingUsers[email].name,
        email,
        userId: storedUserId
      };

      localStorage.setItem("CurrentUser", JSON.stringify(currentUser));
      
      
      // <----- ADD THIS LINE to update context immediately on login
      setCurrentUser(currentUser);
      const account = 'account' ;
      localStorage.setItem("account", JSON.stringify(account));


      setTimeout(() => {
        navigate('/account');
      }, 1500);
    } else {
      // SIGNUP FLOW
      if (existingUsers[email]) {
        setError(`${email} already exists!`);
        return;
      }

      const userId = `${randomNumber}-${email}`;

      const newUser = { name, email, password, userId };
      existingUsers[email] = newUser;

      localStorage.setItem("All Users", JSON.stringify(existingUsers));
      localStorage.setItem("CurrentUser", JSON.stringify({ name, email, userId }));

      setCurrentUser({
        name: existingUsers[email].name,
        email,
        userId: existingUsers[email].userId
      });
      setSuccess(`Account created for ${name}`);

      setTimeout(() => {
        navigate('/account');
      }, 1500);
    }

    // Reset form and messages
    setName('');
    setEmail('');
    setPassword('');
    setTimeout(() => setSuccess(''), 3000);
    setTimeout(() => setError(''), 3000);
  };


  return (
    <div className="auth-container">
      { success && <div className="success">{success}</div>}
      { error && <div className="error">{error}</div>}
      <div className="auth-box">
        <h2>{isLogin ? 'Login' : 'Create Account'}</h2>
        <form onSubmit={handleSubmit} className="auth-form">
          {!isLogin && (
            <input
              className="name"
              type="text"
              placeholder="Full Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          )}
          <input
            className="email"
            type="email"
            placeholder="Email Address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <input
            className="password"
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          {isLogin && (
            <div className="forgot-link">
              <a href="#">Forgot Password?</a>
            </div>
          )}

          <button type="submit" className="auth-button">
            {isLogin ? 'Sign In' : 'Sign Up'}
          </button>

          <p className="toggle-text">
            {isLogin ? "Don't have an account?" : 'Already have an account?'}{' '}
            <span onClick={() => setIsLogin(!isLogin)}>
              {isLogin ? 'Sign up' : 'Login'}
            </span>
          </p>
        </form>
      </div>
    </div>
  );
};
