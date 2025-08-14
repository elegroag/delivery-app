import { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.example.deliveryapp',
  appName: 'Delivery App',
  webDir: 'dist',
  plugins: {
    CapacitorSQLite: {
      iosDatabaseLocation: 'Library/CapacitorDatabase',
      iosIsEncryption: false,
      iosKeychainPrefix: 'delivery-app',
      iosBiometric: {
        biometricAuth: false,
        biometricTitle: "Biometric login"
      },
      androidIsEncryption: false,
      androidBiometric: {
        biometricAuth: false,
        biometricTitle: "Biometric login",
        biometricSubTitle: "Log in using your biometric"
      }
    }
  }
};

export default config;