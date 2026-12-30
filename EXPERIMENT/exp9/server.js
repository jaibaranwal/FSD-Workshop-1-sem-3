// Experiment 9: REST API using Express and MongoDB (Mongoose)
const express = require('express');
const mongoose = require('mongoose');

const app = express();
app.use(express.json());

const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/studentDB';
const PORT = process.env.PORT || 3000;

mongoose
  .connect(MONGO_URI)
  .then(() => console.log('MongoDB connected to studentDB'))
  .catch((err) => console.error('MongoDB connection error:', err.message));

const studentSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    branch: { type: String, required: true, trim: true },
    semester: { type: Number, required: true, min: 1, max: 8 },
    cgpa: { type: Number, required: true, min: 0, max: 10 },
  },
  { timestamps: true }
);

const Student = mongoose.model('Student', studentSchema, 'students');

// POST /students - Add a new student
app.post('/students', async (req, res) => {
  try {
    const { name, branch, semester, cgpa } = req.body;
    if (!name || !branch || semester === undefined || cgpa === undefined) {
      return res.status(400).json({ error: 'name, branch, semester and cgpa are required' });
    }
    const student = await Student.create({ name, branch, semester, cgpa });
    res.status(201).json(student);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// GET /students - Retrieve all students
app.get('/students', async (req, res) => {
  try {
    const students = await Student.find();
    res.json(students);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// PUT /students/:id - Update a student by ID
app.put('/students/:id', async (req, res) => {
  try {
    const student = await Student.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!student) return res.status(404).json({ error: 'Student not found' });
    res.json(student);
  } catch (err) {
    res.status(400).json({ error: 'Invalid student ID or data' });
  }
});

// DELETE /students/:id - Delete a student by ID
app.delete('/students/:id', async (req, res) => {
  try {
    const deleted = await Student.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ error: 'Student not found' });
    res.json({ message: 'Student deleted', student: deleted });
  } catch (err) {
    res.status(400).json({ error: 'Invalid student ID' });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}/students`);
});
