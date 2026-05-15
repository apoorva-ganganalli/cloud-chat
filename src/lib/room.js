import { db } from "./firebase";
import {
  collection,
  addDoc,
  getDocs,
  query,
  onSnapshot,
  serverTimestamp
} from "firebase/firestore";

// 🏠 Create room
export const createRoom = async (name, uid) => {
  return await addDoc(collection(db, "rooms"), {
    name,
    members: [uid],
    createdAt: serverTimestamp()
  });
};

// 📥 Get all rooms (real-time)
export const listenRooms = (callback) => {
  const q = query(collection(db, "rooms"));

  return onSnapshot(q, (snap) => {
    const rooms = snap.docs.map((doc) => ({
      id: doc.id,
      ...doc.data()
    }));

    callback(rooms);
  });
};
