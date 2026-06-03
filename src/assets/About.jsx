import React from 'react';
import { useNavigate } from 'react-router-dom';

function About() {
  const navigate = useNavigate();

  return (
    <div style={{ maxWidth: '600px', margin: '40px auto', background: '#fff', padding: '30px', borderRadius: '8px', boxShadow: '0 4px 12px rgba(0,0,0,0.08)', lineHeight: '1.6' }}>
      <h2 style={{ marginTop: 0, color: '#2c3e50' }}>О проекте "Task Manager"</h2>
      <p style={{ color: '#555', fontSize: '16px' }}>
        Данное приложение является итоговой контрольной работой по курсу Frontend-разработки (5 месяц).
      </p>
      <p style={{ color: '#555', fontSize: '16px' }}>
        В архитектуре проекта успешно связаны валидация данных через <strong>Yup</strong>, реактивные формы <strong>React Hook Form</strong>, асинхронные HTTP-запросы с библиотекой <strong>Axios</strong> и полноценная симуляция REST API бэкенда при помощи <strong>JSON Server</strong>.
      </p>
      
      <button onClick={() => navigate('/')} style={{ marginTop: '20px', padding: '10px 20px', background: '#2c3e50', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold', fontSize: '15px' }}>
        Вернуться на главную
      </button>
    </div>
  );
}

export default About;