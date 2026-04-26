import React, { useState, useMemo } from "react";
import {
  View,
  Text,
  ScrollView,
  Pressable,
  Image,
} from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { getImageUrl } from "@/lib/tmdb";

const THEATERS = [
  { id: "1", name: "Broadway, New York", times: ["9:30 AM", "12:30 PM", "4:00 PM", "8:00 PM", "11:30 PM"] },
  { id: "2", name: "Gershwin Theatre", times: ["9:30 AM", "12:30 PM", "4:00 PM"] },
  { id: "3", name: "Symphony Space", times: ["9:30 AM", "12:30 PM", "4:00 PM", "8:00 PM"] },
  { id: "4", name: "AMC 84th Street 6", times: ["9:00 AM", "12:30 PM", "4:00 PM", "8:00 PM"] },
];

const SEAT_PRICE = 56;

function generateSeats() {
  const rows = ["A", "B", "C", "D", "E", "F", "G", "H"];
  const seats: {
    id: string;
    row: string;
    col: number;
    status: "available" | "occupied";
  }[] = [];
  rows.forEach((row) => {
    for (let col = 1; col <= 12; col++) {
      seats.push({
        id: `${row}${col}`,
        row,
        col,
        status: Math.random() > 0.7 ? "occupied" : "available",
      });
    }
  });
  return seats;
}

