import { router } from "expo-router";
import { useState } from "react";
import {
    FlatList,
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    View,
} from "react-native";

import ArticleCard from "../../../components/ArticleCard";
import { articles } from "../../../data/article";
import { Article } from "../../../types/article";

export default function ArticleList() {
    const [searchQuery, setSearchQuery] = useState("");
  const handlePress = (article: Article) => {
    router.push({
      pathname: "/(tabs)/(home)/[id]",
      params: { id: article.id },
    });
  };
  const filteredArticles = articles.filter((article) => {
  const query = searchQuery.toLowerCase().trim();

  if (!query) {
    return true;
  }

  return (
    article.title.toLowerCase().includes(query) ||
    article.description.toLowerCase().includes(query)
  );
});

  return (
  <ScrollView style={styles.screen}>
    <View style={styles.header}>
      <Text style={styles.headerTitle}>NewsReader</Text>
      <Text style={styles.headerSubtitle}>
        Latest stories from around the world
      </Text>
    </View>

    <View style={styles.searchContainer}>
  <TextInput
    style={styles.searchInput}
    placeholder="Search articles..."
    value={searchQuery}
    onChangeText={setSearchQuery}
  />

  {searchQuery.length > 0 && (
    <Pressable
      onPress={() => setSearchQuery("")}
      style={styles.clearButton}
    >
      <Text style={styles.clearButtonText}>✕</Text>
    </Pressable>
  )}
</View>
      {filteredArticles.length === 0 ? (
  <View style={styles.emptyContainer}>
    <Text style={styles.emptyTitle}>No articles found</Text>
    <Text style={styles.emptyText}>
      Try searching with a different keyword.
    </Text>
  </View>
      ) : (
        <FlatList
  data={filteredArticles}
  keyExtractor={(item) => item.id}
  renderItem={({ item }) => (
    <ArticleCard
      article={item}
      onPress={() => handlePress(item)}
    />
  )}
  ListEmptyComponent={
    <View style={styles.emptyContainer}>
      <Text style={styles.emptyTitle}>No articles found</Text>
      <Text style={styles.emptyText}>
        Try searching with a different keyword.
      </Text>
    </View>
  }
          contentContainerStyle={styles.list}
          ListHeaderComponent={
            <View style={styles.listHeader}>
              <Text style={styles.listHeaderText}>
                {articles.length} stories
              </Text>
            </View>
          }
        />
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "#F0F4F8",
  },

  list: {
    paddingTop: 12,
    paddingBottom: 32,
  },

  listHeader: {
    paddingHorizontal: 16,
    paddingBottom: 8,
  },

  listHeaderText: {
    fontSize: 12,
    color: "#94A3B8",
    textTransform: "uppercase",
    letterSpacing: 1,
  },
  searchContainer: {
  marginBottom: 16,
  position: "relative",
},

searchInput: {
  height: 48,
  borderWidth: 1,
  borderColor: "#E2E8F0",
  borderRadius: 12,
  paddingRight: 48,
  paddingHorizontal: 16,
  fontSize: 16,
  color: "#172554",
  backgroundColor: "#FFFFFF",
},
clearButton: {
  position: "absolute",
  right: 12,
  top: 12,
  width: 24,
  height: 24,
  alignItems: "center",
  justifyContent: "center",
},

clearButtonText: {
  fontSize: 16,
  color: "#64748B",
},
emptyContainer: {
  alignItems: "center",
  justifyContent: "center",
  paddingVertical: 60,
  paddingHorizontal: 20,
},

emptyTitle: {
  fontSize: 20,
  fontWeight: "700",
  color: "#172554",
  marginBottom: 8,
},

emptyText: {
  fontSize: 15,
  color: "#64748B",
  textAlign: "center",
},

header: {
  paddingHorizontal: 16,
  paddingTop: 20,
  paddingBottom: 12,
},

headerTitle: {
  fontSize: 28,
  fontWeight: "800",
  color: "#0D1F4E",
  marginBottom: 4,
},

headerSubtitle: {
  fontSize: 14,
  color: "#64748B",
},


});