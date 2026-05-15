import {
  View,
  Text,
  TextInput,
  Button,
  StyleSheet,
  FlatList,
} from "react-native";

import { useState, useEffect } from "react";
import { useLocalSearchParams } from "expo-router";

import {
  getFirestore,
  collection,
  addDoc,
  onSnapshot,
} from "firebase/firestore";

import app from "../firebaseConfig";

// ✅ TYPES
type AppointmentType = {
  id: string;
  name: string;
  doctor: string;
  date: string;
  time: string;
};

export default function Appointment() {
  // ✅ GET PARAMS
  const params = useLocalSearchParams();
  const doctor = params.doctor as string;

  const [name, setName] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");

  const [appointments, setAppointments] = useState<AppointmentType[]>([]);

  // 🔥 REAL-TIME FETCH
  useEffect(() => {
    const db = getFirestore(app);

    const unsubscribe = onSnapshot(
      collection(db, "appointments"),
      (snapshot) => {
        const list = snapshot.docs
          .map((doc) => ({
            id: doc.id,
            ...(doc.data() as Omit<AppointmentType, "id">),
          }))
          .filter((item) => item.doctor === doctor);

        setAppointments(list);
      }
    );

    return () => unsubscribe();
  }, [doctor]);

  // 📅 BOOK APPOINTMENT
  const bookAppointment = async () => {
    if (!name || !date || !time) {
      alert("Please fill all fields");
      return;
    }

    try {
      const db = getFirestore(app);

      await addDoc(collection(db, "appointments"), {
        name,
        doctor,
        date,
        time,
        createdAt: new Date(),
      });

      alert(`Appointment Booked with Dr. ${doctor}`);

      // ✅ RESET INPUTS
      setName("");
      setDate("");
      setTime("");
    } catch (error) {
      console.log(error);
      alert("Error booking appointment");
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        Book Appointment with Dr. {doctor}
      </Text>

      <TextInput
        placeholder="Your Name"
        value={name}
        onChangeText={setName}
        style={styles.input}
      />

      <TextInput
        placeholder="Date"
        value={date}
        onChangeText={setDate}
        style={styles.input}
      />

      <TextInput
        placeholder="Time"
        value={time}
        onChangeText={setTime}
        style={styles.input}
      />

      <Button title="Book Appointment" onPress={bookAppointment} />

      {/* 🔥 APPOINTMENT LIST */}
      <Text style={{ fontSize: 18, marginTop: 20 }}>
        Your Appointments 📋
      </Text>

      <FlatList
        data={appointments}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text>👤 {item.name}</Text>
            <Text>👨‍⚕️ Dr. {item.doctor}</Text>
            <Text>📅 {item.date}</Text>
            <Text>⏰ {item.time}</Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#f5f5f5",
  },

  title: {
    fontSize: 20,
    marginBottom: 20,
    textAlign: "center",
  },

  input: {
    borderWidth: 1,
    padding: 10,
    marginVertical: 10,
    borderRadius: 5,
    backgroundColor: "#fff",
  },

  card: {
    backgroundColor: "#fff",
    padding: 15,
    marginTop: 10,
    borderRadius: 10,
  },
});