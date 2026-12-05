import React from "react";
import { Stack } from "expo-router";
import {
  QueryClient,
  QueryClientProvider,
} from "@tanstack/react-query";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { AuthProvider } from "../src/context/AuthContext";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5,
      retry: 1,
    },
  },
});

export default function RootLayout() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <QueryClientProvider client={queryClient}>
        <AuthProvider>
          <Stack
            screenOptions={{
              headerStyle: {
                backgroundColor: "#F8FAFC",
              },
              headerTintColor: "#0F172A",
              headerTitleStyle: {
                fontWeight: "700",
              },
              contentStyle: {
                backgroundColor: "#F8FAFC",
              },
            }}
          >
            <Stack.Screen
              name="(tabs)"
              options={{ headerShown: false }}
            />
            <Stack.Screen
              name="events/[id]"
              options={{ title: "Event Details" }}
            />
            <Stack.Screen
              name="login"
              options={{ title: "Sign in" }}
            />
            <Stack.Screen
              name="account"
              options={{ title: "Account" }}
            />
            <Stack.Screen
              name="+not-found"
              options={{ title: "Not Found" }}
            />
          </Stack>
        </AuthProvider>
      </QueryClientProvider>
    </GestureHandlerRootView>
  );
}
