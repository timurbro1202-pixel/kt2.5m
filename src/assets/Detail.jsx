import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';

function Detail() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [task, setTask] = useState(null);
  const [isEditing, setIsEditing] = useState(false);

  const [editTitle, setEditTitle] = useState('');
  const [editDescription, setEditDescription] = useState('');
  const [editStatus, setEditStatus] = useState(false);

  // Читаем задачу из localStorage по ID
  useEffect(() => {
    const savedTasks = localStorage.getItem('local_tasks');
    if (savedTasks) {
      const allTasks = JSON.parse(savedTasks);
      const foundTask = allTasks.find(t => t.id === id);
      
      if (foundTask) {
        setTask(foundTask);
        setEditTitle(foundTask.title);
        setEditDescription(foundTask.description);
        setEditStatus(foundTask.status);
      } else {
        toast.error('Задача с таким ID не найдена.');
        navigate('/');
      }
    }
  }, [id, navigate]);

  // Сохранение изменений (Редактирование)
  const handleSave = (e) => {
    e.preventDefault();
    if (!editTitle.trim() || !editDescription.trim()) {
      toast.error('Поля не могут быть пустыми!');
      return;
    }

    const savedTasks = localStorage.getItem('local_tasks');
    if (savedTasks) {
      const allTasks = JSON.parse(savedTasks);
      const updatedTasks = allTasks.map(t => 
        t.id === id ? { ...t, title: editTitle.trim(), description: editDescription.trim(), status: editStatus } : t
      );

      localStorage.setItem('local_tasks', JSON.stringify(updatedTasks));
      setTask({ ...task, title: editTitle, description: editDescription, status: editStatus });
      setIsEditing(false);
      toast.success('Изменения успешно сохранены!');
    }
  };

  if (!task) return <h3 style={{ textAlign: 'center', marginTop: '50px' }}>Загрузка...</h3>;

  return (
    <div style={{ maxWidth: '600px', margin: '40px auto', background: '#fff', padding: '30px', borderRadius: '8px', boxShadow: '0 4px 12px rgba(0,0,0,0.08)', fontFamily: 'sans-serif' }}>
      {!isEditing ? (
        <div>
          <h2 style={{ marginTop: 0, color: '#2c3e50', borderBottom: '2px solid #edf2f7', paddingBottom: '15px' }}>
            Детали задачи № {task.id}
          </h2>
          <div style={{ margin: '20px 0', fontSize: '16px', lineHeight: '1.6' }}>
            <p><strong>Название:</strong> {task.title}</p>
            <p><strong>Описание:</strong> {task.description}</p>
            <p><strong>Статус:</strong> {task.status ? '🟢 Выполнено' : '🔴 В процессе выполнения'}</p>
            <p style={{ marginBottom: 0 }}><strong>Приоритет:</strong> {task.priority.toUpperCase()}</p>
          </div>

          <div style={{ display: 'flex', gap: '10px', marginTop: '30px', borderTop: '2px solid #edf2f7', paddingTop: '20px' }}>
            <button onClick={() => setIsEditing(true)} style={{ padding: '10px 20px', background: '#f39c12', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold' }}>
              Редактировать
            </button>
            <button onClick={() => navigate('/')} style={{ padding: '10px 20px', background: '#7f8c8d', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold' }}>
              Назад
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSave}>
          <h2 style={{ marginTop: 0, color: '#2c3e50', borderBottom: '2px solid #edf2f7', paddingBottom: '15px' }}>
            Редактирование задачи
          </h2>
          
          <div style={{ marginBottom: '15px', marginTop: '20px' }}>
            <label style={{ display: 'block', fontWeight: 'bold', marginBottom: '5px' }}>Название:</label>
            <input type="text" value={editTitle} onChange={(e) => setEditTitle(e.target.value)} style={{ width: '100%', padding: '10px', borderRadius: '4px', border: '1px solid #ccc', boxSizing: 'border-box' }} />
          </div>

          <div style={{ marginBottom: '15px' }}>
            <label style={{ display: 'block', fontWeight: 'bold', marginBottom: '5px' }}>Описание:</label>
            <textarea value={editDescription} onChange={(e) => setEditDescription(e.target.value)} style={{ width: '100%', padding: '10px', borderRadius: '4px', border: '1px solid #ccc', height: '100px', boxSizing: 'border-box', resize: 'vertical' }} />
          </div>

          <div style={{ marginBottom: '25px' }}>
            <label style={{ fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer' }}>
              <input type="checkbox" checked={editStatus} onChange={(e) => setEditStatus(e.target.checked)} style={{ width: '18px', height: '18px', cursor: 'pointer' }} />
              Отметить как выполненную
            </label>
          </div>

          <div style={{ display: 'flex', gap: '10px', borderTop: '2px solid #edf2f7', paddingTop: '20px' }}>
            <button type="submit" style={{ padding: '10px 20px', background: '#2ecc71', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold' }}>
              Сохранить
            </button>
            <button type="button" onClick={() => setIsEditing(false)} style={{ padding: '10px 20px', background: '#95a5a6', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold' }}>
              Отмена
            </button>
          </div>
        </form>
      )}
    </div>
  );
}

export default Detail;