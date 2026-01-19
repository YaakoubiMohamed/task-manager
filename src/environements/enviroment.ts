export interface FirebaseConfig {
  apiKey: string;
  authDomain: string;
  projectId: string;
  storageBucket: string;
  messagingSenderId: string;
  appId: string;
  measurementId?: string;
}

export interface Environment {
  production: boolean;
  firebaseConfig: FirebaseConfig;
}

export const environment: Environment = {
  production: false,
  firebaseConfig: {
    apiKey: 'AIzaSyANqFrD12-L4i410uiVyPaUHwFvuWFYGC4',
    authDomain: 'task-manager-e463f.firebaseapp.com',
    projectId: 'task-manager-e463f',
    storageBucket: 'task-manager-e463f.firebasestorage.app',
    messagingSenderId: '695502543065',
    appId: '1:695502543065:web:b971c8b83446b4903f06c8',
    measurementId: 'G-E3MB2LZPD0',
  },
};