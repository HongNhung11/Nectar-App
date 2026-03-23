import React from "react";
import { View, Text, StyleSheet, Image, ImageBackground, TouchableOpacity, StatusBar, Dimensions, SafeAreaView, Platform } from "react-native";
import { Ionicons } from "@expo/vector-icons";

const { width, height } = Dimensions.get("window");

export default function SelectLocationScreen({ navigation }) {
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

        <View style={styles.content}>
          <Image
            source={require("../assets/map.png")} 
            style={styles.mapCarrotIcon}
            resizeMode="contain"
          />

          <Text style={styles.title}>Select Your Location</Text>
          <Text style={styles.subtitle}>Switch on your location to stay in tune with what’s happening in your area</Text>

          <View style={styles.inputContainer}>
            <Text style={styles.label}>Your Zone</Text>
            <TouchableOpacity style={styles.dropdownInput}>
              <Text style={styles.inputText}>Banasree</Text>
              <Ionicons name="chevron-down" size={20} color="#181725" />
            </TouchableOpacity>
            <View style={styles.underline} />
          </View>

          <View style={styles.inputContainer}>
            <Text style={styles.label}>Your Area</Text>
            <TouchableOpacity style={styles.dropdownInput}>
              <Text style={styles.inputText}>Types of your area</Text>
              <Ionicons name="chevron-down" size={20} color="#181725" />
            </TouchableOpacity>
            <View style={styles.underline} />
          </View>

          <TouchableOpacity style={styles.submitButton} onPress={() => navigation.navigate("Login")}>
            <Text style={styles.submitText}>Submit</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },
  backgroundImage: { position: "absolute", width, height },
  blurOverlay: { ...StyleSheet.absoluteFillObject, backgroundColor: "rgba(255, 255, 255, 0.9)" },
  safeArea: { flex: 1 },
  backButton: { paddingLeft: 20, paddingVertical: 15, marginTop: Platform.OS === "android" ? 10 : 0 },
  content: { flex: 1, paddingHorizontal: 25, alignItems: "center", marginTop: 20 },
  mapCarrotIcon: { width: 220, height: height * 0.25, marginBottom: 30 },
  title: { fontSize: 28, fontWeight: "600", color: "#181725", marginBottom: 15 },
  subtitle: { fontSize: 16, color: "#7C7C7C", textAlign: "center", lineHeight: 22, paddingHorizontal: 15, marginBottom: 40 },
  inputContainer: { width: "100%", marginBottom: 30 },
  label: { fontSize: 16, color: "#7C7C7C", fontWeight: "600", marginBottom: 8 },
  dropdownInput: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", paddingVertical: 5 },
  inputText: { fontSize: 18, color: "#181725" },
  underline: { height: 1, backgroundColor: "#E2E2E2", marginTop: 5 },
  submitButton: { backgroundColor: "#53B175", width: "100%", paddingVertical: 18, borderRadius: 15, marginTop: 10, alignItems: "center" },
  submitText: { color: "#fff", fontSize: 18, fontWeight: "600" },
});