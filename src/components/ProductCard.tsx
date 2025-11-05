import React from "react";
import { View, Text, Image, StyleSheet } from "react-native";
import { Product } from "../types";

const ProductCard: React.FC<{ product: Product }> = ({ product }) => (
  <View style={styles.card}>
    <Image source={{ uri: product.image }} style={styles.image} />
    <View style={styles.info}>
      <Text style={styles.name}>{product.name}</Text>
      <Text style={styles.price}>Rp {product.price}</Text>
      {product.description ? <Text style={styles.description}>{product.description}</Text> : null}
    </View>
  </View>
);

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#fff",
    borderRadius: 8,
    padding: 10,
    marginBottom: 10,
    flexDirection: "row",
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 2,
  },
  image: { width: 80, height: 80, borderRadius: 8 },
  info: { flex: 1, marginLeft: 10 },
  name: { fontWeight: "bold", fontSize: 16 },
  price: { color: "green", marginVertical: 4 },
  description: { color: "#666" },
});

export default ProductCard;
