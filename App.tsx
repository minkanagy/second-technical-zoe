import React from "react";
import { AppRegistry } from "react-native";
import { StatusBar } from "expo-status-bar";
import FeedScreen from "./src/screens/FeedScreen";

function App() {
  return (
    <>
      <StatusBar style="light" />
      <FeedScreen />
    </>
  );
}

AppRegistry.registerComponent("main", () => App);

export default App;