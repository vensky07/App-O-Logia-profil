import React from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  ScrollView,
  StatusBar,
  Platform,
} from "react-native";
import { Ionicons, MaterialIcons } from "@expo/vector-icons";

export default function App() {
  const handleBack = () => {
    console.log("Back pressed");
  };

  return (
    <View style={styles.root}>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />

      {/* BACK BUTTON */}
      <TouchableOpacity style={styles.backButton} onPress={handleBack}>
        <Ionicons name="chevron-back" size={26} color="#000" />
      </TouchableOpacity>

      <ScrollView contentContainerStyle={styles.container}>
        {/* HEADER */}
        <View style={styles.header}>
          {/* LOGO */}
          <Image
            source={require('./assets/images/logo.jpg')}
            style={styles.logo}
          />

          <Text style={styles.title}>APP-O-Logia</Text>

          <TouchableOpacity style={styles.loginButton}>
            <Text style={styles.loginText}>Log in or sign up</Text>
          </TouchableOpacity>
        </View>

        {/* GIVING */}
        <Text style={styles.sectionTitle}>Giving</Text>
        <TouchableOpacity style={styles.item}>
          <MaterialIcons name="attach-money" size={22} color="#777" />
          <View style={styles.itemText}>
            <Text style={styles.itemTitle}>Create a gift</Text>
            <Text style={styles.itemSubtitle}>
              Set up a one-time or repeating gift
            </Text>
          </View>
          <Ionicons name="chevron-forward" size={20} color="#999" />
        </TouchableOpacity>

        {/* THIS DEVICE */}
        <Text style={styles.sectionTitle}>This device</Text>

        <TouchableOpacity style={styles.item}>
          <Ionicons name="notifications-outline" size={22} color="#777" />
          <View style={styles.itemText}>
            <Text style={styles.itemTitle}>Inbox</Text>
            <Text style={styles.itemSubtitle}>
              Access your notifications
            </Text>
          </View>
          <Ionicons name="chevron-forward" size={20} color="#999" />
        </TouchableOpacity>

        <TouchableOpacity style={styles.item}>
          <Ionicons name="document-text-outline" size={22} color="#777" />
          <View style={styles.itemText}>
            <Text style={styles.itemTitle}>Notes</Text>
            <Text style={styles.itemSubtitle}>Access your notes</Text>
          </View>
          <Ionicons name="chevron-forward" size={20} color="#999" />
        </TouchableOpacity>

        <TouchableOpacity style={styles.item}>
          <Ionicons name="download-outline" size={22} color="#777" />
          <View style={styles.itemText}>
            <Text style={styles.itemTitle}>Downloads</Text>
            <Text style={styles.itemSubtitle}>Access your downloads</Text>
          </View>
          <Ionicons name="chevron-forward" size={20} color="#999" />
        </TouchableOpacity>

        {/* APP SETTINGS */}
        <Text style={styles.sectionTitle}>App settings</Text>

        <TouchableOpacity style={styles.item}>
          <Ionicons name="notifications-outline" size={22} color="#777" />
          <View style={styles.itemText}>
            <Text style={styles.itemTitle}>Notifications</Text>
            <Text style={styles.itemSubtitle}>
              Manage notification preferences
            </Text>
          </View>
          <Ionicons name="chevron-forward" size={20} color="#999" />
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: "#fff",
  },

  container: {
    paddingTop: 50, 
    paddingBottom: 30,
  },

  backButton: {
    position: "absolute",
    top: Platform.OS === "android" ? 40 : 50,
    left: 15,
    zIndex: 10,
  },

  header: {
    alignItems: "center",
    paddingVertical: 30,
  },

  logo: {
    width: 180,
    height: 100,
    borderRadius: 40,
    marginBottom: 15,
    marginTop: -20,
    backgroundColor: "#eee",
  },

  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
  },

  loginButton: {
    backgroundColor: "#000",
    paddingVertical: 12,
    paddingHorizontal: 40,
    borderRadius: 25,
  },

  loginText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },

  sectionTitle: {
    fontSize: 16,
    fontWeight: "600",
    marginTop: 30,
    marginBottom: 10,
    marginLeft: 20,
  },

  item: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#f7f7f7",
    marginHorizontal: 15,
    marginVertical: 5,
    padding: 15,
    borderRadius: 12,
  },

  itemText: {
    flex: 1,
    marginLeft: 15,
  },

  itemTitle: {
    fontSize: 15,
    fontWeight: "600",
  },

  itemSubtitle: {
    fontSize: 13,
    color: "#666",
    marginTop: 2,
  },
});
