import React from "react";
import { View, Text, StyleSheet, Image, ImageBackground, TouchableOpacity, StatusBar } from "react-native";

const OnboardingScreen = ({ navigation }) => {
  return (
    <ImageBackground source={require("../assets/onbording.png")} style={styles.container}>
      <StatusBar translucent backgroundColor="transparent" />
      <View style={styles.overlay} />
      <View style={styles.content}>
        <Image source={require("../assets/carrot.png")} style={styles.carrot} />
        <Text style={styles.title}>Welcome{"\n"}to our store</Text>
        <Text style={styles.desc}>Get your groceries in as fast as one hour</Text>
        <TouchableOpacity style={styles.button} onPress={() => navigation.navigate("SignIn")}>
          <Text style={styles.buttonText}>Get Started</Text>
        </TouchableOpacity>
      </View>
    </ImageBackground>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  overlay: { ...StyleSheet.absoluteFillObject, backgroundColor: "rgba(0,0,0,0.3)" },
  content: { flex: 1, justifyContent: "flex-end", alignItems: "center", paddingBottom: 80, paddingHorizontal: 30 },
  carrot: { width: 50, height: 50, marginBottom: 15, resizeMode: "contain" },
  title: { fontSize: 40, fontWeight: "600", color: "#fff", textAlign: "center", lineHeight: 45 },
  desc: { fontSize: 14, color: "#eee", textAlign: "center", marginTop: 10, marginBottom: 35 },
  button: { backgroundColor: "#53B175", width: "100%", paddingVertical: 18, borderRadius: 15, alignItems: "center" },
  buttonText: { color: "#fff", fontSize: 18, fontWeight: "600" },
});

export default OnboardingScreen;