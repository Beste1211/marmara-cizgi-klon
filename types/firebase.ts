import type { Auth } from 'firebase/auth'
import type { Firestore } from 'firebase/firestore'

/** plugins/firebase.client.ts tarafından sağlanan servisler */
export interface FirebaseServices {
  auth: Auth
  db: Firestore
}
