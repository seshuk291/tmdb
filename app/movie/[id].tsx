import React, { useState } from "react";
import {
  View,
  Text,
  ScrollView,
  Pressable,
  Image,
} from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useQuery } from "@tanstack/react-query";
import { Ionicons } from "@expo/vector-icons";
import { getMovieDetails, getBackdropUrl } from "@/lib/tmdb";
import { useWatchlist } from "@/contexts/WatchlistContext";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function MovieDetailScreen() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { addToWatchlist, removeFromWatchlist, isInWatchlist } = useWatchlist();
  const [descExpanded, setDescExpanded] = useState(false);

  const movieId = Number(id);

  const { data: movie, isLoading } = useQuery({
    queryKey: ["movie", movieId],
    queryFn: () => getMovieDetails(movieId),
    enabled: !!movieId,
  });

  if (isLoading || !movie) {
    return (
      <View className="flex-1 bg-background items-center justify-center">
        <Text className="text-secondary">Loading...</Text>
      </View>
    );
  }

  const year = movie.release_date
    ? new Date(movie.release_date).getFullYear()
    : "";
  const runtime = movie.runtime
    ? `${Math.floor(movie.runtime / 60)}h ${movie.runtime % 60}m`
    : "";
  const saved = isInWatchlist(movie.id);

  return (
    <View className="flex-1 bg-background">
      {/* Hero */}
      <View style={{ height: 420 }}>
        <Image
          source={{ uri: getBackdropUrl(movie.backdrop_path, "w780") }}
          className="w-full h-full"
          resizeMode="cover"
        />
        <View
          className="absolute inset-0 bg-black/30"
          style={{ paddingTop: insets.top }}
        >
          <View className="flex-row justify-between items-center px-5 pt-3">
            <Pressable
              onPress={() => router.back()}
              className="w-10 h-10 rounded-full bg-white/20 items-center justify-center backdrop-blur-md"
            >
              <Ionicons name="arrow-back" size={22} color="#fff" />
            </Pressable>
            <View className="flex-row gap-3">
              <Pressable className="w-10 h-10 rounded-full bg-white/20 items-center justify-center">
                <Ionicons name="share-outline" size={20} color="#fff" />
              </Pressable>
              <Pressable className="w-10 h-10 rounded-full bg-white/20 items-center justify-center">
                <Ionicons name="bookmark-outline" size={20} color="#fff" />
              </Pressable>
            </View>
          </View>
        </View>

        {/* Gradient overlay bottom */}
        <View className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-black/80 to-transparent" />
        <View className="absolute bottom-6 left-5 right-5">
          <Text className="text-3xl font-bold text-white" numberOfLines={2}>
            {movie.title}
          </Text>
          <Text className="text-sm text-white/80 mt-1">
            {year} {runtime ? `· ${runtime}` : ""}
          </Text>
        </View>
      </View>

      <ScrollView
        className="flex-1 -mt-6 rounded-t-3xl bg-background"
        showsVerticalScrollIndicator={false}
      >
        <View className="px-5 pt-6 pb-4">
          {/* Description */}
          <Text className="text-base text-primary leading-6">
            {descExpanded
              ? movie.overview
              : movie.overview.slice(0, 120) +
                (movie.overview.length > 120 ? "..." : "")}
            {movie.overview.length > 120 && !descExpanded ? (
              <Text
                className="font-bold text-primary"
                onPress={() => setDescExpanded(true)}
              >
                {" "}
                MORE
              </Text>
            ) : null}
          </Text>

          {/* Ratings */}
          <View className="mt-6">
            <Text className="text-sm font-semibold text-primary mb-3">
              Ratings{" "}
              <Ionicons name="information-circle-outline" size={14} color="#666" />
            </Text>
            <View className="flex-row gap-3">
              <View className="bg-yellow-50 px-4 py-3 rounded-xl flex-row items-center">
                <Ionicons name="star" size={16} color="#f59e0b" />
                <Text className="text-sm font-bold text-yellow-700 ml-2">
                  {movie.vote_average.toFixed(1)}
                </Text>
                <Text className="text-xs text-yellow-600 ml-1">/10</Text>
              </View>
              <View className="bg-gray-50 px-4 py-3 rounded-xl flex-row items-center">
                <Text className="text-sm font-bold text-primary">TMDb</Text>
                <Text className="text-sm font-bold text-primary ml-2">
                  {Math.round(movie.vote_average * 10)}%
                </Text>
              </View>
            </View>
          </View>

          {/* Media */}
          {movie.images && movie.images.backdrops.length > 0 ? (
            <View className="mt-6">
              <View className="flex-row items-center justify-between mb-3">
                <Text className="text-sm font-semibold text-primary">Media</Text>
                <Pressable className="flex-row items-center">
                  <Text className="text-sm text-secondary mr-1">Show all</Text>
                  <Ionicons name="chevron-forward" size={14} color="#666" />
                </Pressable>
              </View>
              <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                {movie.images.backdrops.slice(0, 5).map((img, idx) => (
                  <Image
                    key={idx}
                    source={{ uri: getBackdropUrl(img.file_path, "w300") }}
                    className="w-40 h-24 rounded-xl mr-3"
                    resizeMode="cover"
                  />
                ))}
              </ScrollView>
            </View>
          ) : null}

          {/* Book Button */}
          <Pressable
            onPress={() =>
              router.push({
                pathname: "/booking/seats",
                params: {
                  movieId: movie.id,
                  title: movie.title,
                  poster: movie.poster_path || "",
                },
              })
            }
            className="mt-8 bg-accent py-4 rounded-2xl items-center"
          >
            <Text className="text-white font-bold text-base">Book Tickets</Text>
          </Pressable>
        </View>
      </ScrollView>

      {/* Bottom Actions */}
      <View className="flex-row items-center justify-around px-5 py-4 bg-surface border-t border-border">
        <Pressable className="flex-row items-center gap-2 bg-gray-100 px-5 py-3 rounded-full">
          <Ionicons name="checkmark-circle-outline" size={18} color="#1a1a1a" />
          <Text className="text-sm font-medium text-primary">Seen</Text>
        </Pressable>
        <Pressable className="flex-row items-center gap-2 bg-gray-100 px-5 py-3 rounded-full">
          <Ionicons name="eye-off-outline" size={18} color="#1a1a1a" />
          <Text className="text-sm font-medium text-primary">Hide</Text>
        </Pressable>
        <Pressable
          onPress={() =>
            saved ? removeFromWatchlist(movie.id) : addToWatchlist(movie)
          }
          className={`flex-row items-center gap-2 px-5 py-3 rounded-full ${
            saved ? "bg-accent" : "bg-gray-100"
          }`}
        >
          <Ionicons
            name={saved ? "bookmark" : "bookmark-outline"}
            size={18}
            color={saved ? "#fff" : "#1a1a1a"}
          />
          <Text
            className={`text-sm font-medium ${
              saved ? "text-white" : "text-primary"
            }`}
          >
            Save
          </Text>
        </Pressable>
      </View>
    </View>
  );
}
