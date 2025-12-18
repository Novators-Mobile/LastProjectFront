import React from 'react';
import { useNavigate } from 'react-router-dom'
import '../styles/Login.css' 

function Login() {
  const navigate = useNavigate()

  const handleLogin = () => {
    // Тут потом будет реальная авторизация
    navigate('/')
  }

  React.useEffect(() => {
    document.body.classList.add('login-body');
    return () => {
        document.body.classList.remove('login-body'); // Убираем при размонтировании
    };
  }, []);

  return (
    <div className='block-login'>
      <h1>Войти в аккаунт</h1>
      <form>
        <input type="text" placeholder="Почта" />
        <input type="password" placeholder="Пароль" />
        <button className='btn-login' onClick={handleLogin}>Войти</button>
      </form>
    </div>
  )
}

export default Login