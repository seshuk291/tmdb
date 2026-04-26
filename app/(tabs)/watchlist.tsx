import React, { useState } from "react";
import {
  View,
  Text,
  Pressable,
  FlatList,
  Image,
} from "react-native";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { useWatchlist } from "@/contexts/WatchlistContext";
import { getImageUrl } from "@/lib/tmdb";

export default function WatchlistScreen() {
  const { watchlist } = useWatchlist();
  const router = useRouter();
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");

  return (
    <View className="flex-1 bg-background">
      {/* Header */}
      <View className="flex-row items-center justify-between px-5 pt-14 pb-4">
        <Text className="text-xl font-bold text-primary">My watchlist</Text>
        <View className="flex-row bg-gray-100 rounded-full p-1">
          <Pressable
            onPress={() => setViewMode("grid")}
            className={`flex-row items-center px-3 py-1.5 rounded-full ${
              viewMode === "grid" ? "bg-white shadow-sm" : ""
            }`}
          >
            <Ionicons
              name="grid-outline"
              size={14}
              color={viewMode === "grid" ? "#1a1a1a" : "#9ca3af"}
            />
            <Text
              className={`text-xs ml-1 font-medium ${
                viewMode === "grid" ? "text-primary" : "text-secondary"
              }`}
            >
              Grid
            </Text>
          </Pressable>
          <Pressable
            onPress={() => setViewMode("list")}
            className={`flex-row items-center px-3 py-1.5 rounded-full ${
              viewMode === "list" ? "bg-white shadow-sm" : ""
            }`}
          >
            <Ionicons
              name="list-outline"
              size={14}
              color={viewMode === "list" ? "#1a1a1a" : "#9ca3af"}
            />
            <Text
              className={`text-xs ml-1 font-medium ${
                viewMode === "list" ? "text-primary" : "text-secondary"
              }`}
            >
              List
            </Text>
          </Pressable>
        </View>
      </View>

      {/* Subheader */}
      <View className="flex-row items-center justify-between px-5 mb-4">
        <Text className="text-sm text-secondary">
          {watchlist.length} items
        </Text>
        <View className="flex-row items-center gap-3">
          <Pressable className="flex-row items-center">
            <Ionicons name="funnel-outline" size={14} color="#666" />
            <Text className="text-sm text-secondary ml-1">Custom order</Text>
          </Pressable>
          <Ionicons name="search-outline" size={18} color="#666" />
        </View>
      </View>

      {/* Content */}
      {watchlist.length === 0 ? (
        <View className="flex-1 items-center justify-center px-10">
          <Ionicons name="bookmark-outline" size={48} color="#d1d5db" />
          <Text className="text-lg font-semibold text-primary mt-4 text-center">
            Your watchlist is empty
          </Text>
          <Text className="text-sm text-secondary mt-2 text-center">
            Save movies you want to watch later and they will appear here.
          </Text>
          <Pressable
            onPress={() => router.push("/")}
            className="mt-6 bg-accent px-6 py-3 rounded-full"
          >
            <Text className="text-white font-medium">Browse Movies</Text>
          </Pressable>
        </View>
      ) : viewMode === "grid" ? (
        <FlatList
          data={watchlist}
          keyExtractor={(item) => item.id.toString()}
          numColumns={2}
          contentContainerStyle={{ paddingHorizontal: 16, paddingBottom: 20 }}
          columnWrapperStyle={{ justifyContent: "space-between", marginBottom: 16 }}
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
      ) : (
        <FlatList
          data={watchlist}
          keyExtractor={(item) => item.id.toString()}
          contentContainerStyle={{ paddingHorizontal: 16, paddingBottom: 20 }}
          renderItem={({ item }) => (
            <Pressable
              onPress={() => router.push(`/movie/${item.id}`)}
              className="flex-row bg-surface rounded-2xl p-3 mb-3 border border-border"
            >
              <Image
                source={{ uri: getImageUrl(item.poster_path, "w185") }}
                className="w-16 h-24 rounded-xl"
                resizeMode="cover"
              />
              <View className="flex-1 ml-3 justify-center">
                <Text className="text-base font-bold text-primary" numberOfLines={1}>
                  {item.title}
                </Text>
                <Text className="text-sm text-secondary mt-1">
                  {item.release_date
                    ? new Date(item.release_date).getFullYear()
                    : ""}
                </Text>
                <View className="flex-row items-center mt-2">
                  <Ionicons name="star" size={12} color="#f59e0b" />
                  <Text className="text-xs text-secondary ml-1">
                    {item.vote_average.toFixed(1)}
                  </Text>
                </View>
              </View>
            </Pressable>
          )}
        />
      )}
    </View>
  );
}
