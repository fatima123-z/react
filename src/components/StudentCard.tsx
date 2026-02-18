import { Image, StyleSheet, Text, View } from "react-native";
import CounterButton from "./CounterButton";

type Props = {
  name: string;
  role: string;
  img: string;
  desc: string;
  button?: string;
  btnStep?: number;
};

export default function StudentCard({
  name,
  role,
  img,
  desc,
  button = "Follow",
  btnStep = 1,
}: Props) {
  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <Image source={{ uri: img }} style={styles.avatar} />

        <View style={styles.headerText}>
          <Text style={styles.name}>{name}</Text>
          <Text style={styles.role}>{role}</Text>
        </View>
      </View>

      <Image source={{ uri: img }} style={styles.postImage} />

      <View style={styles.body}>
        <Text style={styles.desc}>
          <Text style={styles.name}>{name} </Text>
          {desc}
        </Text>

        <View style={styles.buttonContainer}>
          <View style={styles.buttonWrapper}>
            <CounterButton title={button} step={btnStep} />
          </View>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#ffffff",
    marginBottom: 20,
    borderRadius: 16,
    overflow: "hidden",
    width: "100%",
    
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
    elevation: 5,
  },

  header: {
    flexDirection: "row",
    alignItems: "center",
    padding: 12,
  },

  headerText: {
    justifyContent: "center",
  },

  avatar: {
    width: 45,
    height: 45,
    borderRadius: 50,
    marginRight: 12,
    borderWidth: 2,
    borderColor: "#4CAF50",
  },

  name: {
    fontWeight: "bold",
    fontSize: 16,
    color: "#222",
  },

  role: {
    color: "#777",
    fontSize: 13,
    marginTop: 2,
  },

  postImage: {
    width: "100%",
    height: 300,
  },

  body: {
    padding: 12,
  },

  desc: {
    fontSize: 14,
    color: "#333",
    marginBottom: 10,
  },

  buttonContainer: {
    alignItems: "center",
    marginTop: 10,
  },

  buttonWrapper: {
    width: "80%",
  },
});
