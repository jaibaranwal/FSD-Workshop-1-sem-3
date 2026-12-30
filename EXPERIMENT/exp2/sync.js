const fs = require('fs');

// Create file
fs.writeFileSync('student.txt', 'This is experiment no. 2 in FSD workshop.', 'utf-8');
console.log('File is written successfully!\n');

// Read file
const data = fs.readFileSync('student.txt', 'utf-8');
console.log('File content is given as:', data, '\n');

// Update file
fs.appendFileSync('student.txt', '\nThis file contains details of section A.');
console.log('File is updated!');

const updatedData = fs.readFileSync('student.txt', 'utf-8');
console.log('Updated file content:', updatedData, '\n');

// Delete file
fs.writeFileSync('file.txt', 'This file is created for deletion purpose.', 'utf-8');
fs.unlinkSync('file.txt');
console.log('File deleted successfully!');

// Create folder
if (!fs.existsSync('FOLDER')) {
  fs.mkdirSync('FOLDER');
  console.log('New folder is created successfully!');
}

// Remove folder
if (fs.existsSync('FOLDER')) {
  fs.rmdirSync('FOLDER');
  console.log('Folder deleted successfully!');
}

// Check existence
if (fs.existsSync('student.txt')) {
  console.log('File exists!');
} else {
  console.log('File NOT found!');
}
