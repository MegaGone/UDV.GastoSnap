import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'gt.edu.udv.gastosnap',
  appName: 'GastoSnap',
  webDir: 'www',
  server: {
    androidScheme: 'http'
  }
};

export default config;
