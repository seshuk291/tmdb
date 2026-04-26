import React, { useState } from "react";
import { View, Text, Pressable, ActivityIndicator, Image } from "react-native";
import { useRouter } from "expo-router";
import { useQuery } from "@tanstack/react-query";
import { Ionicons } from "@expo/vector-icons";
import { getPopularMovies, getImageUrl } from "@/lib/tmdb";
import { useWatchlist } from "@/contexts/WatchlistContext";

export default function MatchScreen() {
  const router = useRouter();
  const { addToWatchlist } = useWatchlist();
  const [index, setIndex] = useState(0);

  const { data, isLoading } = useQuery({
    queryKey: ["popular"],
    queryFn: () => getPopularMovies(),
  });

  if (isLoading || !data) {
    return (
      <View className="flex-1 bg-background items-center justify-center">
        <ActivityIndicator />
      </View>
    );
  }

  const movies = data.results.filter((m) => m.poster_path);
  const movie = movies[index % movies.length];

  if (!movie) {
    return (
      <View className="flex-1 bg-background items-center justify-center">
        <Text className="text-secondary">No movies found</Text>
      </View>
    );
  }

  return (
    <View className="flex-1 bg-background">
      <View className="px-5 pt-14 pb-4">
        <Text className="text-2xl font-bold text-primary">Movie Match</Text>
        <Text className="text-sm text-secondary mt-1">
          Swipe through movies and save what you like
        </Text>
      </View>

      <View className="flex-1 items-center justify-center px-6">
        <View className="bg-surface rounded-3xl shadow-lg border border-border overflow-hidden w-full">
          <Image
            source={{ uri: getImageUrl(movie.poster_path, "w500") }}
            className="w-full h-96"
            resizeMode="cover"
          />
          <View className="p-5">
            <Text className="text-xl font-bold text-primary" numberOfLines={1}>
              {movie.title}
            </Text>
            <Text className="text-sm text-secondary mt-1">
              {movie.release_date
                ? new Date(movie.release_date).getFullYear()
                : ""}{" "}
              · Rating {movie.vote_average.toFixed(1)}
            </Text>
            <Text className="text-sm text-secondary mt-3" numberOfLines={3}>
              {movie.overview}
            </Text>
          </View>
        </View>

        <View className="flex-row items-center justify-center gap-6 mt-8">
          <Pressable
            onPress={() => setIndex((i) => i + 1)}
            className="w-16 h-16 rounded-full bg-gray-100 items-center justify-center"
          >
            <Ionicons name="close" size={28} color="#ef4444" />
          </Pressable>
          <Pressable
            onPress={() => {
              addToWatchlist(movie);
              setIndex((i) => i + 1);
            }}
            className="w-16 h-16 rounded-full bg-accent items-center justify-center"
          >
            <Ionicons name="bookmark" size={24} color="#fff" />
          </Pressable>
          <Pressable
            onPress={() => router.push(`/movie/${movie.id}`)}
            className="w-16 h-16 rounded-full bg-gray-100 items-center justify-center"
          >
            <Ionicons name="information-outline" size={24} color="#1a1a1a" />
          </Pressable>
        </View>
      </View>
    </View>
  );
}
