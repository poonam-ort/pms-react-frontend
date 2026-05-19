import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../api/client';
import { useAuth } from '../context/AuthContext';

export default function Projects() {
  const [projects, setProjects] = useState([]);
  const [error, setError] = useState('');
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const { isAdmin } = useAuth();

  const load = () => {
    api
      .projects()
      .then((res) => setProjects(res.data.projects))
      .catch((err) => setError(err.message));
  };

  useEffect(() => {
    load();
  }, []);

  const handleCreate = async (e) => {
    e.preventDefault();
    try {
      await api.createProject({ name, description });
      setName('');
      setDescription('');
      load();
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="container">
      <h1>Projects</h1>
      {error && <p className="error">{error}</p>}

      {isAdmin && (
        <div className="card">
          <h3>Create Project</h3>
          <form onSubmit={handleCreate}>
            <label>Name</label>
            <input value={name} onChange={(e) => setName(e.target.value)} required />
            <label>Description</label>
            <textarea value={description} onChange={(e) => setDescription(e.target.value)} />
            <button type="submit" className="btn btn-primary">
              Create
            </button>
          </form>
        </div>
      )}

      {projects.map((p) => (
        <div key={p.id} className="card">
          <h2>
            <Link to={`/projects/${p.id}`}>{p.name}</Link>
          </h2>
          <p>{p.description}</p>
          <small>{p.tasks_count ?? p.tasks?.length ?? 0} tasks</small>
        </div>
      ))}
    </div>
  );
}

