import { Image } from "expo-image";
import { Link, useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { HomeHeader } from "@/components/home/home-header";
import { useSampleCart } from "@/contexts/sample-cart";
import { useResponsiveWidth } from "@/hooks/use-responsive-width";

type Product = {
  id: number;
  title: string;
  price: number;
  thumbnail: string;
  description: string;
};

const colors = ["Silver", "Gray", "Gold", "Black"];
const sizes = ["S", "M", "L", "XL"];

export default function ProductDetailScreen() {
  const { addItem, authReady, signedIn, saving, cartStatus, retryCart } = useSampleCart();
  const { id } = useLocalSearchParams<{ id?: string }>();
  const [product, setProduct] = useState<Product | null>(null);
  const [status, setStatus] = useState<"loading" | "ready" | "error">(
    "loading",
  );
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    async function loadProduct() {
      setProduct(null);
      setStatus("loading");
      try {
        if (typeof id !== "string" || !/^[1-9]\d*$/.test(id)) {
          throw new Error("Invalid product ID");
        }
        const response = await fetch(`https://dummyjson.com/products/${id}`, {
          signal: controller.signal,
        });
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        const data: Product = await response.json();
        if (
          data.id !== Number(id) ||
          typeof data.title !== "string" ||
          typeof data.price !== "number" ||
          !Number.isFinite(data.price) ||
          typeof data.thumbnail !== "string" ||
          typeof data.description !== "string"
        ) {
          throw new Error("Invalid product data");
        }
        if (!controller.signal.aborted) {
          setProduct(data);
          setStatus("ready");
        }
      } catch {
        if (!controller.signal.aborted) setStatus("error");
      }
    }
    loadProduct();
    return () => controller.abort();
  }, [id, attempt]);
  const [color, setColor] = useState("Gold");
  const [size, setSize] = useState("M");
  const [message, setMessage] = useState("");
  const width = useResponsiveWidth();
  const wide = Platform.OS !== "web" && width >= 768;

  async function handleAddToCart(product: Product) {
    if (!authReady) {
      setMessage("Checking your sign-in status...");
      return;
    }
    if (!signedIn) {
      setMessage("Please sign in to add products to your cart.");
      return;
    }
    if (cartStatus !== "ready") {
      setMessage(cartStatus === "loading" ? "Loading your cart..." : "Could not load your cart. Please try again.");
      return;
    }
    setMessage("Saving to your cart...");
    try {
      await addItem(product.id);
      setMessage("Added to your cart.");
    } catch (error) {
      console.error("Không thêm được sản phẩm:", error);
      setMessage("Could not add to your cart. Check your connection and Firestore permissions.");
    }
  }

  return (
    <SafeAreaView style={styles.screen} edges={["top", "left", "right"]}>
      <ScrollView
        contentContainerStyle={styles.scroll}
        keyboardShouldPersistTaps="handled"
      >
        <HomeHeader />
        <View style={styles.section}>
          <View style={styles.container}>
            {status === "loading" && (
              <View style={styles.status}>
                <ActivityIndicator color="#3167eb" />
                <Text>Loading product...</Text>
              </View>
            )}
            {status === "error" && (
              <View style={styles.status}>
                <Text accessibilityRole="alert">
                  Could not load product details.
                </Text>
                <Pressable
                  accessibilityRole="button"
                  onPress={() => setAttempt((value) => value + 1)}
                  style={styles.button}
                >
                  <Text style={styles.buttonText}>Try again</Text>
                </Pressable>
              </View>
            )}
            {status === "ready" && product && (
              <>
                <Text style={styles.sample}>Product ID: {product.id}</Text>
                <View
                  nativeID="product-detail-card"
                  style={[styles.card, wide && styles.cardWide]}
                >
                  <View
                    nativeID="product-detail-gallery"
                    style={[styles.gallery, wide && styles.column]}
                  >
                    <Image
                      source={{ uri: product.thumbnail }}
                      style={styles.image}
                      contentFit="contain"
                      accessibilityLabel={product.title}
                    />
                  </View>
                  <View
                    nativeID="product-detail-info"
                    style={[styles.info, wide && styles.column]}
                  >
                    <Text style={styles.title}>{product.title}</Text>
                    <Text style={styles.price}>
                      {`$${product.price.toFixed(2)}`}
                    </Text>
                    <Text style={styles.description}>
                      {product.description}
                    </Text>
                    <View style={styles.options}>
                      <Text style={styles.sample}>Sample options</Text>
                      <Text style={styles.optionTitle}>Choose Color</Text>
                      <View
                        accessibilityRole="radiogroup"
                        style={styles.optionRow}
                      >
                        {colors.map((option) => (
                          <Pressable
                            key={option}
                            accessibilityRole="radio"
                            accessibilityState={{ checked: color === option }}
                            onPress={() => setColor(option)}
                            style={[
                              styles.option,
                              color === option && styles.optionSelected,
                            ]}
                          >
                            <Text style={styles.optionText}>{option}</Text>
                          </Pressable>
                        ))}
                      </View>
                      <Text style={styles.optionTitle}>Select Size</Text>
                      <View
                        accessibilityRole="radiogroup"
                        style={styles.optionRow}
                      >
                        {sizes.map((option) => (
                          <Pressable
                            key={option}
                            accessibilityRole="radio"
                            accessibilityState={{ checked: size === option }}
                            onPress={() => setSize(option)}
                            style={[
                              styles.option,
                              size === option && styles.optionSelected,
                            ]}
                          >
                            <Text style={styles.optionText}>{option}</Text>
                          </Pressable>
                        ))}
                      </View>
                    </View>
                    <Pressable
                      accessibilityRole="button"
                      disabled={saving}
                      accessibilityState={{ disabled: saving }}
                      onPress={() => handleAddToCart(product)}
                      style={styles.button}
                    >
                      <Text style={styles.buttonText}>{saving ? "Saving..." : "Add to cart"}</Text>
                    </Pressable>
                    {!!message && (
                      <Text accessibilityRole="alert" style={styles.message}>
                        {message}
                      </Text>
                    )}
                    {authReady && !signedIn && message !== "" && (
                      <Link href="/signin" style={styles.signInLink}>Sign in</Link>
                    )}
                    {signedIn && cartStatus === "error" && (
                      <Pressable accessibilityRole="button" onPress={retryCart}>
                        <Text style={styles.signInLink}>Try loading cart again</Text>
                      </Pressable>
                    )}
                  </View>
                </View>
                <View nativeID="product-detail-reviews" style={styles.reviews}>
                  <Text style={styles.reviewsTitle}>
                    Customer Reviews (sample)
                  </Text>
                  <View style={styles.review}>
                    <View style={styles.reviewer}>
                      <Image
                        source={require("../../assets/images/shop/avatars/avatar1.jpg")}
                        style={styles.avatar}
                        contentFit="cover"
                        accessibilityLabel="Mike John"
                      />
                      <View style={styles.reviewerText}>
                        <Text style={styles.reviewerName}>Mike John</Text>
                        <Text style={styles.date}>24.04.2020</Text>
                      </View>
                    </View>
                    <Text style={styles.description}>
                      Dummy comment Lorem ipsum dolor sit amet, consectetur
                      adipisicing elit, sed do eiusmod tempor incididunt ut
                      labore et dolore magna aliqua. Ut enim ad minim veniam,
                      quis nostrud exercitation ullamco laboris nisi ut aliquip
                    </Text>
                  </View>
                </View>
              </>
            )}
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: "#f8f9fa" },
  scroll: { flexGrow: 1 },
  status: {
    minHeight: 160,
    alignItems: "center",
    justifyContent: "center",
    gap: 12,
  },
  section: {
    flex: 1,
    paddingHorizontal: 16,
    paddingVertical: 40,
    backgroundColor: "#f8f9fa",
  },
  container: { width: "100%", maxWidth: 1140, alignSelf: "center" },
  sample: { color: "#6c757d", fontSize: 13, marginBottom: 10 },
  card: {
    borderWidth: 1,
    borderColor: "#e4e4e4",
    borderRadius: 4,
    backgroundColor: "#fff",
    overflow: "hidden",
  },
  cardWide: { flexDirection: "row" },
  column: { flex: 1 },
  gallery: { padding: 20, alignItems: "center", justifyContent: "center" },
  image: { width: "100%", height: 380 },
  info: { padding: 24, gap: 16, borderTopWidth: 1, borderColor: "#e4e4e4" },
  title: { fontSize: 28, fontWeight: "600", color: "#212529" },
  price: { fontSize: 24, color: "#212529", fontWeight: "600" },
  description: { fontSize: 16, lineHeight: 24, color: "#212529" },
  options: {
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: "#e4e4e4",
    paddingVertical: 20,
    gap: 10,
  },
  optionTitle: { fontSize: 16, fontWeight: "600", color: "#212529" },
  optionRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 4,
    marginBottom: 10,
  },
  option: {
    paddingVertical: 8,
    paddingHorizontal: 12,
    backgroundColor: "#f8f9fa",
    borderWidth: 1,
    borderColor: "#e4e4e4",
    borderRadius: 4,
  },
  optionSelected: { backgroundColor: "#dae0e5", borderColor: "#b8c0c8" },
  optionText: { color: "#212529", fontSize: 14 },
  button: {
    alignSelf: "flex-start",
    borderRadius: 4,
    backgroundColor: "#3167eb",
    paddingVertical: 10,
    paddingHorizontal: 16,
  },
  buttonText: { color: "#fff", fontSize: 16 },
  message: { color: "#6c757d", fontSize: 14 },
  signInLink: { color: "#3167eb", fontSize: 14 },
  reviews: { marginTop: 24 },
  reviewsTitle: {
    fontSize: 24,
    fontWeight: "600",
    color: "#212529",
    marginBottom: 16,
  },
  review: {
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: "#e4e4e4",
    borderRadius: 4,
    padding: 20,
    gap: 16,
  },
  reviewer: { flexDirection: "row", alignItems: "center", gap: 12 },
  avatar: { width: 48, height: 48, borderRadius: 24 },
  reviewerText: {
    flex: 1,
    flexDirection: "row",
    justifyContent: "space-between",
    flexWrap: "wrap",
    gap: 4,
  },
  reviewerName: { color: "#212529", fontSize: 16, fontWeight: "600" },
  date: { color: "#6c757d", fontSize: 14 },
});
