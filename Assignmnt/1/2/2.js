const EventEmitter = require('events');
const studentEvents = new EventEmitter();

studentEvents.on('login', () => {
  console.log("Student logged successfully");
});

studentEvents.on('assignment', () => {
  console.log("Assignment submitted");
});

studentEvents.on('logout', () => {
  console.log("Student logged out");
});

studentEvents.on('exit', () => {
  console.log("Exiting application");
  process.exit();
});

studentEvents.emit('login');
studentEvents.emit('assignment');
studentEvents.emit('logout');
studentEvents.emit('exit');
