import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { toast } from 'react-toastify';

// Схема валидации Yup
const validationSchema = yup.object({
  title: yup.string().required('Укажите название задачи').min(3, 'Минимум 3 символа'),
  description: yup.string().required('Добавьте описание задачи'),
  priority: yup.string().required('Выберите приоритет')
}).required();

function Home() {
  const [tasks, setTasks] = useState([]);
  
  // Стейты для фильтрации задачи
  const [statusFilter, setStatusFilter] = useState('all'); // 'all' | 'completed' | 'active'
  const [priorityFilter, setPriorityFilter] = useState('all'); // 'all' | 'high' | 'normal' | 'low'

  // Настройка формы
  const { register, handleSubmit, reset, formState: { errors } } = useForm({
    resolver: yupResolver(validationSchema),
    defaultValues: { priority: 'normal' }
  });

  // Загрузка задач из localStorage при старте
  useEffect(() => {
    const savedTasks = localStorage.getItem('local_tasks');
    if (savedTasks) {
      setTasks(JSON.parse(savedTasks));
    } else {
      const defaultTasks = [
        { id: "1", title: "Купить хлеб", description: "Зайти в магазин у дома", status: false, priority: "normal" },
        { id: "2", title: "Сделать ДЗ по React", description: "Хуки и формы", status: false, priority: "high" }
      ];
      localStorage.setItem('local_tasks', JSON.stringify(defaultTasks));
      setTasks(defaultTasks);
    }
  }, []);

  // Сохранение изменений в localStorage
  const saveToStorage = (updatedTasks) => {
    setTasks(updatedTasks);
    localStorage.setItem('local_tasks', JSON.stringify(updatedTasks));
  };

  // 1. СОЗДАНИЕ ЗАДАЧИ
  const handleCreateTask = (formData) => {
    const newTask = {
      id: String(Date.now()),
      title: formData.title.trim(),
      description: formData.description.trim(),
      priority: formData.priority,
      status: false
    };

    const updated = [newTask, ...tasks];
    saveToStorage(updated);
    toast.success('Задача успешно добавлена!');
    reset();
  };

  // 2. УДАЛЕНИЕ ЗАДАЧИ
  const handleDeleteTask = (id) => {
    const updated = tasks.filter(task => task.id !== id);
    saveToStorage(updated);
    toast.warn('Задача удалена');
  };

  // 3. ИЗМЕНЕНИЕ СТАТУСА
  const handleToggleStatus = (clickedTask) => {
    const updated = tasks.map(task => 
      task.id === clickedTask.id ? { ...task, status: !task.status } : task
    );
    saveToStorage(updated);
    toast.success(clickedTask.status ? 'Задача возвращена в работу' : 'Задача выполнена!');
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high': return '#e74c3c';
      case 'normal': return '#f39c12';
      default: return '#2ecc71';
    }
  };

  // ЛОГИКА ФИЛЬТРАЦИИ ЗАДАЧ перед выводом на экран
  const filteredTasks = tasks.filter(task => {
    // Фильтр по статусу выполненности
    const matchesStatus = 
      statusFilter === 'all' ? true :
      statusFilter === 'completed' ? task.status === true :
      statusFilter === 'active' ? task.status === false : true;

    // Фильтр по уровню приоритета
    const matchesPriority = 
      priorityFilter === 'all' ? true : 
      task.priority === priorityFilter;

    return matchesStatus && matchesPriority;
  });

  return (
    <div style={styles.container}>
      <h1 style={styles.mainTitle}>🎯 Менеджер Задач</h1>

      {/* Форма добавления */}
      <div style={styles.cardForm}>
        <h3 style={styles.sectionTitle}>Новое задание</h3>
        <form onSubmit={handleSubmit(handleCreateTask)}>
          
          <div style={styles.formGroup}>
            <label style={styles.label}>Название задачи:</label>
            <input type="text" {...register('title')} style={styles.input} placeholder="Например: Изучить React Router" />
            {errors.title && <p style={styles.errorText}>{errors.title.message}</p>}
          </div>

          <div style={styles.formGroup}>
            <label style={styles.label}>Детальное описание:</label>
            <textarea {...register('description')} style={styles.textarea} placeholder="Что конкретно нужно сделать..." />
            {errors.description && <p style={styles.errorText}>{errors.description.message}</p>}
          </div>

          <div style={styles.formGroup}>
            <label style={styles.label}>Приоритет выполнения:</label>
            <select {...register('priority')} style={styles.select}>
              <option value="low">Низкий (Low)</option>
              <option value="normal">Обычный (Normal)</option>
              <option value="high">Высокий (High)</option>
            </select>
          </div>

          <button type="submit" style={styles.submitBtn}>
            Добавить задачу
          </button>
        </form>
      </div>

      {/* БЛОК ФИЛЬТРАЦИИ И СОРТИРОВКИ */}
      <div style={styles.filterSection}>
        <h3 style={styles.sectionTitle}>Текущие дела</h3>
        
        <div style={styles.filterContainer}>
          {/* Фильтр по статусу */}
          <div style={styles.filterGroup}>
            <span style={styles.filterLabel}>Статус:</span>
            <div style={styles.btnGroup}>
              <button 
                onClick={() => setStatusFilter('all')} 
                style={{...styles.filterBtn, ...(statusFilter === 'all' ? styles.activeFilterBtn : {})}}
              >
                Все ({tasks.length})
              </button>
              <button 
                onClick={() => setStatusFilter('active')} 
                style={{...styles.filterBtn, ...(statusFilter === 'active' ? styles.activeFilterBtn : {})}}
              >
                В процессе ({tasks.filter(t => !t.status).length})
              </button>
              <button 
                onClick={() => setStatusFilter('completed')} 
                style={{...styles.filterBtn, ...(statusFilter === 'completed' ? styles.activeFilterBtn : {})}}
              >
                Выполненные ({tasks.filter(t => t.status).length})
              </button>
            </div>
          </div>

          {/* Фильтр по приоритету */}
          <div style={styles.filterGroup}>
            <span style={styles.filterLabel}>Приоритет:</span>
            <select 
              value={priorityFilter} 
              onChange={(e) => setPriorityFilter(e.target.value)}
              style={styles.filterSelect}
            >
              <option value="all">Все приоритеты</option>
              <option value="high">🔥 Высокий</option>
              <option value="normal">⚡ Обычный</option>
              <option value="low">🌱 Низкий</option>
            </select>
          </div>
        </div>
      </div>

      {/* Сетка отфильтрованных задач */}
      <div>
        <div style={styles.grid}>
          {filteredTasks.map(task => (
            <div key={task.id} style={{...styles.taskCard, background: task.status ? '#f0fff4' : '#ffffff', borderLeft: `5px solid ${getPriorityColor(task.priority)}`}}>
              <div>
                <h4 style={{...styles.taskTitle, textDecoration: task.status ? 'line-through' : 'none', color: task.status ? '#a0aec0' : '#2d3748'}}>
                  {task.title}
                </h4>
                <p style={styles.taskDesc}>{task.description}</p>
                <div style={styles.badgeWrapper}>
                  <span style={{...styles.priorityBadge, backgroundColor: getPriorityColor(task.priority)}}>
                    {task.priority.toUpperCase()}
                  </span>
                  {task.status && <span style={styles.successBadge}>ВЫПОЛНЕНО</span>}
                </div>
              </div>
              
              <div style={styles.actionsBlock}>
                <button onClick={() => handleToggleStatus(task)} style={{...styles.btn, background: task.status ? '#718096' : '#3182ce'}}>
                  {task.status ? 'Вернуть' : 'Готово'}
                </button>
                
                <Link to={`/task/${task.id}`} style={styles.linkBtn}>
                  Подробнее
                </Link>

                <button onClick={() => handleDeleteTask(task.id)} style={{...styles.btn, background: '#e53e3e'}}>
                  Удалить
                </button>
              </div>
            </div>
          ))}
        </div>
        
        {filteredTasks.length === 0 && (
          <p style={styles.emptyText}>В этой категории пока нет задач... Отдыхайте! 😊</p>
        )}
      </div>
    </div>
  );
}

