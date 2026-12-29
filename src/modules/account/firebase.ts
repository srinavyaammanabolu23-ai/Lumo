import { initializeApp, getApps } from "firebase/app";
import {
  getAuth,
  setPersistence,
  browserSessionPersistence,
  connectAuthEmulator,
} from "firebase/auth";
import {
  initializeFirestore,
  memoryLocalCache,
  connectFirestoreEmulator,
} from "firebase/firestore";
let services: Promise<ReturnType<typeof initialize>> | null = null;
function initialize() {
  const config = {
    apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
    authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
    projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
    appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
  };
  if (Object.values(config).some((v) => !v))
    throw new Error("Firebase account configuration is missing.");
  const app =
    getApps()[0] ??
    initializeApp({
      apiKey: config.apiKey!,
      authDomain: config.authDomain!,
      projectId: config.projectId!,
      appId: config.appId!,
    });
  const auth = getAuth(app);
  const db = initializeFirestore(app, { localCache: memoryLocalCache() });
  if (process.env.NEXT_PUBLIC_FIREBASE_EMULATORS === "true") {
    if (!/^(localhost|127\.0\.0\.1)$/.test(window.location.hostname))
      throw new Error("Emulators are restricted to loopback.");
    connectAuthEmulator(auth, "http://127.0.0.1:9099", {
      disableWarnings: true,
    });
    connectFirestoreEmulator(db, "127.0.0.1", 8080);
  }
  return { auth, db };
}
export function getFirebase() {
  if (typeof window === "undefined")
    throw new Error("Firebase browser client requested on server");
  services ??= (async () => {
    const result = initialize();
    await setPersistence(result.auth, browserSessionPersistence);
    return result;
  })();
  return services;
}
