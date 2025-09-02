import React from "react";
import { View, Text, Button, StyleSheet } from "react-native";

export default function Result({ route, navigation }) {
  const { title, author, year } = route.params;

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Confirmation</Text>
      <Text style={styles.label}>Book Title: {title}</Text>
      <Text style={styles.label}>Author: {author}</Text>
      <Text style={styles.label}>Year Published: {year}</Text>
      <Button title="Go Back" onPress={() => navigation.goBack()} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    backgroundColor: "#fff",
    justifyContent: "center",
  },
  header: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 24,
  },
  label: {
    fontSize: 16,
    marginBottom: 12,
  },
});