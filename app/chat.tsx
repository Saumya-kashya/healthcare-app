import { View, Text, TextInput, Button, FlatList } from "react-native";
import { useState, useEffect } from "react";
import { useLocalSearchParams } from "expo-router";

import {
  getFirestore,
  collection,
  addDoc,
  onSnapshot,
  query,
  orderBy,
} from "firebase/firestore";

import app from "../firebaseConfig";

export default function Chat() {
  const { doctor } = useLocalSearchParams();

  const [text, setText] = useState("");
  const [messages, setMessages] = useState<any[]>([]);

  const db = getFirestore(app);
  const chatId = `chat_${doctor || "general"}`;

  // 📥 Load messages
  useEffect(() => {
    const q = query(
      collection(db, chatId),
      orderBy("createdAt", "desc")
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const data: any[] = [];
      snapshot.forEach((doc) => {
        data.push({ id: doc.id, ...doc.data() });
      });
      setMessages(data);
    });

    return unsubscribe;
  }, []);

  // 📤 Send message + 🤖 AI reply
  const sendMessage = async () => {
    if (text.trim() === "") return;

    const userMsg = text;
    setText("");

    // 👤 user message save
    await addDoc(collection(db, chatId), {
      text: userMsg,
      createdAt: new Date(),
      sender: "user",
    });

    // 🤖 AI reply logic
    let reply = "Please consult a doctor.";

    const msg = userMsg.toLowerCase();

    if (msg.includes("hello")) reply = "Hello! How can I help you?";
    else if (msg.includes("fever"))
      reply = "Take rest and drink plenty of fluids.";
    else if (msg.includes("pain"))
      reply = "You can take a mild painkiller.";
    else if (msg.includes("cold"))
      reply = "Stay warm and drink hot water.";

    // ⏱️ delay for realistic feel
    setTimeout(async () => {
      await addDoc(collection(db, chatId), {
        text: reply,
        createdAt: new Date(),
        sender: "bot",
      });
    }, 1000);
  };

  return (
    <View style={{ flex: 1, padding: 20 }}>
      <Text style={{ fontSize: 20 }}>
        Chat with Dr. {doctor || "Doctor"} 🤖
      </Text>

      <FlatList
        data={messages}
        keyExtractor={(item) => item.id}
        inverted
        renderItem={({ item }) => (
          <Text
            style={{
              padding: 10,
              marginVertical: 5,
              borderRadius: 8,
              backgroundColor:
                item.sender === "user" ? "#DCF8C6" : "#eee",
              alignSelf:
                item.sender === "user" ? "flex-end" : "flex-start",
            }}
          >
            {item.text}
          </Text>
        )}
      />

      <TextInput
        value={text}
        onChangeText={setText}
        placeholder="Type message..."
        style={{
          borderWidth: 1,
          padding: 10,
          marginVertical: 10,
          borderRadius: 5,
        }}
      />

      <Button title="Send" onPress={sendMessage} />
    </View>
  );
}