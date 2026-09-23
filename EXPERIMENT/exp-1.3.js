console.log("Start");

process.nextTick(() => {
  console.log("process.nextTick callback");
});

setTimeout(() => {
  console.log("setTimeout callback");
}, 0);

setImmediate(() => {
  console.log("setImmediate callback");
});

console.log("End");
