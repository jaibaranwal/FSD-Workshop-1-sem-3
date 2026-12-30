// DOM-like Event Handling Simulation in Node.js
const { EventEmitter } = require('events');

class Button extends EventEmitter {}

const btn = new Button();

btn.on('click', () => {
  console.log('Button Clicked!');
});

btn.on('mouseover', () => {
  console.log('Mouse is over the button.');
});

btn.emit('click');
btn.emit('mouseover');
