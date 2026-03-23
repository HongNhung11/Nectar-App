import React, { useState, useRef, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  ImageBackground,
  TouchableOpacity,
  TextInput,
  StatusBar,
  Dimensions,
  SafeAreaView,
  KeyboardAvoidingView,
  Platform,
  Keyboard
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

const { width, height } = Dimensions.get("window");

export default function VerificationScreen({ navigation }) {
  const [code, setCode] = useState("");
  const inputRef = useRef(null);

  useEffect(() => {

    const timer = setTimeout(() => {
      if (inputRef.current) {
        inputRef.current.focus();
      }
    }, 100);

    return () => clearTimeout(timer);
  }, []);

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
        {/* Nút Back */}
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
          <Ionicons name="chevron-back" size={28} color="#181725" />
        </TouchableOpacity>

        <KeyboardAvoidingView
          behavior={Platform.OS === "ios" ? "padding" : "height"}
          style={{ flex: 1 }}
        >
          <View style={styles.mainContent}>
            <Text style={styles.headerText}>Enter your 4-digit code</Text>
            
            <Text style={styles.label}>Code</Text>
            
            <View style={styles.inputContainer}>
              <TextInput
                ref={inputRef}
                style={styles.textInput}
                keyboardType="number-pad" 
                maxLength={4}
                value={code}
                onChangeText={setCode}
                placeholder="- - - -"
                placeholderTextColor="#7C7C7C"
                selectionColor="#53B175"
              />
              <View style={styles.underline} />
            </View>

            <View style={styles.buttonWrapper}>
              <TouchableOpacity onPress={() => {}}>
                <Text style={styles.resendText}>Resend Code</Text>
              </TouchableOpacity>

              <TouchableOpacity 
                style={styles.circleNextButton} 
                onPress={() => navigation.navigate("SelectLocation")}
              >
                <Ionicons name="chevron-forward" size={26} color="#fff" />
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
  backgroundImage: { position: "absolute", width: width, height: height },
  blurOverlay: { ...StyleSheet.absoluteFillObject, backgroundColor: "rgba(255, 255, 255, 0.9)" },
  safeArea: { flex: 1 },
  backButton: { paddingLeft: 20, paddingVertical: 15 },
  mainContent: { flex: 1, paddingHorizontal: 25, marginTop: 20 },
  headerText: { fontSize: 26, fontWeight: "600", color: "#181725", marginBottom: 40 },
  label: { fontSize: 16, color: "#7C7C7C", fontWeight: "600", marginBottom: 8 },
  inputContainer: { marginBottom: 20 },
  textInput: { fontSize: 22, color: "#181725", letterSpacing: 10 },
  underline: { height: 1, backgroundColor: "#E2E2E2", marginTop: 5 },
  buttonWrapper: {
    flex: 1,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-end",
    paddingBottom: 25, // Khoảng cách chuẩn trên góc bàn phím
  },
  resendText: { color: "#53B175", fontSize: 18, fontWeight: "500", marginBottom: 15 },
  circleNextButton: {
    width: 60,
    height: 60,
    backgroundColor: "#53B175",
    borderRadius: 30,
    justifyContent: "center",
    alignItems: "center",
    elevation: 4,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },
});