import React from "react";
import { View, Text, StyleSheet } from "react-native";

export const SearchScreen: React.FC = () => {
  return (
    <View style={styles.container}>
      <Text>Search screen (coming soon)</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center" },
});
