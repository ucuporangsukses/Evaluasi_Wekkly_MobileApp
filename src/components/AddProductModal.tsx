import React, { useState } from "react";
import { View, Text, TextInput, Button, Modal, StyleSheet, Alert } from "react-native";
import { Product } from "../types";

interface AddProductModalProps {
  visible: boolean;
  onClose: () => void;
  onAddProduct: (product: Product) => void;
}

const AddProductModal: React.FC<AddProductModalProps> = ({ visible, onClose, onAddProduct }) => {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [image, setImage] = useState("");
  const [description, setDescription] = useState("");

  const handleSubmit = () => {
    if (!name || !price || !image) {
      Alert.alert("Error", "Nama, harga, dan URL gambar wajib diisi!");
      return;
    }

    const numericPrice = Number(price);
    if (isNaN(numericPrice)) {
      Alert.alert("Error", "Harga harus berupa angka!");
      return;
    }

    const newProduct: Product = {
      id: Date.now().toString(),
      name,
      price: numericPrice,
      image,
      description,
    };

    onAddProduct(newProduct);
    setName("");
    setPrice("");
    setImage("");
    setDescription("");
  };

  return (
    <Modal visible={visible} animationType="slide" onRequestClose={onClose}>
      <View style={styles.modalContainer}>
        <Text style={styles.title}>Tambah Produk Baru</Text>
        <TextInput placeholder="Nama Produk" style={styles.input} value={name} onChangeText={setName} />
        <TextInput placeholder="Harga" style={styles.input} value={price} onChangeText={setPrice} keyboardType="numeric" />
        <TextInput placeholder="URL Gambar" style={styles.input} value={image} onChangeText={setImage} />
        <TextInput placeholder="Deskripsi (Opsional)" style={styles.input} value={description} onChangeText={setDescription} />
        <View style={styles.buttonRow}>
          <Button title="Batal" onPress={onClose} />
          <Button title="Tambah" onPress={handleSubmit} />
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  modalContainer: {
    flex: 1,
    justifyContent: "center",
    padding: 20,
    backgroundColor: "#fff",
  },
  title: { fontSize: 20, fontWeight: "bold", marginBottom: 15 },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    padding: 10,
    marginBottom: 10,
  },
  buttonRow: { flexDirection: "row", justifyContent: "space-between", marginTop: 10 },
});

export default AddProductModal;
