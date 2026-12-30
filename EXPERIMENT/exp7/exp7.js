// Experiment 7: Connect to MongoDB and create studentDB database with students collection
const express = require('express');
const mongoose = require('mongoose');

const app = express();
app.use(express.json());

const DB_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/studentDB';
const COLLECTION = 'students';

// Connect to MongoDB
mongoose
  .connect(DB_URI)
  .then(() => console.log(`MongoDB connected -> studentDB.${COLLECTION}`))
  .catch((err) => console.error('MongoDB error:', err.message));

// Student schema and model (3rd argument pins exact collection name)
const studentSchema = new mongoose.Schema({
  name: { type: String, required: true },
  age: Number,
  course: String,
});

const Student = mongoose.model('Student', studentSchema, COLLECTION);

// Get all students
app.get('/students', async (req, res) => {
  try {
    const students = await Student.find();
    res.json(students);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Get one student
app.get('/students/:id', async (req, res) => {
  try {
    const student = await Student.findById(req.params.id);
    if (!student) return res.status(404).json({ message: 'Student not found' });
    res.json(student);
  } catch (err) {
    res.status(400).json({ message: 'Invalid id' });
  }
});

// Add a new student
app.post('/students', async (req, res) => {
  try {
    const student = await Student.create(req.body);
    res.status(201).json(student);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// Update a student
app.put('/students/:id', async (req, res) => {
  try {
    const student = await Student.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!student) return res.status(404).json({ message: 'Student not found' });
    res.json(student);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// Delete a student
app.delete('/students/:id', async (req, res) => {
  try {
    const student = await Student.findByIdAndDelete(req.params.id);
    if (!student) return res.status(404).json({ message: 'Student not found' });
    res.json({ message: 'Student deleted', student });
  } catch (err) {
    res.status(400).json({ message: 'Invalid id' });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}/students`));
