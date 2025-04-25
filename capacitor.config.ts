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
      androidScaleType: "CENTER_CROP",
      showSpinner: false,
      splashFullScreen: true,
      splashImmersive: true,
      backgroundColor: "#0054e9",
    },
    CustomURLScheme: {
      scheme: 'myapp',
      androidScheme: 'myapp'
    }
  }
};

export default config;
