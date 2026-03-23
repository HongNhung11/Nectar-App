import React, { useState, useRef, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  ImageBackground,
  TouchableOpacity,
  TextInput,
  StatusBar,
  Dimensions,
  SafeAreaView,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

const { width, height } = Dimensions.get("window");

export default function NumberScreen({ navigation }) {
  const [phoneNumber, setPhoneNumber] = useState("");
  const inputRef = useRef(null);

  useEffect(() => {
    setTimeout(() => {
      inputRef.current?.focus();
    }, 100);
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
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
          <Ionicons name="chevron-back" size={28} color="#181725" />
        </TouchableOpacity>

        <KeyboardAvoidingView
          behavior={Platform.OS === "ios" ? "padding" : "height"}
          style={{ flex: 1 }}
        >
          <View style={styles.mainContent}>
            <Text style={styles.headerText}>Enter your mobile number</Text>
            
            <Text style={styles.label}>Mobile Number</Text>

            <View style={styles.inputContainer}>
              <View style={styles.inputRow}>
                <Image
                  source={require("../assets/vung.png")}
                  style={styles.flagIcon}
                />
                <Text style={styles.countryCode}>+880</Text>
                
                <TextInput
                  ref={inputRef}
                  style={styles.textInput}
                  keyboardType="number-pad"
                  maxLength={10}
                  value={phoneNumber}
                  onChangeText={setPhoneNumber}
                  selectionColor="#53B175"
                />
              </View>
              <View style={styles.underline} />
            </View>

            {/* Nút tròn xanh bám theo bàn phím */}
            <View style={styles.buttonWrapper}>
              <TouchableOpacity 
                style={styles.circleNextButton} 
                onPress={() => navigation.navigate("Verification")}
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
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  backgroundImage: {
    position: "absolute",
    width: width,
    height: height,
  },
  blurOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(255, 255, 255, 0.9)", 
  },
  safeArea: {
    flex: 1,
  },
  backButton: {
    paddingLeft: 20,
    paddingVertical: 15,
  },
  mainContent: {
    flex: 1,
    paddingHorizontal: 25,
    marginTop: 20,
  },
  headerText: {
    fontSize: 26,
    fontWeight: "600",
    color: "#181725",
    marginBottom: 40,
  },
  label: {
    fontSize: 16,
    color: "#7C7C7C",
    fontWeight: "600",
    marginBottom: 8,
  },
  inputContainer: {
    marginBottom: 20,
  },
  inputRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  flagIcon: {
    width: 32,
    height: 22,
    marginRight: 15,
    resizeMode: "stretch",
  },
  countryCode: {
    fontSize: 18,
    color: "#181725",
    marginRight: 10,
  },
  textInput: {
    flex: 1,
    fontSize: 18,
    color: "#181725",
  },
  underline: {
    height: 1,
    backgroundColor: "#E2E2E2",
    marginTop: 5,
  },
  buttonWrapper: {
    flex: 1,
    justifyContent: "flex-end", 
    alignItems: "flex-end",
    paddingBottom: 25, 
  },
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