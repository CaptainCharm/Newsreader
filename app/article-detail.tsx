import { useLocalSearchParams } from "expo-router";
import React from "react";
import {
    ScrollView,
    StyleSheet,
    Text,
    View,
} from "react-native";

import { articles } from "../data/article";

export default function ArticleDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();

  const article = articles.find((item) => item.id === id);

  if (!article) {
    return (
      <View style={styles.container}>
        <Text style={styles.notFound}>
          Article not found.
        </Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.source}>{article.source}</Text>

      <Text style={styles.title}>
        {article.title}
      </Text>

      <Text style={styles.date}>
        {article.publishedAt}
      </Text>

      <View style={styles.divider} />

      <Text style={styles.description}>
        {article.description}
      </Text>

      <Text style={styles.body}>
        {article.description}
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    padding: 20,
    paddingTop: 60,
  },

  source: {
    fontSize: 14,
    fontWeight: "600",
    color: "#2563EB",
    marginBottom: 10,
  },

  title: {
    fontSize: 28,
    fontWeight: "800",
    color: "#172554",
    lineHeight: 36,
    marginBottom: 10,
  },

  date: {
    fontSize: 13,
    color: "#94A3B8",
    marginBottom: 20,
  },

  divider: {
    height: 1,
    backgroundColor: "#E2E8F0",
    marginBottom: 20,
  },

  description: {
    fontSize: 17,
    fontWeight: "600",
    color: "#334155",
    lineHeight: 26,
    marginBottom: 20,
  },

  body: {
    fontSize: 16,
    color: "#475569",
    lineHeight: 26,
  },

  notFound: {
    fontSize: 18,
    color: "#64748B",
    textAlign: "center",
  },
});