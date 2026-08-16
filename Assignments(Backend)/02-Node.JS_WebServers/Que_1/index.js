const os = require("os");
console.log("Platform:", os.platform());
console.log("CPU Architecture:", os.arch());
const totalRAM = os.totalmem() / (1024 ** 3);
const freeRAM = os.freemem() / (1024 ** 3);
console.log("Total RAM:", totalRAM.toFixed(2), "GB");
console.log("Free RAM:", freeRAM.toFixed(2), "GB");
const uptime = os.uptime() / 3600;
console.log("System Uptime:", uptime.toFixed(2), "hours");