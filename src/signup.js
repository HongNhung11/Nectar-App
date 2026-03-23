import React, { useState } from "react";
import { View, Text, StyleSheet, Image, ImageBackground, TouchableOpacity, TextInput, StatusBar, Dimensions, SafeAreaView, KeyboardAvoidingView, Platform, ScrollView } from "react-native";
import { Ionicons, MaterialIcons } from "@expo/vector-icons";

const { width, height } = Dimensions.get("window");

export default function SignUpScreen({ navigation }) {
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
          <ScrollView style={styles.contentScroll} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
            <Image
              source={require("../assets/carrotmau.png")}
              style={styles.carrotIcon}
              resizeMode="contain"
            />

            <Text style={styles.title}>Sign Up</Text>
            <Text style={styles.subtitle}>Enter your credentials to continue</Text>

            <View style={styles.inputContainer}>
              <Text style={styles.label}>Username</Text>
              <TextInput style={styles.textInput} placeholder="Afsar Hossen Shuvo" />
              <View style={styles.underline} />
            </View>

            <View style={styles.inputContainer}>
              <Text style={styles.label}>Email</Text>
              <View style={styles.emailRow}>
                <TextInput style={[styles.textInput, { flex: 1 }]} placeholder="imshuvo97@gmail.com" keyboardType="email-address" autoCapitalize="none" />
                <MaterialIcons name="check-circle" size={22} color="#53B175" />
              </View>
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

            <View style={styles.termsContainer}>
              <Text style={styles.termsText1}>By continuing you agree to our </Text>
              <TouchableOpacity>
                <Text style={styles.termsTextLink}>Terms of Service</Text>
              </TouchableOpacity>
              <Text style={styles.termsText1}> and </Text>
              <TouchableOpacity>
                <Text style={styles.termsTextLink}>Privacy Policy</Text>
              </TouchableOpacity>
            </View>

            <TouchableOpacity style={styles.signUpButton} onPress={() => {}}>
              <Text style={styles.signUpText}>Sign Up</Text>
            </TouchableOpacity>

            <View style={styles.loginContainer}>
              <Text style={styles.loginText1}>Already have an account? </Text>
              <TouchableOpacity onPress={() => navigation.navigate("Login")}>
                <Text style={styles.loginText2}>Singup</Text>
              </TouchableOpacity>
            </View>
          </ScrollView>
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
  contentScroll: { flex: 1 },
  content: { paddingHorizontal: 25, marginTop: height * 0.05, paddingBottom: 40 },
  carrotIcon: { width: 50, height: 50, marginBottom: 50, alignSelf: "center" },
  title: { fontSize: 26, fontWeight: "600", color: "#181725", marginBottom: 15 },
  subtitle: { fontSize: 16, color: "#7C7C7C", marginBottom: 40 },
  inputContainer: { width: "100%", marginBottom: 30 },
  label: { fontSize: 16, color: "#7C7C7C", fontWeight: "600", marginBottom: 8 },
  textInput: { fontSize: 18, color: "#181725", paddingVertical: 5 },
  emailRow: { flexDirection: "row", alignItems: "center" },
  passwordRow: { flexDirection: "row", alignItems: "center" },
  underline: { height: 1, backgroundColor: "#E2E2E2", marginTop: 5 },
  termsContainer: { flexDirection: "row", flexWrap: "wrap", justifyContent: "flex-start", alignItems: "center", marginBottom: 30 },
  termsText1: { fontSize: 14, color: "#7C7C7C", lineHeight: 22 },
  termsTextLink: { fontSize: 14, color: "#53B175", lineHeight: 22, fontWeight: "500" },
  signUpButton: { backgroundColor: "#53B175", width: "100%", paddingVertical: 18, borderRadius: 15, alignItems: "center", marginBottom: 25 },
  signUpText: { color: "#fff", fontSize: 18, fontWeight: "600" },
  loginContainer: { flexDirection: "row", justifyContent: "center", alignItems: "center" },
  loginText1: { fontSize: 14, color: "#181725", fontWeight: "500" },
  loginText2: { fontSize: 14, color: "#53B175", fontWeight: "600" },
});