export default function SeatSelectionScreen() {
  const { movieId, title, poster } = useLocalSearchParams();
  const router = useRouter();

  const [selectedDate, setSelectedDate] = useState(0);
  const [selectedTheater, setSelectedTheater] = useState(THEATERS[0]);
  const [selectedTime, setSelectedTime] = useState(THEATERS[0].times[0]);
  const [selectedSeats, setSelectedSeats] = useState<string[]>([]);

  const seats = useMemo(() => generateSeats(), []);

  const dates = useMemo(() => {
    const arr = [];
    const today = new Date();
    for (let i = 0; i < 7; i++) {
      const d = new Date(today);
      d.setDate(today.getDate() + i);
      arr.push({
        day: d.toLocaleDateString("en-US", { weekday: "short" }),
        date: d.getDate(),
        full: d.toISOString().split("T")[0],
      });
    }
    return arr;
  }, []);

  const toggleSeat = (seatId: string, status: string) => {
    if (status === "occupied") return;
    setSelectedSeats((prev) =>
      prev.includes(seatId)
        ? prev.filter((s) => s !== seatId)
        : [...prev, seatId]
    );
  };

  const total = selectedSeats.length * SEAT_PRICE;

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
        <View className="flex-1 flex-row items-center">
          <Image
            source={{ uri: getImageUrl(poster as string, "w92") }}
            className="w-10 h-14 rounded-lg"
            resizeMode="cover"
          />
          <View className="ml-3 flex-1">
            <Text className="text-sm font-bold text-primary" numberOfLines={1}>
              {title}
            </Text>
            <View className="flex-row items-center mt-0.5">
              <Ionicons name="star" size={10} color="#f59e0b" />
              <Text className="text-xs text-secondary ml-1">8.6</Text>
              <Text className="text-xs text-secondary ml-2">114 min</Text>
            </View>
          </View>
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} className="flex-1">
        {/* Date selector */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          className="px-5 mb-4"
        >
          {dates.map((d, idx) => (
            <Pressable
              key={idx}
              onPress={() => setSelectedDate(idx)}
              className={`items-center justify-center w-14 h-16 rounded-2xl mr-3 border ${
                selectedDate === idx
                  ? "bg-accent border-accent"
                  : "bg-surface border-border"
              }`}
            >
              <Text
                className={`text-xs font-medium ${
                  selectedDate === idx ? "text-white/80" : "text-secondary"
                }`}
              >
                {d.day}
              </Text>
              <Text
                className={`text-lg font-bold mt-0.5 ${
                  selectedDate === idx ? "text-white" : "text-primary"
                }`}
              >
                {d.date}
              </Text>
            </Pressable>
          ))}
        </ScrollView>

        {/* Theaters */}
        <View className="px-5 mb-4">
          {THEATERS.map((theater) => (
            <View key={theater.id} className="mb-4">
              <Text className="text-sm font-semibold text-primary mb-2">
                {theater.name}
              </Text>
              <View className="flex-row flex-wrap gap-2">
                {theater.times.map((time) => (
                  <Pressable
                    key={time}
                    onPress={() => {
                      setSelectedTheater(theater);
                      setSelectedTime(time);
                    }}
                    className={`px-4 py-2 rounded-xl border ${
                      selectedTheater.id === theater.id &&
                      selectedTime === time
                        ? "bg-accent border-accent"
                        : "bg-surface border-border"
                    }`}
                  >
                    <Text
                      className={`text-sm font-medium ${
                        selectedTheater.id === theater.id &&
                        selectedTime === time
                          ? "text-white"
                          : "text-primary"
                      }`}
                    >
                      {time}
                    </Text>
                  </Pressable>
                ))}
              </View>
            </View>
          ))}
        </View>

        {/* Screen indicator */}
        <View className="items-center mb-4">
          <View className="w-48 h-1 bg-gray-300 rounded-full mb-2" />
          <Text className="text-xs text-secondary">Screen</Text>
        </View>

        {/* Seat Map */}
        <View className="px-5 mb-6">
          <View className="flex-row justify-center flex-wrap gap-1">
            {seats.map((seat) => {
              const isSelected = selectedSeats.includes(seat.id);
              return (
                <Pressable
                  key={seat.id}
                  onPress={() => toggleSeat(seat.id, seat.status)}
                  className={`w-6 h-6 rounded-md items-center justify-center border ${
                    seat.status === "occupied"
                      ? "bg-gray-200 border-gray-200"
                      : isSelected
                      ? "bg-accent border-accent"
                      : "bg-transparent border-gray-300"
                  }`}
                >
                  {seat.status !== "occupied" && (
                    <Text
                      className={`text-[8px] font-medium ${
                        isSelected ? "text-white" : "text-secondary"
                      }`}
                    >
                      {seat.col}
                    </Text>
                  )}
                </Pressable>
              );
            })}
          </View>
          <View className="flex-row justify-center gap-6 mt-4">
            <View className="flex-row items-center">
              <View className="w-4 h-4 rounded border border-gray-300 mr-2" />
              <Text className="text-xs text-secondary">Available</Text>
            </View>
            <View className="flex-row items-center">
              <View className="w-4 h-4 rounded bg-accent mr-2" />
              <Text className="text-xs text-secondary">Selected</Text>
            </View>
            <View className="flex-row items-center">
              <View className="w-4 h-4 rounded bg-gray-200 mr-2" />
              <Text className="text-xs text-secondary">Booked</Text>
            </View>
          </View>
        </View>
      </ScrollView>

      {/* Bottom Bar */}
      <View className="bg-surface px-5 pt-4 pb-8 border-t border-border">
        <View className="flex-row items-center justify-between mb-4">
          <View>
            <Text className="text-xs text-secondary">
              Selected Seats {selectedSeats.join(", ") || "None"}
            </Text>
            <Text className="text-2xl font-bold text-primary mt-1">
              ${total.toFixed(2)}
            </Text>
          </View>
          <Pressable className="px-4 py-2 rounded-xl border border-border">
            <Text className="text-sm text-secondary">Add Coupon</Text>
          </Pressable>
        </View>
        <Pressable
          disabled={selectedSeats.length === 0}
          onPress={() =>
            router.push({
              pathname: "/booking/checkout",
              params: {
                movieId: movieId as string,
                title: title as string,
                poster: poster as string,
                seats: selectedSeats.join(","),
                total: total.toString(),
                theater: selectedTheater.name,
                time: selectedTime,
                date: dates[selectedDate].full,
              },
            })
          }
          className={`py-4 rounded-2xl items-center ${
            selectedSeats.length === 0 ? "bg-gray-300" : "bg-accent"
          }`}
        >
          <Text className="text-white font-bold text-base">Book Now</Text>
        </Pressable>
      </View>
    </View>
  );
}
