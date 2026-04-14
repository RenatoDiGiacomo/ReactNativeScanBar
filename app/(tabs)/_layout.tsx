import { Ionicons } from "@expo/vector-icons";
import { Tabs } from "expo-router";
import React from "react";

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: true,
        tabBarActiveTintColor: "black",
      }}
    >
      <Tabs.Screen
        name="list"
        options={{
          title: "Lista",
          tabBarIcon: ({ color }) => (
            <Ionicons size={28} name="list" color={color} />
          ),
        }}
      />

      <Tabs.Screen
        name="scan"
        options={{
          headerShown: false,
          tabBarLabel: "Escanear Produto",
          tabBarIcon: ({ color }) => (
            <Ionicons size={28} name="camera" color={color} />
          ),
        }}
      />
    </Tabs>
  );
}
