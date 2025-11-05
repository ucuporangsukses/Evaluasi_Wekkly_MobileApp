import React, { useState } from "react";
import { View, FlatList, Button, StyleSheet, Alert } from "react-native";
import ProductCard from "../components/ProductCard";
import AddProductModal from "../components/AddProductModal";
import { initialProducts } from "../data/productsData";
import { Product } from "../types";

const HomeScreen = () => {
  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [modalVisible, setModalVisible] = useState(false);

  const handleAddProduct = (newProduct: Product) => {
    if (!newProduct.name || !newProduct.price || !newProduct.image) {
      Alert.alert("Error", "Nama, harga, dan URL gambar wajib diisi!");
      return;
    }

    if (isNaN(Number(newProduct.price))) {
      Alert.alert("Error", "Harga harus berupa angka!");
      return;
    }

    setProducts((prev) => [
      ...prev,
      { ...newProduct, id: (prev.length + 1).toString() },
    ]);
    setModalVisible(false);
  };

  return (
    <View style={styles.container}>
      <FlatList
        data={products}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <ProductCard product={item} />}
      />
      <Button title="Tambah Produk" onPress={() => setModalVisible(true)} />
      <AddProductModal
        visible={modalVisible}
        onClose={() => setModalVisible(false)}
        onAddProduct={handleAddProduct}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 10,
  },
});

export default HomeScreen;
