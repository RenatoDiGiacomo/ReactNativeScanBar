import { Ionicons } from "@expo/vector-icons";
import { CameraView, useCameraPermissions } from "expo-camera";
import { useFocusEffect, useRouter } from "expo-router";
import { useCallback, useState } from "react";
import {
  Alert,
  Button,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

import { useProduct } from "@/contexts/ProductContext";
import { api } from "@/services/api";

export default function ScanPage() {
  const [permission, requestPermission] = useCameraPermissions();
  const [scanned, setScanned] = useState(false);
  const [detected, setDetected] = useState<string | null>(null);

  const { setProduct } = useProduct();

  const router = useRouter();

  const handleBarcodeScanned = ({ data }: any) => {
    if (!detected) {
      setDetected(data);
    }
  };

  const handleConfirm = async () => {
    setScanned(true);
    try {
      const response = await api.get(`/gtins/789600777`);
      console.log("response: ", JSON.stringify(response));
      const data = response.data;
      setProduct({
        description: data?.description,
        thumbnail: data?.thumbnail,
        brand: {
          name: data?.brand?.name,
          picture: data?.brand?.picture,
        },
        ncm: {
          description: data?.ncm?.description,
        },
      });

      router.push("/modal");
    } catch (error: any) {
      console.log(typeof error.status);
      if (error.status === 404) {
        Alert.alert("Produto não Localizado");
        setDetected(null);
        setScanned(false);
      } else {
        Alert.alert("Erro no sistema");
      }
    }
  };

  const handleCleanDetected = () => {
    setDetected(null);
    setScanned(false);
  };

  useFocusEffect(
    useCallback(() => {
      setDetected(null);
      setScanned(false);
    }, []),
  );

  if (!permission) return <View />;

  if (!permission.granted) {
    return (
      <View style={styles.container}>
        <Text>Precisamos de permissão para usar a câmera</Text>
        <Button title="Permitir câmera" onPress={requestPermission} />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {detected && (
        <View style={styles.numberCatch}>
          <Text style={styles.numberCatchText}>N°. Codigo: {detected}</Text>
          <Button title="Limpar" onPress={handleCleanDetected} />
        </View>
      )}

      <CameraView
        style={styles.camera}
        facing="back"
        onBarcodeScanned={scanned ? undefined : handleBarcodeScanned}
        barcodeScannerSettings={{
          barcodeTypes: ["ean13", "ean8"],
        }}
      ></CameraView>

      {detected && !scanned && (
        <TouchableOpacity
          style={styles.captureBtn}
          onPress={() => handleConfirm()}
        >
          <Ionicons
            style={styles.captureBtnIcon}
            name="scan"
            size={52}
            color={"grey"}
          />
        </TouchableOpacity>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  camera: { flex: 1 },
  numberCatch: {
    position: "absolute",
    zIndex: 99,
    backgroundColor: "white",
    width: "100%",
  },
  numberCatchText: { paddingVertical: 12, textAlign: "center", marginTop: 50 },
  captureBtn: {
    position: "absolute",
    bottom: 48,
    left: 0,
    right: 0,
    justifyContent: "center",
    alignItems: "center",
  },
  captureBtnIcon: {
    backgroundColor: "white",
    alignItems: "center",
    justifyContent: "center",
    padding: 12,
    borderRadius: 50,
  },
});
