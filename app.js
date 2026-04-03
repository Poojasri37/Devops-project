const express = require('express');
const path = require('path');

const app = express();
const port = 3000;

app.use(express.static(__dirname));
app.use(express.json());

let tasks = [];

app.get('/tasks', (req, res) => {
  res.json(tasks);
});

app.post('/tasks', (req, res) => {
  const task = { id: Date.now(), text: req.body.text };
  tasks.push(task);
  res.status(201).json(task);
});

app.delete('/tasks/:id', (req, res) => {
  const idStr = req.params.id;
  tasks = tasks.filter(t => t.id.toString() !== idStr);
  res.sendStatus(204);
});

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

app.listen(port, () => {
  console.log(`App running at http://localhost:${port}`);
});
