// src/lib/firestoreService.js
import { db } from "./firebase";
import { doc, setDoc, addDoc, collection } from "firebase/firestore";

// USERS
export async function createUser(uid, lang = "en") {
  await setDoc(doc(db, "users", uid), {
    uid,
    createdAt: new Date().toISOString(),
    lang,
  });
}

// STREAKS
export async function updateStreak(uid, date) {
  const streakRef = doc(db, "streaks", uid);
  await setDoc(
    streakRef,
    {
      uid,
      dates: [date], // In production, merge with existing dates
      lastUpdated: new Date().toISOString(),
    },
    { merge: true }
  );
}

// JOURNALS
export async function addJournal(uid, text) {
  const id = Date.now();
  await setDoc(doc(db, "journals", `${uid}_${id}`), {
    id,
    uid,
    text,
    createdAt: new Date().toISOString(),
  });
}

// STORIES
export async function addStory(uid, text) {
  const id = Date.now();
  await setDoc(doc(db, "stories", `${uid}_${id}`), {
    id,
    uid,
    text,
    approved: false,
    createdAt: new Date().toISOString(),
  });
}

// THERAPISTS
export async function addTherapist(id, name, specialties, languages, verified, contact) {
  await setDoc(doc(db, "therapists", id), {
    id,
    name,
    specialties,
    languages,
    verified,
    contact,
  });
}

// CONNECT REQUESTS
export async function addConnectRequest(studentUid, therapistId, sharedMetrics = true) {
  const id = Date.now();
  await setDoc(doc(db, "connectRequests", `${studentUid}_${id}`), {
    studentUid,
    therapistId,
    sharedMetrics,
    status: "pending",
    createdAt: new Date().toISOString(),
  });
}

// GROUPS
export async function addGroup(id, title, mentorId, schedule, capacity, desc) {
  await setDoc(doc(db, "groups", id), {
    id,
    title,
    mentorId,
    schedule,
    capacity,
    desc,
  });
}

// NOTIFICATIONS
export async function addNotification(userId, title, body, link) {
  const notifId = Date.now();
  await setDoc(doc(db, "notifications", userId, `${notifId}`), {
    title,
    body,
    link,
    time: new Date().toISOString(),
    read: false,
  });
}
