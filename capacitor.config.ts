import { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'app.keyscale.twa',
  appName: 'KeyScale - Music Theory',
  webDir: 'dist',
  server: {
    androidScheme: 'https',
    cleartext: false,
    allowNavigation: [
      'https://accounts.google.com',
      'https://oauth.googleusercontent.com',
      'https://nooohonqjxqbwaxdmgpq.supabase.co',
      'https://ubiquitous-tanuki-d6e0fb.netlify.app'
    ]
  },
  plugins: {
    SplashScreen: {
      launchShowDuration: 1500,
      backgroundColor: "#4f46e5",
      androidSplashResourceName: "splash",
      androidScaleType: "CENTER_CROP",
      showSpinner: true,
      spinnerColor: "#ffffff",
      androidSpinnerStyle: "large",
      iosSpinnerStyle: "large",
      splashFullScreen: true,
      splashImmersive: true
    },
    StatusBar: {
      style: 'LIGHT',
      backgroundColor: '#ffffff',
      overlay: false
    },
    EdgeToEdge: {
      backgroundColor: "#ffffff"
    },
    Keyboard: {
      resize: 'body',
      style: 'LIGHT',
      resizeOnFullScreen: false
    },
    App: {
      appendUserAgent: 'KeyScale-Native'
    }
  },
  android: {
    allowMixedContent: true,
    webContentsDebuggingEnabled: true,
    backgroundColor: '#ffffff',
    appendUserAgent: 'KeyScale-Android'
  }
};

export default config;
