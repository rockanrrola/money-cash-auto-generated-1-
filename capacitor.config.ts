
import { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: '',
  appName: 'MONEY CASH',
  webDir: 'dist',
  bundledWebRuntime: false,
  plugins: {
    SplashScreen: {
      launchShowDuration: 2000,
      backgroundColor: "#000000",
      showSpinner: false
    }
  }
};

export default config;
