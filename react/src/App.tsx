import { useState } from 'react'

function App() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmitForm = async (e: React.FormEvent) => {
    e.preventDefault();
    const response = await fetch('http://localhost:3007/login-mart', {
      method: 'POST',
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });

    const data = await response.json();

    if (response.ok) {
      localStorage.setItem("token", data.token);
      alert("Login successful!");
    } else {
      alert(data.message);
    }
  }

  return (
    <>
    <form onSubmit={handleSubmitForm}>
      <input type='text' placeholder='enter email' id='email' value={email} 
      onChange={(e) => {
        setEmail(e.target.value);
      }} />
      <input type='text' placeholder='enter passowrd' id='passowrd' value={password} 
      onChange={(e) => {
        setPassword(e.target.value);
      }}
      />
      <button type='submit'>Click</button>
    </form>
    </>
  )
}

export default App
