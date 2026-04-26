import React from "react";
import { View, Text, Pressable } from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";

function FakeQRCode() {
  return (
    <View className="w-32 h-32 bg-white p-2 rounded-xl">
      <View className="flex-row flex-wrap">
        {Array.from({ length: 100 }).map((_, i) => (
          <View
            key={i}
            className={`w-[10%] h-[10%] ${
              Math.random() > 0.5 ? "bg-black" : "bg-white"
            }`}
          />
        ))}
      </View>
    </View>
  );
}

function FakeBarcode() {
  return (
    <View className="h-12 flex-row items-end">
      {Array.from({ length: 40 }).map((_, i) => {
        const h = Math.random() > 0.5 ? "100%" : "60%";
        const w = Math.random() > 0.7 ? 3 : 1.5;
        return (
          <View
            key={i}
            className="bg-black mx-[1px]"
            style={{ width: w, height: h }}
          />
        );
      })}
    </View>
  );
}

export default function TicketScreen() {
  const router = useRouter();
  const { title, theater, time, date, seats } =
    useLocalSearchParams();

  const seatList = (seats as string).split(",");

  return (
    <View className="flex-1 bg-accent">
      {/* Header */}
      <View className="flex-row items-center px-5 pt-14 pb-4">
        <Pressable
          onPress={() => router.replace("/")}
          className="w-10 h-10 rounded-full bg-white/20 items-center justify-center mr-4"
        >
          <Ionicons name="arrow-back" size={20} color="#fff" />
        </Pressable>
        <Text className="text-lg font-bold text-white">My Ticket</Text>
      </View>

      <View className="flex-1 items-center justify-center px-6">
        <View className="bg-white rounded-3xl w-full overflow-hidden">
          {/* Ticket Header */}
          <View className="bg-accent px-6 pt-6 pb-8">
            <Text className="text-white/80 text-sm">Movie</Text>
            <Text className="text-white text-xl font-bold mt-1" numberOfLines={1}>
              {title}
            </Text>
          </View>

          {/* Ticket Body */}
          <View className="px-6 -mt-4 bg-white rounded-t-3xl pt-6">
            <View className="flex-row justify-between mb-4">
              <View className="flex-1">
                <Text className="text-xs text-secondary mb-1">Theatre</Text>
                <Text className="text-sm font-semibold text-primary" numberOfLines={1}>
                  {theater}
                </Text>
              </View>
              <View className="w-px bg-border mx-3" />
              <View className="flex-1">
                <Text className="text-xs text-secondary mb-1">Order ID</Text>
                <Text className="text-sm font-semibold text-primary">
                  22DG6664FG
                </Text>
              </View>
            </View>

            <View className="flex-row justify-between mb-4">
              <View className="flex-1">
                <Text className="text-xs text-secondary mb-1">Screen</Text>
                <Text className="text-sm font-semibold text-primary">
                  Number 4
                </Text>
              </View>
              <View className="w-px bg-border mx-3" />
              <View className="flex-1">
                <Text className="text-xs text-secondary mb-1">Date</Text>
                <Text className="text-sm font-semibold text-primary">{date}</Text>
              </View>
            </View>

            <View className="flex-row justify-between mb-6">
              <View className="flex-1">
                <Text className="text-xs text-secondary mb-1">Time</Text>
                <Text className="text-sm font-semibold text-primary">{time}</Text>
              </View>
              <View className="w-px bg-border mx-3" />
              <View className="flex-1">
                <Text className="text-xs text-secondary mb-1">Seat</Text>
                <Text className="text-sm font-semibold text-primary">
                  {seatList.join(", ")}
                </Text>
              </View>
            </View>

            {/* Dashed divider */}
            <View className="flex-row items-center mb-6">
              <View className="w-3 h-3 rounded-full bg-accent -ml-7" />
              <View className="flex-1 border-t-2 border-dashed border-gray-200" />
              <View className="w-3 h-3 rounded-full bg-accent -mr-7" />
            </View>

            {/* QR and Barcode */}
            <View className="items-center mb-4">
              <FakeQRCode />
            </View>

            <View className="px-8 mb-6">
              <FakeBarcode />
            </View>

            <View className="items-center mb-6">
              <Text className="text-sm font-semibold text-primary">
                David Johnson
              </Text>
            </View>
          </View>
        </View>
      </View>
    </View>
  );
}
