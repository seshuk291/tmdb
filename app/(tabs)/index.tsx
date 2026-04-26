import React from "react";
import {
  View,
  Text,
  ScrollView,
  Pressable,
  ActivityIndicator,
  Image,
} from "react-native";
import { useRouter } from "expo-router";
import { useQuery } from "@tanstack/react-query";
import {
  Ionicons,
} from "@expo/vector-icons";
import {
  getPopularMovies,
  getTrendingMovies,
  getTopRatedMovies,
  getImageUrl,
} from "@/lib/tmdb";
import type { Movie } from "@/types/movie";

function SectionHeader({
  title,
  subtitle,
  action,
  onAction,
}: {
  title: string;
  subtitle?: string;
  action?: string;
  onAction?: () => void;
}) {
  return (
    <View className="flex-row items-end justify-between px-5 mb-3">
      <View>
        <Text className="text-xl font-bold text-primary">{title}</Text>
        {subtitle ? (
          <Text className="text-sm text-secondary mt-0.5">{subtitle}</Text>
        ) : null}
      </View>
      {action ? (
        <Pressable onPress={onAction} className="flex-row items-center">
          <Text className="text-sm text-secondary mr-1">{action}</Text>
          <Ionicons name="chevron-forward" size={14} color="#666" />
        </Pressable>
      ) : null}
    </View>
  );
}

function WatchNextCard({ movie }: { movie: Movie }) {
  const router = useRouter();
  const year = movie.release_date
    ? new Date(movie.release_date).getFullYear()
    : "";

  return (
    <Pressable
      onPress={() => router.push(`/movie/${movie.id}`)}
      className="bg-surface rounded-2xl p-3 mr-4 shadow-sm border border-border"
      style={{ width: 280 }}
    >
      <View className="flex-row">
        <Image
          source={{ uri: getImageUrl(movie.poster_path, "w342") }}
          className="w-20 h-28 rounded-xl"
          resizeMode="cover"
        />
        <View className="flex-1 ml-3 justify-center">
          <Text className="text-base font-bold text-primary" numberOfLines={2}>
            {movie.title}
          </Text>
          <Text className="text-sm text-secondary mt-1">
            {year} {movie.runtime ? `· ${Math.floor(movie.runtime / 60)}h ${movie.runtime % 60}m` : ""}
          </Text>
          <View className="flex-row items-center mt-2 gap-2">
            <View className="bg-yellow-100 px-2 py-0.5 rounded-md flex-row items-center">
              <Ionicons name="star" size={12} color="#f59e0b" />
              <Text className="text-xs font-semibold text-yellow-700 ml-1">
                {movie.vote_average.toFixed(1)}
              </Text>
            </View>
            <Text className="text-xs text-secondary bg-gray-100 px-2 py-0.5 rounded-md">
              Movie
            </Text>
          </View>
        </View>
      </View>
    </Pressable>
  );
}

function TrendingCard({ movie }: { movie: Movie }) {
  const router = useRouter();

  return (
    <Pressable
      onPress={() => router.push(`/movie/${movie.id}`)}
      className="mr-3"
      style={{ width: 140 }}
    >
      <View className="relative">
        <Image
          source={{ uri: getImageUrl(movie.poster_path, "w342") }}
          className="w-full h-52 rounded-2xl"
          resizeMode="cover"
        />
        <View className="absolute inset-0 items-center justify-center">
          <View className="w-10 h-10 rounded-full bg-black/40 items-center justify-center">
            <Ionicons name="play" size={18} color="#fff" />
          </View>
        </View>
      </View>
      <Text className="text-sm font-medium text-primary mt-2" numberOfLines={1}>
        {movie.title}
      </Text>
    </Pressable>
  );
}

function HighestRatedCard({ movie }: { movie: Movie }) {
  const router = useRouter();

  return (
    <Pressable
      onPress={() => router.push(`/movie/${movie.id}`)}
      className="mr-3"
      style={{ width: 140 }}
    >
      <Image
        source={{ uri: getImageUrl(movie.poster_path, "w342") }}
        className="w-full h-52 rounded-2xl"
        resizeMode="cover"
      />
      <Text className="text-sm font-medium text-primary mt-2" numberOfLines={1}>
        {movie.title}
      </Text>
    </Pressable>
  );
}

export default function BrowseScreen() {
  const { data: popular, isLoading: popularLoading } = useQuery({
    queryKey: ["popular"],
    queryFn: () => getPopularMovies(),
  });
  const { data: trending, isLoading: trendingLoading } = useQuery({
    queryKey: ["trending"],
    queryFn: () => getTrendingMovies("week"),
  });
  const { data: topRated, isLoading: ratedLoading } = useQuery({
    queryKey: ["topRated"],
    queryFn: () => getTopRatedMovies(),
  });

  return (
    <ScrollView className="flex-1 bg-background" showsVerticalScrollIndicator={false}>
      {/* Header */}
      <View className="flex-row items-center justify-between px-5 pt-14 pb-4">
        <View className="flex-row items-center">
          <View className="w-10 h-10 rounded-full bg-primary items-center justify-center mr-3">
            <Text className="text-white font-bold">T</Text>
          </View>
          <View>
            <Text className="text-base font-bold text-primary">Tyrese</Text>
            <Text className="text-xs text-secondary">Free plan</Text>
          </View>
        </View>
        <View className="flex-row gap-3">
          <Pressable className="w-10 h-10 rounded-full border border-border items-center justify-center bg-surface">
            <Ionicons name="notifications-outline" size={20} color="#1a1a1a" />
          </Pressable>
          <Pressable className="w-10 h-10 rounded-full border border-border items-center justify-center bg-surface">
            <Ionicons name="menu" size={20} color="#1a1a1a" />
          </Pressable>
        </View>
      </View>

      {/* Watch Next */}
      <View className="mt-2">
        <SectionHeader
          title="Watch next"
          subtitle="Based on your interests"
          action="List view"
        />
        {popularLoading ? (
          <ActivityIndicator className="ml-5 mt-2" />
        ) : (
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            className="pl-5 pb-2"
          >
            {popular?.results.slice(0, 5).map((movie) => (
              <WatchNextCard key={movie.id} movie={movie} />
            ))}
          </ScrollView>
        )}
      </View>

      {/* Trending Now */}
      <View className="mt-6">
        <SectionHeader
          title="Trending now"
          subtitle="Based on your saved movies"
          action="Show all"
        />
        {trendingLoading ? (
          <ActivityIndicator className="ml-5 mt-2" />
        ) : (
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            className="pl-5 pb-2"
          >
            {trending?.results.slice(0, 10).map((movie) => (
              <TrendingCard key={movie.id} movie={movie} />
            ))}
          </ScrollView>
        )}
      </View>

      {/* Highest Rated */}
      <View className="mt-6 mb-10">
        <SectionHeader title="Highest rated" subtitle="Community rating" action="Show all" />
        {ratedLoading ? (
          <ActivityIndicator className="ml-5 mt-2" />
        ) : (
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            className="pl-5 pb-2"
          >
            {topRated?.results.slice(0, 10).map((movie) => (
              <HighestRatedCard key={movie.id} movie={movie} />
            ))}
          </ScrollView>
        )}
      </View>
    </ScrollView>
  );
}
