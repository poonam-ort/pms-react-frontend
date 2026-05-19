import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { api } from '../api/client';
import { useAuth } from '../context/AuthContext';

const STATUSES = ['todo', 'in_progress', 'done', 'overdue'];

export default function ProjectDetail() {
  const { id } = useParams();
  const [project, setProject] = useState(null);
  const [error, setError] = useState('');
  const { isAdmin, user } = useAuth();

  const load = () => {
    api
      .project(id)
      .then((res) => setProject(res.data.project))
      .catch((err) => setError(err.message));
  };

  useEffect(() => {
    load();
  }, [id]);

  const updateStatus = async (taskId, status) => {
    try {
      await api.updateTask(taskId, { status });
      load();
    } catch (err) {
      setError(err.message);
    }
  };

  if (!project) {
    return <div className="container">Loading...</div>;
  }

  const tasks = project.tasks || [];

  return (
    <div className="container">
      <Link to="/projects">← Back to projects</Link>
      <h1>{project.name}</h1>
      <p>{project.description}</p>
      {error && <p className="error">{error}</p>}

      {isAdmin && (
        <Link to={`/projects/${id}/tasks/new`} className="btn btn-primary" style={{ marginBottom: '1rem' }}>
          + Create Task
        </Link>
      )}

      <h2>Tasks</h2>
      {tasks.length === 0 && <p>No tasks yet.</p>}

      {tasks.map((task) => {
        const canEdit =
          isAdmin || Number(task.assigned_to) === Number(user?.id);
        const isOverdue = task.status === 'overdue';

        return (
          <div key={task.id} className="card">
            <h3>{task.title}</h3>
            <p>{task.description}</p>
            <p>
              <span className={`badge badge-${task.status}`}>{task.status}</span>{' '}
              <span className={`badge badge-${task.priority}`}>{task.priority}</span>{' '}
              Due: {task.due_date}
            </p>
            <p>Assignee: {task.assignee?.name || task.assigned_to}</p>

            {canEdit && (
              <select
                value={task.status}
                onChange={(e) => updateStatus(task.id, e.target.value)}
              >
                {STATUSES.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            )}
            {isOverdue && !isAdmin && (
              <p style={{ fontSize: '0.85rem', color: '#e63946' }}>
                Overdue — only admin can close this task.
              </p>
            )}
          </div>
        );
      })}
    </div>
  );
}
