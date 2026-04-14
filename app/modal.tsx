import { useProduct } from "@/contexts/ProductContext";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useLocalSearchParams, useRouter } from "expo-router";
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

export default function ModalScreen() {
  const { product } = useProduct();
  const { mode } = useLocalSearchParams();
  const router = useRouter();

  const isView = mode === "view";

  const handleSave = async () => {
    const stored = await AsyncStorage.getItem("produtos");
    const lista = stored ? JSON.parse(stored) : [];
    lista.push(product);
    await AsyncStorage.setItem("produtos", JSON.stringify(lista));
    router.back();
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Image
        source={{ uri: product?.thumbnail }}
        style={styles.productImage}
        resizeMode="contain"
      />

      <View style={styles.brandContainer}>
        <Image
          source={{ uri: product?.brand?.picture }}
          style={styles.brandImage}
          resizeMode="contain"
        />
        <Text style={styles.brandName}>{product?.brand?.name}</Text>
      </View>

      <Text style={styles.description}>{product?.description}</Text>

      <Text style={styles.sectionTitle}>Descrição</Text>
      <Text style={styles.ncm}>{product?.ncm?.description}</Text>

      {/* Botões */}
      <View style={styles.buttons}>
        <TouchableOpacity style={styles.btnBack} onPress={() => router.back()}>
          <Text style={styles.btnText}>Voltar</Text>
        </TouchableOpacity>

        {!isView && (
          <TouchableOpacity style={styles.btnSave} onPress={handleSave}>
            <Text style={styles.btnText}>Salvar na lista</Text>
          </TouchableOpacity>
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 24,
    alignItems: "center",
  },
  productImage: {
    width: 200,
    height: 200,
    marginBottom: 24,
  },
  brandContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginBottom: 16,
  },
  brandImage: {
    width: 40,
    height: 40,
  },
  brandName: {
    fontSize: 18,
    fontWeight: "bold",
  },
  description: {
    fontSize: 16,
    textAlign: "center",
    marginBottom: 24,
    color: "#333",
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: "bold",
    color: "#888",
    alignSelf: "flex-start",
    marginBottom: 4,
  },
  ncm: {
    fontSize: 13,
    color: "#555",
    alignSelf: "flex-start",
    lineHeight: 20,
    marginBottom: 32,
  },
  buttons: {
    flexDirection: "row",
    gap: 12,
    width: "100%",
  },
  btnBack: {
    flex: 1,
    padding: 14,
    borderRadius: 8,
    backgroundColor: "#ccc",
    alignItems: "center",
  },
  btnSave: {
    flex: 1,
    padding: 14,
    borderRadius: 8,
    backgroundColor: "#000",
    alignItems: "center",
  },
  btnText: {
    color: "#fff",
    fontWeight: "bold",
  },
});
