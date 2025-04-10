import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.blueStone.flywayBusTicket',
  appName: 'flyway-bus-ticket',
  webDir: 'www',
  server: {
    cleartext: true,  // Allow HTTP requests in development
    androidScheme: "http"
  },
};



export default config;
