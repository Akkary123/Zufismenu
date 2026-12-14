import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import os from 'node:os'

// Find this computer's Wi-Fi/LAN address so the in-app QR code works on phones during the demo.
function lanIp() {
  for (const list of Object.values(os.networkInterfaces())) {
    for (const n of list || []) {
      if (n.family === 'IPv4' && !n.internal) return n.address
    }
  }
  return null
}

export default defineConfig({
  base: './',
  plugins: [react()],
  define: { __LAN_IP__: JSON.stringify(lanIp()) },
  server: { host: true, port: 5173 },
})
