import AsyncStorage from "@react-native-async-storage/async-storage";
import { useFocusEffect, useRouter } from "expo-router";
import React, { useCallback, useState } from "react";
import {
    FlatList,
    StyleSheet,
    Text,
    View,
} from "react-native";

import ArticleCard from "../../components/ArticleCard";
import { articles } from "../../data/article";

export default function BookmarksScreen() {
  const router = useRouter();

  const [bookmarkedArticles, setBookmarkedArticles] = useState<typeof articles>([]);
  const [loading, setLoading] = useState(true);

  const loadBookmarks = async () => {
    try {
      setLoading(true);

      const savedArticles = await Promise.all(
        articles.map(async (article) => {
          const saved = await AsyncStorage.getItem(
            `bookmark_${article.id}`
          );

          return saved === "true" ? article : null;
        })
      );

      setBookmarkedArticles(
        savedArticles.filter(
          (article): article is (typeof articles)[number] =>
            article !== null
        )
      );
    } catch (error) {
      console.error("Failed to load bookmarks:", error);
    } finally {
      setLoading(false);
    }
  };

  useFocusEffect(
    useCallback(() => {
      loadBookmarks();
    }, [])
  );

  const handleArticlePress = (articleId: string) => {
   router.push({
  pathname: "/(tabs)/(home)/[id]",
  params: { id: articleId },
});
  };

  if (loading) {
    return (
      <View style={styles.center}>
        <Text style={styles.loadingText}>Loading bookmarks...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Bookmarks</Text>

      {bookmarkedArticles.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyTitle}>No bookmarks yet</Text>
          <Text style={styles.emptyText}>
            Articles you bookmark will appear here.
          </Text>
        </View>
      ) : (
        <FlatList
          data={bookmarkedArticles}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <ArticleCard
              article={item}
              onPress={() => handleArticlePress(item.id)}
            />
          )}
          contentContainerStyle={styles.list}
          showsVerticalScrollIndicator={false}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    paddingTop: 60,
    paddingHorizontal: 16,
  },

  title: {
    fontSize: 30,
    fontWeight: "800",
    color: "#172554",
    marginBottom: 20,
  },

  list: {
    paddingBottom: 30,
  },

  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
  },

  loadingText: {
    fontSize: 16,
    color: "#64748B",
  },

  emptyContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 30,
  },

  emptyTitle: {
    fontSize: 22,
    fontWeight: "700",
    color: "#172554",
    marginBottom: 8,
  },

  emptyText: {
    fontSize: 16,
    color: "#64748B",
    textAlign: "center",
    lineHeight: 24,
  },
});