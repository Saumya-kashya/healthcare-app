import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from "react-native";
import { useRouter } from "expo-router";

export default function Doctor() {
  const router = useRouter();

  const doctors = [
    { name: "Dr. Sharma", id: "sharma" },
    { name: "Dr. Mehta", id: "mehta" },
    { name: "Dr. Verma", id: "verma" },
    { name: "Dr. Gupta", id: "gupta" },
    { name: "Dr. Singh", id: "singh" },
    { name: "Dr. Khan", id: "khan" },
  ];

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Select Doctor 👨‍⚕️</Text>

      {doctors.map((doc, index) => (
        <View key={index} style={styles.card}>
          <Text style={styles.name}>{doc.name}</Text>

          <TouchableOpacity
            style={styles.button}
            onPress={() => router.push(`/chat?doctor=${doc.id}`)}
          >
            <Text style={styles.buttonText}>Chat</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.button}
            onPress={() => router.push(`/appointment?doctor=${doc.id}`)}
          >
            <Text style={styles.buttonText}>Book Appointment</Text>
          </TouchableOpacity>
        </View>
      ))}

      {/* View Appointments Button */}
      <TouchableOpacity
        style={[styles.button, { marginTop: 20, backgroundColor: "#2196F3" }]}
        onPress={() => router.push("/appointment")}
      >
        <Text style={styles.buttonText}>View Appointments 📋</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#f5f5f5",
  },
  title: {
    fontSize: 22,
    marginBottom: 20,
    textAlign: "center",
  },
  card: {
    backgroundColor: "#fff",
    padding: 20,
    marginBottom: 15,
    borderRadius: 10,
    elevation: 3,
  },
  name: {
    fontSize: 18,
    marginBottom: 10,
  },
  button: {
    backgroundColor: "#4CAF50",
    padding: 10,
    marginTop: 5,
    borderRadius: 5,
  },
  buttonText: {
    color: "#fff",
    textAlign: "center",
  },
});