const styles = {
  container: { maxWidth: '1000px', margin: '0 auto', fontFamily: 'system-ui, sans-serif', padding: '10px' },
  mainTitle: { color: '#1a202c', textAlign: 'center', marginBottom: '30px' },
  sectionTitle: { color: '#2d3748', borderBottom: '2px solid #e2e8f0', paddingBottom: '10px', marginBottom: '15px' },
  cardForm: { background: '#fff', padding: '25px', borderRadius: '10px', boxShadow: '0 4px 6px rgba(0,0,0,0.05)', marginBottom: '40px', border: '1px solid #e2e8f0' },
  formGroup: { marginBottom: '15px' },
  label: { display: 'block', fontWeight: '600', marginBottom: '6px', color: '#4a5568' },
  input: { width: '100%', padding: '10px', borderRadius: '6px', border: '1px solid #cbd5e0', boxSizing: 'border-box', fontSize: '15px' },
  textarea: { width: '100%', padding: '10px', borderRadius: '6px', border: '1px solid #cbd5e0', boxSizing: 'border-box', height: '80px', resize: 'vertical', fontSize: '15px' },
  select: { width: '100%', padding: '10px', borderRadius: '6px', border: '1px solid #cbd5e0', boxSizing: 'border-box', background: '#fff', fontSize: '15px' },
  errorText: { color: '#e53e3e', margin: '5px 0 0 0', fontSize: '13px', fontWeight: '500' },
  submitBtn: { width: '100%', background: '#38a169', color: '#fff', border: 'none', padding: '12px', borderRadius: '6px', cursor: 'pointer', fontWeight: 'bold', fontSize: '16px' },
  
  // Стили для фильтрации
  filterSection: { marginBottom: '25px' },
  filterContainer: { display: 'flex', flexWrap: 'wrap', gap: '20px', justifyContent: 'space-between', alignItems: 'center', background: '#fff', padding: '15px', borderRadius: '8px', border: '1px solid #e2e8f0' },
  filterGroup: { display: 'flex', alignItems: 'center', gap: '10px' },
  filterLabel: { fontWeight: '600', color: '#718096', fontSize: '14px' },
  btnGroup: { display: 'flex', gap: '5px', background: '#edf2f7', padding: '4px', borderRadius: '6px' },
  filterBtn: { background: 'transparent', border: 'none', padding: '6px 12px', borderRadius: '4px', cursor: 'pointer', fontSize: '13px', fontWeight: '600', color: '#4a5568', transition: 'all 0.15s' },
  activeFilterBtn: { background: '#fff', color: '#2b6cb0', boxShadow: '0 1px 3px rgba(0,0,0,0.1)' },
  filterSelect: { padding: '6px 12px', borderRadius: '6px', border: '1px solid #cbd5e0', background: '#fff', fontSize: '13px', fontWeight: '600', color: '#4a5568', cursor: 'pointer' },

  grid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '20px' },
  taskCard: { padding: '20px', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.02)', border: '1px solid #e2e8f0', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', minHeight: '180px' },
  taskTitle: { margin: '0 0 8px 0', fontSize: '18px', fontWeight: '700', wordBreak: 'break-word' },
  taskDesc: { color: '#4a5568', margin: '0 0 15px 0', fontSize: '14px', lineHeight: '1.5', wordBreak: 'break-word' },
  badgeWrapper: { display: 'flex', gap: '8px', marginBottom: '15px' },
  priorityBadge: { color: '#fff', padding: '4px 8px', borderRadius: '4px', fontSize: '11px', fontWeight: 'bold' },
  successBadge: { backgroundColor: '#48bb78', color: '#fff', padding: '4px 8px', borderRadius: '4px', fontSize: '11px', fontWeight: 'bold' },
  actionsBlock: { display: 'flex', gap: '8px', borderTop: '1px solid #edf2f7', paddingTop: '12px' },
  btn: { color: '#fff', border: 'none', padding: '6px 12px', borderRadius: '4px', cursor: 'pointer', fontSize: '13px', fontWeight: '600' },
  linkBtn: { background: '#ed8936', color: '#fff', textDecoration: 'none', padding: '6px 12px', borderRadius: '4px', fontSize: '13px', fontWeight: '600', display: 'flex', alignItems: 'center' },
  emptyText: { color: '#718096', fontStyle: 'italic', textAlign: 'center', marginTop: '30px', fontSize: '15px' }
};

export default Home;