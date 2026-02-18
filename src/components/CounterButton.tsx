import { useRef, useState } from "react";
import {
  Text,
  TouchableOpacity,
  View,
  StyleSheet,
  Animated,
} from "react-native";

type CounterButtonProps = {
  title: string;
  step?: number;
};

export default function CounterButton({ title, step = 1 }: CounterButtonProps) {
  const [count, setCount] = useState(0);
  const scale = useRef(new Animated.Value(1)).current;

  const handlePress = () => {
    Animated.sequence([
      Animated.spring(scale, {
        toValue: 0.9,
        useNativeDriver: true,
      }),
      Animated.spring(scale, {
        toValue: 1,
        friction: 3,
        useNativeDriver: true,
      }),
    ]).start();

    setCount(count + step);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.likes}>{count} Likes</Text>

      <Animated.View
        style={[
          styles.buttonWrapper,
          { transform: [{ scale }] },
        ]}
      >
        <TouchableOpacity
          style={styles.button}
          activeOpacity={0.85}
          onPress={handlePress}
        >
          <Text style={styles.buttonText}>{title}</Text>
        </TouchableOpacity>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    width: "100%",
    marginTop: 10,
  },

  likes: {
    fontSize: 15,
    fontWeight: "600",
    color: "#666",
    marginBottom: 8,
  },

  buttonWrapper: {
    width: "85%",
  },

  button: {
    backgroundColor: "#4CAF50",
    paddingVertical: 14,
    borderRadius: 30,
    alignItems: "center",

    shadowColor: "#4CAF50",
    shadowOpacity: 0.4,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
    elevation: 5,
  },

  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
    letterSpacing: 0.5,
  },
});
