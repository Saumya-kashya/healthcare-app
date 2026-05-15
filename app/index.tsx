import { View, Text, Button } from "react-native";
import { useRouter } from "expo-router";

export default function Home() {
  const router = useRouter();

  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Text style={{ fontSize: 24, marginBottom: 20 }}>
        Healthcare App 🏥
      </Text>

      {/* 🔐 LOGIN */}
      <Button title="Login" onPress={() => router.push("/login")} />

      <View style={{ marginTop: 10 }} />

      {/* 📝 SIGNUP */}
      <Button title="Signup" onPress={() => router.push("/signup")} />

      <View style={{ marginTop: 10 }} />

      {/* 👨‍⚕️ DOCTOR */}
      <Button title="View Doctors" onPress={() => router.push("/doctor")} />

      <View style={{ marginTop: 10 }} />

      {/* 💬 CHAT */}
      <Button
        title="Chat with Doctor"
        onPress={() => router.push("/chat")}
      />
    </View>
  );
}