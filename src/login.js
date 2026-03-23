import React, { useState } from "react";
import { View, Text, StyleSheet, Image, ImageBackground, TouchableOpacity, TextInput, StatusBar, Dimensions, SafeAreaView, KeyboardAvoidingView, Platform } from "react-native";
import { Ionicons } from "@expo/vector-icons";

const { width, height } = Dimensions.get("window");

export default function LoginScreen({ navigation }) {
  const [passwordHidden, setPasswordHidden] = useState(true);

  return (
    <View style={styles.container}>
      <StatusBar translucent backgroundColor="transparent" barStyle="dark-content" />

      <ImageBackground
        source={require("../assets/nen.png")}
        style={styles.backgroundImage}
        resizeMode="cover"
      >
        <View style={styles.blurOverlay} />
      </ImageBackground>

      <SafeAreaView style={styles.safeArea}>
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
          <Ionicons name="chevron-back" size={28} color="#181725" />
        </TouchableOpacity>

        <KeyboardAvoidingView
          behavior={Platform.OS === "ios" ? "padding" : "height"}
          style={{ flex: 1 }}
        >
          <View style={styles.content}>
            <Image
              source={require("../assets/carrotmau.png")}
              style={styles.carrotIcon}
              resizeMode="contain"
            />

            <Text style={styles.title}>Logging</Text>
            <Text style={styles.subtitle}>Enter your emails and password</Text>

            <View style={styles.inputContainer}>
              <Text style={styles.label}>Email</Text>
              <TextInput style={styles.textInput} placeholder="imshuvo97@gmail.com" keyboardType="email-address" autoCapitalize="none" />
              <View style={styles.underline} />
            </View>

            <View style={styles.inputContainer}>
              <Text style={styles.label}>Password</Text>
              <View style={styles.passwordRow}>
                <TextInput style={[styles.textInput, { flex: 1 }]} placeholder="••••••••" secureTextEntry={passwordHidden} />
                <TouchableOpacity onPress={() => setPasswordHidden(!passwordHidden)}>
                  <Ionicons name={passwordHidden ? "eye-off" : "eye"} size={22} color="#7C7C7C" />
                </TouchableOpacity>
              </View>
              <View style={styles.underline} />
            </View>

            <TouchableOpacity style={styles.forgotButton}>
              <Text style={styles.forgotText}>Forgot Password?</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.loginButton} onPress={() => {}}>
              <Text style={styles.loginText}>Log In</Text>
            </TouchableOpacity>

            <View style={styles.signupContainer}>
              <Text style={styles.signupText1}>Don’t have an account? </Text>
              <TouchableOpacity onPress={() => navigation.navigate("SignUp")}>
                <Text style={styles.signupText2}>Singup</Text>
              </TouchableOpacity>
            </View>
          </View>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },
  backgroundImage: { position: "absolute", width, height },
  blurOverlay: { ...StyleSheet.absoluteFillObject, backgroundColor: "rgba(255, 255, 255, 0.9)" },
  safeArea: { flex: 1 },
  backButton: { paddingLeft: 20, paddingVertical: 15 },
  content: { flex: 1, paddingHorizontal: 25, marginTop: height * 0.05 },
  carrotIcon: { width: 50, height: 50, marginBottom: 50, alignSelf: "center" },
  title: { fontSize: 26, fontWeight: "600", color: "#181725", marginBottom: 15 },
  subtitle: { fontSize: 16, color: "#7C7C7C", marginBottom: 40 },
  inputContainer: { width: "100%", marginBottom: 30 },
  label: { fontSize: 16, color: "#7C7C7C", fontWeight: "600", marginBottom: 8 },
  textInput: { fontSize: 18, color: "#181725", paddingVertical: 5 },
  passwordRow: { flexDirection: "row", alignItems: "center" },
  underline: { height: 1, backgroundColor: "#E2E2E2", marginTop: 5 },
  forgotButton: { alignSelf: "flex-end", marginBottom: 30 },
  forgotText: { color: "#181725", fontSize: 14, fontWeight: "500" },
  loginButton: { backgroundColor: "#53B175", width: "100%", paddingVertical: 18, borderRadius: 15, alignItems: "center", marginBottom: 25 },
  loginText: { color: "#fff", fontSize: 18, fontWeight: "600" },
  signupContainer: { flexDirection: "row", justifyContent: "center", alignItems: "center" },
  signupText1: { fontSize: 14, color: "#181725", fontWeight: "500" },
  signupText2: { fontSize: 14, color: "#53B175", fontWeight: "600" },
});