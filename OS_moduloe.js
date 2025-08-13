
const os = require('os');

var totalMemory = os.totalmem();
var totalfreeMemory = os.freemem();

//console.log('Total Memory: ' + totalMemory);

//Template strings
//ES6 / ES2015
console.log(`Total Memory: ${totalMemory}`);
console.log(`Free Memory: ${freememMemory}`);
