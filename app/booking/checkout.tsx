import React, { useState } from "react";
import { View, Text, Pressable, ScrollView } from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { Image } from "expo-image";
import { Ionicons } from "@expo/vector-icons";
import { getImageUrl } from "@/lib/tmdb";

export default function CheckoutScreen() {
  const router = useRouter();
  const { title, poster, seats, total, theater, time, date } =
    useLocalSearchParams();

  const seatList = (seats as string).split(",");
  const coupon = 2;
  const finalTotal = Number(total) - coupon;

  const [paymentMethod, setPaymentMethod] = useState<"card" | "paypal" | "google">("card");

  return (
    <View className="flex-1 bg-background">
      {/* Header */}
      <View className="flex-row items-center px-5 pt-14 pb-4">
        <Pressable
          onPress={() => router.back()}
          className="w-10 h-10 rounded-full bg-surface border border-border items-center justify-center mr-4"
        >
          <Ionicons name="arrow-back" size={20} color="#1a1a1a" />
        </Pressable>
        <Text className="text-lg font-bold text-primary">Payment</Text>
      </View>

      <ScrollView className="flex-1 px-5" showsVerticalScrollIndicator={false}>
        {/* Movie Summary */}
        <View className="flex-row items-center bg-surface rounded-2xl p-4 border border-border mb-6">
          <Image
            source={{ uri: getImageUrl(poster as string, "w92") }}
            className="w-12 h-16 rounded-lg"
            contentFit="cover"
          />
          <View className="ml-3 flex-1">
            <Text className="text-sm font-bold text-primary" numberOfLines={1}>
              {title}
            </Text>
            <Text className="text-xs text-secondary mt-0.5">
              {theater} · {time}
            </Text>
          </View>
        </View>

        {/* Your Cards */}
        <Text className="text-sm font-semibold text-primary mb-3">Your Cards</Text>
        <View className="bg-accent rounded-2xl p-5 mb-6 shadow-lg">
          <View className="flex-row justify-between items-start">
            <View>
              <Text className="text-white/80 text-sm">David Johnson</Text>
              <Text className="text-white text-lg font-semibold mt-4 tracking-widest">
                **** **** **** 4404
              </Text>
              <Text className="text-white/80 text-xs mt-2">01/2021</Text>
            </View>
            <View className="w-10 h-10 rounded-full bg-yellow-500/80 items-center justify-center">
              <View className="w-3 h-3 rounded-full bg-red-500 absolute left-2" />
              <View className="w-3 h-3 rounded-full bg-yellow-300 absolute right-2" />
            </View>
          </View>
        </View>

        {/* Pay with */}
        <Text className="text-sm font-semibold text-primary mb-3">Pay with</Text>
        <Pressable
          onPress={() => setPaymentMethod("paypal")}
          className={`flex-row items-center bg-surface rounded-2xl p-4 border mb-3 ${
            paymentMethod === "paypal" ? "border-accent" : "border-border"
          }`}
        >
          <Ionicons name="logo-paypal" size={24} color="#003087" />
          <Text className="flex-1 ml-3 text-sm font-medium text-primary">PayPal</Text>
          {paymentMethod === "paypal" && (
            <Ionicons name="checkmark-circle" size={20} color="#2563eb" />
          )}
        </Pressable>
        <Pressable
          onPress={() => setPaymentMethod("google")}
          className={`flex-row items-center bg-surface rounded-2xl p-4 border mb-6 ${
            paymentMethod === "google" ? "border-accent" : "border-border"
          }`}
        >
          <Ionicons name="logo-google" size={24} color="#4285F4" />
          <Text className="flex-1 ml-3 text-sm font-medium text-primary">Google Pay</Text>
          {paymentMethod === "google" && (
            <Ionicons name="checkmark-circle" size={20} color="#2563eb" />
          )}
        </Pressable>

        {/* Order Summary */}
        <Text className="text-sm font-semibold text-primary mb-3">Order Summary</Text>
        <View className="bg-surface rounded-2xl p-4 border border-border mb-6">
          <View className="flex-row justify-between mb-2">
            <Text className="text-sm text-secondary">Total Seats</Text>
            <Text className="text-sm text-primary">
              ${total} x {seatList.length}
            </Text>
          </View>
          <View className="flex-row justify-between mb-2">
            <Text className="text-sm text-secondary">Coupon Added</Text>
            <Text className="text-sm text-green-600">-${coupon}</Text>
          </View>
          <View className="border-t border-border mt-2 pt-2 flex-row justify-between">
            <Text className="text-base font-bold text-primary">Total Amount</Text>
            <Text className="text-base font-bold text-primary">
              ${finalTotal.toFixed(2)}
            </Text>
          </View>
        </View>
      </ScrollView>

      {/* Checkout Button */}
      <View className="px-5 pt-4 pb-8 bg-surface border-t border-border">
        <Pressable
          onPress={() =>
            router.push({
              pathname: "/booking/ticket",
              params: {
                title: title as string,
                poster: poster as string,
                theater: theater as string,
                time: time as string,
                date: date as string,
                seats: seats as string,
                total: finalTotal.toString(),
              },
            })
          }
          className="bg-accent py-4 rounded-2xl items-center"
        >
          <Text className="text-white font-bold text-base">Checkout</Text>
        </Pressable>
      </View>
    </View>
  );
}
