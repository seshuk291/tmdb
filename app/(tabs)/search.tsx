import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  Pressable,
  FlatList,
  Image,
} from "react-native";
import { useRouter } from "expo-router";
import { useQuery } from "@tanstack/react-query";
import { Ionicons } from "@expo/vector-icons";
import { searchMovies, getImageUrl } from "@/lib/tmdb";

export default function SearchScreen() {
  const [query, setQuery] = useState("");
  const router = useRouter();

  const { data, isLoading } = useQuery({
    queryKey: ["search", query],
    queryFn: () => searchMovies(query),
    enabled: query.length > 2,
  });

  return (
    <View className="flex-1 bg-background">
      <View className="px-5 pt-14 pb-4">
        <Text className="text-2xl font-bold text-primary mb-4">Search</Text>
        <View className="flex-row items-center bg-surface rounded-2xl px-4 py-3 border border-border">
          <Ionicons name="search-outline" size={20} color="#9ca3af" />
          <TextInput
            className="flex-1 ml-3 text-base text-primary"
            placeholder="Movies, shows, people..."
            placeholderTextColor="#9ca3af"
            value={query}
            onChangeText={setQuery}
            autoCapitalize="none"
          />
          {query.length > 0 && (
            <Pressable onPress={() => setQuery("")}>
              <Ionicons name="close-circle" size={20} color="#9ca3af" />
            </Pressable>
          )}
        </View>
      </View>

      {isLoading && query.length > 2 ? (
        <View className="flex-1 items-center justify-center">
          <Text className="text-secondary">Searching...</Text>
        </View>
      ) : data && data.results.length > 0 ? (
        <FlatList
          data={data.results}
          keyExtractor={(item) => item.id.toString()}
          numColumns={2}
          contentContainerStyle={{ paddingHorizontal: 16, paddingBottom: 20 }}
          columnWrapperStyle={{
            justifyContent: "space-between",
            marginBottom: 16,
          }}
          renderItem={({ item }) => (
            <Pressable
              onPress={() => router.push(`/movie/${item.id}`)}
              className="w-[48%]"
            >
              <Image
                source={{ uri: getImageUrl(item.poster_path, "w342") }}
                className="w-full h-64 rounded-2xl"
                resizeMode="cover"
              />
              <Text
                className="text-sm font-medium text-primary mt-2"
                numberOfLines={1}
              >
                {item.title}
              </Text>
            </Pressable>
          )}
        />
      ) : query.length > 2 ? (
        <View className="flex-1 items-center justify-center px-10">
          <Ionicons name="film-outline" size={48} color="#d1d5db" />
          <Text className="text-lg font-semibold text-primary mt-4 text-center">
            No results found
          </Text>
          <Text className="text-sm text-secondary mt-2 text-center">
            Try a different keyword or check your spelling.
          </Text>
        </View>
      ) : (
        <View className="flex-1 items-center justify-center px-10">
          <Ionicons name="search-outline" size={48} color="#d1d5db" />
          <Text className="text-lg font-semibold text-primary mt-4 text-center">
            Start searching
          </Text>
          <Text className="text-sm text-secondary mt-2 text-center">
            Find your favorite movies, shows, and actors.
          </Text>
        </View>
      )}
    </View>
  );
}
