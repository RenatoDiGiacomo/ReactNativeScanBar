import { useCallback, useState } from "react";
import { FlatList, Image, Text, TouchableOpacity, View } from "react-native";

import { useProduct } from "@/contexts/ProductContext";
import { Produto } from "@/types/Products";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useFocusEffect, useRouter } from "expo-router";

export default function HomeScreen() {
  const [lista, setLista] = useState<Produto[]>([]);
  const router = useRouter();
  const { setProduct } = useProduct();

  const handleItemPress = (item: Produto) => {
    setProduct(item);
    router.push({ pathname: "/modal", params: { mode: "view" } });
  };
  useFocusEffect(
    useCallback(() => {
      const carregar = async () => {
        const stored = await AsyncStorage.getItem("produtos");
        if (stored) setLista(JSON.parse(stored));
      };
      carregar();
    }, []),
  );

  return (
    <FlatList
      data={lista}
      keyExtractor={(item, index) => index.toString()}
      renderItem={({ item }) => (
        <TouchableOpacity onPress={() => handleItemPress(item)}>
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              borderBottomWidth: 1,
              paddingVertical: 12,
            }}
          >
            <Image
              source={{
                uri: item.thumbnail,
              }}
              style={{ width: 50, height: 50 }}
              resizeMode="contain"
            />
            <Text>{item.description}</Text>
          </View>
        </TouchableOpacity>
      )}
    />
  );
}
