import { networkInterfaces } from 'os';

const nets = networkInterfaces();
const results = {};

for (const name of Object.keys(nets)) {
  for (const net of nets[name]) {
    // Skip over non-IPv4 and internal (i.e. 127.0.0.1) addresses
    if (net.family === 'IPv4' && !net.internal) {
      if (!results[name]) {
        results[name] = [];
      }
      results[name].push(net.address);
    }
  }
}

console.log('Available IP addresses for React Native development:');
console.log('==================================================');
for (const name of Object.keys(results)) {
  console.log(`${name}:`);
  results[name].forEach(ip => {
    console.log(`  ${ip}`);
  });
}

console.log('\nTo use with React Native:');
console.log('1. Choose one of the IP addresses above');
console.log('2. Update services/authService.js with your IP address');
console.log('3. Make sure your device/emulator is on the same network');
console.log('4. Restart your React Native app'); 