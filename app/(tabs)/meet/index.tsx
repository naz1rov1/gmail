import React from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  SafeAreaView,
} from "react-native";

const MeetScreen = () => {
  return (
    <SafeAreaView style={styles.container}>
      

   
      <TouchableOpacity style={styles.primaryBtn}>
        <Text style={styles.primaryText}>Новая встреча</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.secondaryBtn}>
        <Text style={styles.secondaryText}>Присоединиться с кодом</Text>
      </TouchableOpacity>

      <View style={styles.center}>
        <Image
          source={require("../../../assets/meet.png")} 
          style={styles.image}
        />
      </View>

  
      <Text style={styles.title}>Ссылка для приглашения</Text>
      <Text style={styles.desc}>
        Нажмите <Text style={{ fontWeight: "600" }}>Новая встреча</Text>, чтобы
        получить ссылку и отправить ее тем, кого хотите пригласить.
      </Text>


      <View style={styles.dots}>
        <View style={[styles.dot, styles.activeDot]} />
        <View style={styles.dot} />
      </View>
    </SafeAreaView>
  );
};

export default MeetScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    paddingHorizontal: 16,
  },

  header: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    paddingVertical: 12,
  },

  headerTitle: {
    fontSize: 18,
    fontWeight: "600",
  },

  avatar: {
    position: "absolute",
    right: 0,
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: "#ff9800",
    alignItems: "center",
    justifyContent: "center",
  },

  avatarText: {
    color: "#fff",
    fontWeight: "700",
  },

  primaryBtn: {
    backgroundColor: "#1a73e8",
    borderRadius: 24,
    paddingVertical: 12,
    marginTop: 25,
    margin:15,
  },

  primaryText: {
    color: "#fff",
    textAlign: "center",
    fontSize: 16,
    fontWeight: "600",
  },

  secondaryBtn: {
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 24,
    paddingVertical: 12,
    marginTop: 12,
    margin:15,
  },

  secondaryText: {
    textAlign: "center",
    fontSize: 16,
    color: "#444",
  },

  center: {
    alignItems: "center",
    marginTop: 40,
  },

  image: {
    width: 220,
    height: 220,
    resizeMode: "contain",
  },

  title: {
    textAlign: "center",
    fontSize: 18,
    fontWeight: "600",
    marginTop: 24,
  },

  desc: {
    textAlign: "center",
    fontSize: 14,
    color: "#666",
    marginTop: 8,
    paddingHorizontal: 12,
  },

  dots: {
    flexDirection: "row",
    justifyContent: "center",
    marginTop: 24,
  },

  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "#cfd8dc",
    marginHorizontal: 4,
  },

  activeDot: {
    backgroundColor: "#1a73e8",
  },
});
