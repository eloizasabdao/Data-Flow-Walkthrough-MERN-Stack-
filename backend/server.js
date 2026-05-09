const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Subtask 1.3: MongoDB Connection (Replace <db_uri> with your local or Atlas URI)
mongoose.connect('mongodb://127.0.0.1:27017/studentDB')
    .then(() => console.log("MongoDB Connected..."))
    .catch(err => console.log(err));

// Subtask 2.1: Simple Schema
const studentSchema = new mongoose.Schema({
    name: String,
    course: String
});
const Student = mongoose.model('Student', studentSchema);

// Subtask 2.2: POST API
app.post('/students', async (req, res) => {
    try {
        const newStudent = new Student(req.body);
        await newStudent.save();
        res.status(201).json({ message: "Student saved successfully!" });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Subtask 2.3: GET API
app.get('/students', async (req, res) => {
    try {
        const students = await Student.find();
        res.json(students);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

const PORT = 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));