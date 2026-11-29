const { spawn } = require('node:child_process');
const { networkInterfaces } = require('node:os');

function isPrivateIpv4(address) {
  const parts = address.split('.').map(Number);
  return parts[0] === 10 ||
    (parts[0] === 172 && parts[1] >= 16 && parts[1] <= 31) ||
    (parts[0] === 192 && parts[1] === 168);
}

const candidates = Object.entries(networkInterfaces())
  .flatMap(([name, addresses]) => (addresses ?? [])
    .filter((address) => address.family === 'IPv4' && !address.internal && isPrivateIpv4(address.address))
    .map((address) => ({ name, address: address.address })))
  .sort((a, b) => Number(/wi-?fi|wireless|wlan/i.test(b.name)) - Number(/wi-?fi|wireless|wlan/i.test(a.name)));

const lanAddress = candidates[0]?.address;
if (lanAddress && !process.env.REACT_NATIVE_PACKAGER_HOSTNAME) {
  process.env.REACT_NATIVE_PACKAGER_HOSTNAME = lanAddress;
  console.log(`Expo LAN: ${lanAddress} (celular e PC precisam estar na mesma rede)`);
} else if (!lanAddress) {
  console.warn('Nenhum endereço IPv4 de rede local encontrado. Use npm run start:tunnel se o QR code apontar para 127.0.0.1.');
}

const child = spawn(process.execPath, [require.resolve('expo/bin/cli'), 'start', '--host', 'lan', ...process.argv.slice(2)], {
  stdio: 'inherit',
  env: process.env,
});

child.on('exit', (code) => {
  process.exitCode = code ?? 1;
});
