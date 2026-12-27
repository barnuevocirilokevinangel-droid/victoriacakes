import { browserSessionPersistence, connectAuthEmulator, initializeAuth } from 'firebase/auth'
import { app, emulating } from './firebase'

export const adminEmail = 'taller@victoriacakes-chimbote.firebaseapp.com'
export const adminUid = '7NGvoywzglThpKWB9m1UHBJGrj53'
export const auth = initializeAuth(app, { persistence: browserSessionPersistence })
if (emulating) connectAuthEmulator(auth, 'http://127.0.0.1:9198', { disableWarnings: true })
