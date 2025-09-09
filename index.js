const express = require('express')
   const mongoose = require('mongoose')
  const app = express();
const PORT = 3000;

app.use(express.json())
    mongoose.connect('mongodb://127.0.0.1:27017/TaskDB', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log('✅ Connected to MongoDB'))
   .catch((err) => console.error('❌ MongoDB connection error:', err));

const taskSchema = new mongoose.Schema({
     title: { type: String, required: true },
  description: String,
     status: { type: String, default: 'pending' },
  dueDate: Date
})
     const Task = mongoose.model('Task', taskSchema);
app.post('/tasks', async (req, res) => {
  try {
       const task = await Task.create(req.body);
    res.status(201).json(task);
  }   catch (err) {
    res.status(400).json({ error: err.message });
  }
})
    app.get('/tasks', async (req, res) => {
  try {
    const filter = {};
    if (req.query.status) filter.status = req.query.status;
       if (req.query.dueDate) filter.dueDate = { $lte: new Date(req.query.dueDate) };

    const tasks = await Task.find(filter);
    res.json(tasks);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
})
app.put('/tasks/:id', async (req, res) => {
  try {
       const task = await Task.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!task) return res.status(404).json({ error: 'Task not found' });
       res.json(task);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
})
       app.delete('/tasks/:id', async (req, res) => {
  try {
       const deleted = await Task.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ error: 'Task not found' });
    res.json({ message: 'Task deleted successfully' });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
})
       app.listen(PORT, () => {
     console.log(`Server running at http://localhost:${PORT}`);
})
