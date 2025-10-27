import { initializeApp } from 'firebase/app';
import { getDatabase, ref } from 'firebase/database';

const firebaseConfig = {
    apiKey: "AIzaSyCIVsWw2zt7FJE2KLDGfNJn4OJarFu-V90",
    authDomain: "smart-waste-f2ca9.firebaseapp.com",
    databaseURL: "https://smart-waste-f2ca9-default-rtdb.firebaseio.com",
    projectId: "smart-waste-f2ca9",
    storageBucket: "smart-waste-f2ca9.appspot.com",
    messagingSenderId: "YOUR_SENDER_ID",
    appId: "YOUR_APP_ID"
};

const app = initializeApp(firebaseConfig);
export const database = getDatabase(app);
export const binRef = ref(database, 'bin-1');

export default app;