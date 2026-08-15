import { Ionicons } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useLocalSearchParams, useNavigation } from "expo-router";
import React, { useEffect, useState } from "react";
import {
    Linking,
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    View,
} from "react-native";

import { articles } from "../../../data/article";

const CATEGORY_COLOURS: Record<
  string,
  { bg: string; text: string }
> = {
  Tech: {
    bg: "#EFF6FF",
    text: "#1D4ED8",
  },
  Policy: {
    bg: "#F0FDF4",
    text: "#15803D",
  },
  Research: {
    bg: "#FDF4FF",
    text: "#7E22CE",
  },
  Industry: {
    bg: "#FFF7ED",
    text: "#C2410C",
  },
  AI: {
    bg: "#E1F5EE",
    text: "#0F6E56",
  },
  Business: {
    bg: "#FEFCE8",
    text: "#854D0E",
  },
};

const DEFAULT_COLOUR = {
  bg: "#F1F5F9",
  text: "#475569",
};

export default function ArticleDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const navigation = useNavigation();
const [bookmarked, setBookmarked] = useState(false);

useEffect(() => {
  const loadBookmark = async () => {
    if (!id) return;

    try {
      const saved = await AsyncStorage.getItem(`bookmark_${id}`);
      setBookmarked(saved === "true");
    } catch (error) {
      console.error("Failed to load bookmark:", error);
    }
  };

  loadBookmark();
}, [id]);

const article = articles.find((item) => item.id === id);

const toggleBookmark = async () => {
  if (!id) return;

  const newValue = !bookmarked;
  setBookmarked(newValue);

  try {
    if (newValue) {
      await AsyncStorage.setItem(`bookmark_${id}`, "true");
    } else {
      await AsyncStorage.removeItem(`bookmark_${id}`);
    }
  } catch (error) {
    console.error("Failed to save bookmark:", error);
  }
};
useEffect(() => {
  navigation.setOptions({
    headerRight: () => (
      <Pressable
        onPress={toggleBookmark}
        style={{ marginRight: 16 }}
      >
        <Ionicons
          name={bookmarked ? "bookmark" : "bookmark-outline"}
          size={24}
          color="#FFFFFF"
        />
      </Pressable>
    ),
  });
}, [navigation, bookmarked]);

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
      <View style={styles.topRow}>
  <View
    style={[
      styles.badge,
      {
        backgroundColor:
          CATEGORY_COLOURS[article.category]?.bg ??
          DEFAULT_COLOUR.bg,
      },
    ]}
  >
    <Text
      style={[
        styles.badgeText,
        {
          color:
            CATEGORY_COLOURS[article.category]?.text ??
            DEFAULT_COLOUR.text,
        },
      ]}
    >
      {article.category}
    </Text>
  </View>

  <Text style={styles.date}>
    {article.publishedAt}
  </Text>
</View>

<Text style={styles.source}>
  {article.source}
</Text>

<Text style={styles.title}>
  {article.title}
</Text>

<Text style={styles.author}>
  By {article.author}
</Text>

      <View style={styles.divider} />

      <Text style={styles.description}>
        {article.description}
      </Text>

      {article.body.split("\n\n").map((paragraph, index) => (
  <Text key={index} style={styles.body}>
    {paragraph}
  </Text>
))}

      <Text
  style={styles.readMore}
  onPress={() => Linking.openURL(article.url)}
>
  Read Full Article →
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
  readMore: {
  fontSize: 16,
  fontWeight: "700",
  color: "#2563EB",
  marginTop: 10,
  marginBottom: 30,
},

topRow: {
  flexDirection: "row",
  justifyContent: "space-between",
  alignItems: "center",
  marginBottom: 12,
},

badge: {
  paddingHorizontal: 10,
  paddingVertical: 4,
  borderRadius: 20,
},

badgeText: {
  fontSize: 11,
  fontWeight: "600",
},

author: {
  fontSize: 14,
  color: "#64748B",
  fontStyle: "italic",
  marginBottom: 20,
},
});