import { db } from "./firebase";

import {
  collection,
  addDoc,
  onSnapshot,
  serverTimestamp
} from "firebase/firestore";

// 💬 Send message
export const sendMessage = async (roomId, senderId, text) => {
  try {
    await addDoc(collection(db, `rooms/${roomId}/messages`), {
      text,
      senderId,
      createdAt: serverTimestamp()
    });
  } catch (err) {
    console.log("Send Error:", err);
  }
};

// 👀 Listen messages safely
export const listenMessages = (roomId, callback) => {
  try {
    const ref = collection(db, `rooms/${roomId}/messages`);

    return onSnapshot(ref, (snapshot) => {
      const messages = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data()
      }));

      callback(messages);
    });
  } catch (err) {
    console.log("Listener Error:", err);
  }
};
