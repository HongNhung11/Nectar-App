import React from "react";
import { View, Text, StyleSheet, Image, TouchableOpacity, StatusBar } from "react-native";

const SignInScreen = ({ navigation }) => {
  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />
      <Image source={require("../assets/nen.png")} style={styles.topImage} />
      <View style={styles.content}>
        <Text style={styles.title}>Get your groceries{"\n"}with nectar</Text>
        
        <TouchableOpacity style={styles.phoneRow} onPress={() => navigation.navigate("Number")}>
          <Image source={require("../assets/vung.png")} style={styles.flag} />
          <Text style={styles.code}>+880</Text>
        </TouchableOpacity>
        <View style={styles.line} />

        <Text style={styles.orText}>Or connect with social media</Text>

        <TouchableOpacity style={styles.googleBtn}>
          <Image source={require("../assets/google.png")} style={styles.socialIcon} />
          <Text style={styles.socialBtnText}>Continue with Google</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.fbBtn}>
          <Image source={require("../assets/fb.png")} style={styles.socialIcon} />
          <Text style={styles.socialBtnText}>Continue with Facebook</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },
  topImage: { width: "100%", height: 350, resizeMode: "cover" },
  content: { flex: 1, paddingHorizontal: 25, marginTop: 20 },
  title: { fontSize: 26, fontWeight: "600", color: "#181725", lineHeight: 32, marginBottom: 30 },
  phoneRow: { flexDirection: "row", alignItems: "center", paddingVertical: 10 },
  flag: { width: 30, height: 20, marginRight: 15 },
  code: { fontSize: 18, color: "#181725" },
  line: { height: 1, backgroundColor: "#E2E2E2", marginBottom: 35 },
  orText: { textAlign: "center", color: "#828282", marginBottom: 35 },
  googleBtn: { flexDirection: "row", alignItems: "center", backgroundColor: "#5383EC", paddingVertical: 18, borderRadius: 15, marginBottom: 20, paddingHorizontal: 25 },
  fbBtn: { flexDirection: "row", alignItems: "center", backgroundColor: "#4A66AC", paddingVertical: 18, borderRadius: 15, paddingHorizontal: 25 },
  socialIcon: { width: 22, height: 22 },
  socialBtnText: { color: "#fff", fontSize: 17, fontWeight: "600", flex: 1, textAlign: "center" },
});

export default SignInScreen;