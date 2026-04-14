import { ProductProvider } from "@/contexts/ProductContext";
import { Stack } from "expo-router";

export default function Layout() {
  return (
    <ProductProvider>
      <Stack>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen
          name="modal"
          options={{
            presentation: "modal",
          }}
        />
      </Stack>
    </ProductProvider>
  );
}
