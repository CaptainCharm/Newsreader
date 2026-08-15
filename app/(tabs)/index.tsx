import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
  FlatList,
  SafeAreaView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";

import ArticleCard from "../../components/ArticleCard";
import { articles } from "../../data/article";

export default function HomeScreen() {

const router = useRouter();  

  const [searchQuery, setSearchQuery] = useState("");

  const filteredArticles = articles.filter((article) => {
  const query = searchQuery.toLowerCase();

  return (
    article.title.toLowerCase().includes(query) ||
    article.description.toLowerCase().includes(query) ||
    article.source.toLowerCase().includes(query)
  );
});
  const handleArticlePress = (articleId: string) => {
  router.push({
    pathname: "/article-detail",
    params: { id: articleId },
  });
};

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />

      <View style={styles.header}>
        <Text style={styles.title}>NewsReader</Text>
        <Text style={styles.subtitle}>
          Latest news and stories
        </Text>
      </View>

      <TextInput
  style={styles.searchInput}
  placeholder="Search articles..."
  value={searchQuery}
  onChangeText={setSearchQuery}
/>

      <FlatList
        data={filteredArticles}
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
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F1F5F9",
  },

  header: {
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 12,
  },

  title: {
    fontSize: 32,
    fontWeight: "800",
    color: "#172554",
  },

  subtitle: {
    fontSize: 16,
    color: "#64748B",
    marginTop: 4,
  },

  list: {
    paddingHorizontal: 20,
    paddingBottom: 24,
  },

  searchInput: {
  backgroundColor: "#FFFFFF",
  borderWidth: 1,
  borderColor: "#D1D5DB",
  borderRadius: 12,
  paddingHorizontal: 16,
  paddingVertical: 12,
  fontSize: 16,
  marginBottom: 16,
},
});