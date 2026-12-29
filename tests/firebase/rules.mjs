import { readFileSync } from "node:fs";
import { test, after, before } from "node:test";
import {
  initializeTestEnvironment,
  assertFails,
  assertSucceeds,
} from "@firebase/rules-unit-testing";
import {
  doc,
  setDoc,
  getDoc,
  getDocs,
  collection,
  deleteDoc,
  serverTimestamp,
} from "firebase/firestore";
let env;
before(async () => {
  env = await initializeTestEnvironment({
    projectId: "demo-lumo",
    firestore: {
      host: "127.0.0.1",
      port: 8080,
      rules: readFileSync("firebase/firestore.rules", "utf8"),
    },
  });
});
after(async () => {
  await env?.cleanup();
});
const owner = () =>
  env.authenticatedContext("learner-a", { email_verified: true }).firestore();
const consent = (db) =>
  setDoc(doc(db, "users/learner-a/policy/adult-pilot"), {
    version: "adult-pilot-2026-10-11",
    adult: true,
    acceptedAt: serverTimestamp(),
  });
const record = {
  version: 1,
  revision: 1,
  value: "[]",
  updatedAt: serverTimestamp(),
};
test("anonymous and unverified accounts cannot read or create private data", async () => {
  for (const db of [
    env.unauthenticatedContext().firestore(),
    env
      .authenticatedContext("learner-a", { email_verified: false })
      .firestore(),
  ]) {
    await assertFails(
      getDoc(doc(db, "users/learner-a/state/lumo.preview.notes.v1")),
    );
    await assertFails(consent(db));
  }
});
test("eligibility acknowledgement is required and cannot be forged for another user or overwritten", async () => {
  const db = owner();
  await assertFails(
    setDoc(doc(db, "users/learner-a/state/lumo.preview.notes.v1"), record),
  );
  await assertFails(
    setDoc(doc(db, "users/learner-a/policy/adult-pilot"), {
      version: "adult-pilot-2026-10-11",
      adult: true,
      acceptedAt: new Date(0),
    }),
  );
  await assertSucceeds(consent(db));
  await assertFails(consent(db));
});
test("verified owner can save, list, read and remove their own records", async () => {
  const db = owner();
  const ref = doc(db, "users/learner-a/state/lumo.preview.notes.v1");
  await assertSucceeds(setDoc(ref, record));
  await assertFails(setDoc(ref, record));
  await assertSucceeds(setDoc(ref, { ...record, revision: 2 }));
  await assertFails(setDoc(ref, { ...record, revision: 4 }));
  await assertSucceeds(getDoc(ref));
  await assertSucceeds(getDocs(collection(db, "users/learner-a/state")));
  await assertSucceeds(deleteDoc(ref));
});
test("another verified learner cannot read, list, write or delete the owner's state or policy", async () => {
  const db = env
    .authenticatedContext("learner-b", { email_verified: true })
    .firestore();
  const ref = doc(db, "users/learner-a/state/lumo.preview.notes.v1");
  await assertFails(getDoc(ref));
  await assertFails(getDocs(collection(db, "users/learner-a/state")));
  await assertFails(setDoc(ref, record));
  await assertFails(deleteDoc(ref));
  await assertFails(consent(db));
});
test("unknown keys, injected roles, oversized payloads, missing fields and fake timestamps are denied", async () => {
  const db = owner();
  const ref = doc(db, "users/learner-a/state/lumo.planner.v1");
  await assertFails(setDoc(doc(db, "users/learner-a/state/admin"), record));
  await assertFails(setDoc(ref, { ...record, role: "admin" }));
  await assertFails(setDoc(ref, { ...record, value: "x".repeat(65001) }));
  await assertFails(setDoc(ref, { version: 1, revision: 1, value: "{}" }));
  await assertFails(setDoc(ref, { ...record, updatedAt: new Date(0) }));
  await assertFails(
    setDoc(doc(db, "users/learner-a/roles/admin"), { admin: true }),
  );
  await assertFails(getDocs(collection(db, "users")));
});
