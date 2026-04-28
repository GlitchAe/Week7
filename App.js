import React, { useState, useEffect } from "react";
import { StyleSheet, View, Dimensions, Text } from "react-native";
import Animated, { SlideInLeft, SlideInRight, SlideInDown } from "react-native-reanimated";

export default function App() {
  const [screenWidth, setScreenWidth] = useState(Dimensions.get("window").width);
  const [screenHeight, setScreenHeight] = useState(Dimensions.get("window").height);
  const [orientation, setOrientation] = useState("potrait");

  useEffect(() => {
    const updateOrientation = () => {
      const { width, height } = Dimensions.get("window");
      setScreenWidth(width);
      setScreenHeight(height);
      
      if (width < height) {
        setOrientation("potrait");
      } else {
        setOrientation("landscape");
      }
    };

    const subscription = Dimensions.addEventListener("change", updateOrientation);
    
    return () => subscription.remove();
  }, []);

  return (
    <View style={styles.container}>
      <Animated.View entering={SlideInLeft}>
        <Text>Screen width: {screenWidth}</Text>
      </Animated.View>

      <Animated.View entering={SlideInRight}>
        <Text>Screen height: {screenHeight}</Text>
      </Animated.View>

      <Animated.View entering={SlideInDown}>
        <Text>Orientation: {orientation}</Text>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    height: "100%",
  }
});