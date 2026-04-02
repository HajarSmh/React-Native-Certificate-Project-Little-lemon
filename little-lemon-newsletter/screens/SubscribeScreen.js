import { View, Text, Image, TextInput, Pressable, Alert, StyleSheet } from "react-native";
import { useState } from "react";

export default function SubscribeScreen() {
  const [email, setEmail] = useState("");

  const handleSubscribe = () => {
    Alert.alert("Thanks for subscribing, stay tuned!");
    setEmail("");
  };

  return (
    <View style={styles.container}>
      <Image
        source={require("../assets/logo.png")}
        style={styles.logo}
      />

      <Text style={styles.text}>
        Subscribe to our newsletter for our latest delicious recipes!
      </Text>

      <TextInput
        style={styles.input}
        placeholder="Enter your email"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        autoCapitalize="none"
      />

      <Pressable
        style={[
          styles.button,
          { backgroundColor: email ? "#495E57" : "#ccc" },
        ]}
        disabled={!email}
        onPress={handleSubscribe}
      >
        <Text style={styles.buttonText}>Subscribe</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    padding: 24,
    backgroundColor: "#fff",
  },
  logo: {
    width: 100,
    height: 100,
    marginVertical: 20,
  },
  text: {
    textAlign: "center",
    marginBottom: 20,
    fontSize: 14,
  },
  input: {
    width: "100%",
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    padding: 12,
    marginBottom: 20,
  },
  button: {
    paddingVertical: 12,
    paddingHorizontal: 40,
    borderRadius: 8,
  },
  buttonText: {
    color: "#fff",
    fontSize: 16,
  },
});
