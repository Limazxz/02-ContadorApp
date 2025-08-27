import { StatusBar } from "expo-status-bar";
import { useState, useRef } from "react";
import {
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  Animated,
} from "react-native";

export default function App() {
  const [contador, setContador] = useState(0);
  const scale = useRef(new Animated.Value(1)).current;

  const bump = () => {
    Animated.sequence([
      Animated.timing(scale, {
        toValue: 1.15,
        duration: 120,
        useNativeDriver: true,
      }),
      Animated.spring(scale, {
        toValue: 1,
        friction: 4,
        useNativeDriver: true,
      }),
    ]).start();
  };

  const handleIncrement = () => {
    setContador(contador + 1);
    bump();
  };

  const handleDecrement = () => {
    if (contador > 0) {
      setContador(contador - 1);
      bump();
    }
  };

  const handleReset = () => {
    setContador(0);
    bump();
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Contador</Text>
      <View style={styles.counterWrapper}>
        <Animated.Text style={[styles.counterText, { transform: [{ scale }] }]}>
          {contador}
        </Animated.Text>
      </View>
      <View style={styles.buttonContainer}>
        <TouchableOpacity
          style={[styles.buttonBase, styles.button1]}
          onPress={handleIncrement}
        >
          <Text style={styles.buttonText}>Aumentar</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.buttonBase, styles.button2]}
          onPress={handleDecrement}
        >
          <Text style={styles.buttonText}>Diminuir</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.buttonBase, styles.button3, styles.resetButton]}
          onPress={handleReset}
        >
          <Text style={styles.buttonText}>Zerar</Text>
        </TouchableOpacity>
      </View>
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0F172A",
    alignItems: "center",
    justifyContent: "center",
    flexWrap: "1",
    flexDirection: "column",
    paddingHorizontal: 24,
  },
  title: {
    fontSize: 32,
    fontWeight: "bold",
    marginBottom: 20,
    color: "#F3F2EC",
    letterSpacing: 1,
  },
  counterWrapper: {
    backgroundColor: "#132036",
    paddingVertical: 20,
    paddingHorizontal: 50,
    borderRadius: 24,
    borderWidth: 1,
    borderColor: "#1E2C44",
    marginBottom: 30,
    shadowColor: "#000",
    shadowOpacity: 0.35,
    shadowRadius: 14,
    shadowOffset: { width: 0, height: 8 },
    elevation: 8,
  },
  counterText: {
    fontSize: 64,
    fontWeight: "bold",
    color: "#F3F2EC",
    marginBottom: 30,
    letterSpacing: 2,
  },
  buttonBase: {
    width: "70%",
    paddingVertical: 14,
    borderRadius: 18,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#000",
    shadowOpacity: 0.3,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 4 },
    elevation: 5,
  },
  button1: {
    backgroundColor: "#0D5EA6",
    borderRadius: 18,
    paddingVertical: 10,
    paddingHorizontal: 20,
    marginHorizontal: 10,
  },
  button2: {
    backgroundColor: "#EF4444",
    borderRadius: 18,
    paddingVertical: 10,
    paddingHorizontal: 20,
    marginHorizontal: 10,
  },
  button3: {
    backgroundColor: "#8C1007",
    borderRadius: 18,
    paddingVertical: 10,
    paddingHorizontal: 20,
    marginHorizontal: 10,
  },
  buttonText: {
    color: "#F3F2EC",
    fontSize: 18,
    fontWeight: "bold",
    letterSpacing: 0.5,
  },
  buttonContainer: {
    flexDirection: "column",
    alignItems: "center",
    width: "100%",
    gap: 12,
    marginTop: 10,
  },
  resetButton: {
    backgroundColor: "#E62727",
  },
});
