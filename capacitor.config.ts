import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.blueStone.flywayBusTicket',
  appName: 'Flyway',
  webDir: 'www',
  server: {
    cleartext: true, 
    androidScheme: "http"
  },
  plugins: {
    SplashScreen: {
      launchAutoHide: true,
      backgroundColor: "#00bbff",
      showSpinner: false
    },
    CustomURLScheme: {
      scheme: 'myapp',
      androidScheme: 'myapp'
    }
  }
};

export default config;
