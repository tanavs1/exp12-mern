const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(express.json());
app.use(express.static(path.join(__dirname)));

// In-memory collection simulating MongoDB Atlas collection
let tasksCollection = [
  { id: 1, title: 'Configure MongoDB Atlas cluster and connection URI', category: 'Database', priority: 'High', completed: true },
  { id: 2, title: 'Build Express API routes for task CRUD operations', category: 'Backend', priority: 'High', completed: true },
  { id: 3, title: 'Implement React state hooks and filter buttons', category: 'Frontend', priority: 'Medium', completed: false },
  { id: 4, title: 'Deploy production build to cloud hosting environment', category: 'DevOps', priority: 'Low', completed: false }
];

// REST API Routes
app.get('/api/tasks', (req, res) => {
  res.json(tasksCollection);
});

app.post('/api/tasks', (req, res) => {
  const { title, category, priority } = req.body;
  if (!title) return res.status(400).json({ error: 'Title required' });

  const newTask = {
    id: Date.now(),
    title,
    category: category || 'Frontend',
    priority: priority || 'Medium',
    completed: false
  };

  tasksCollection.unshift(newTask);
  res.status(201).json(newTask);
});

app.patch('/api/tasks/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const task = tasksCollection.find(t => t.id === id);
  if (!task) return res.status(404).json({ error: 'Task not found' });

  task.completed = !task.completed;
  res.json(task);
});

app.delete('/api/tasks/:id', (req, res) => {
  const id = parseInt(req.params.id);
  tasksCollection = tasksCollection.filter(t => t.id !== id);
  res.json({ success: true, id });
});

app.listen(PORT, () => {
  console.log(`MERN server running on port ${PORT}`);
});
