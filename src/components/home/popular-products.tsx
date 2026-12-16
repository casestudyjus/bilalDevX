import { useResponsiveWidth } from "@/hooks/use-responsive-width";
import { Image } from "expo-image";
import { Link } from "expo-router";
import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";

// Các thông tin của một sản phẩm mà giao diện cần dùng.
type Product = { id: number; title: string; price: number; thumbnail: string };
// limit=8 lấy tối đa 8 sản phẩm; select chỉ lấy các trường cần thiết.
const PRODUCTS_URL =
  "https://dummyjson.com/products?limit=8&select=id,title,price,thumbnail";

function ProductCard({
  product,
  width,
}: {
  product: Product;
  width: `${number}%`;
}) {
  return (
    // <View
    //   nativeID={`home-product-${product.id}`}
    //   style={[styles.cell, { width }]}
    // >
    //   <View style={styles.card}>
    //     <Image
    //       source={{ uri: product.thumbnail }}
    //       accessibilityLabel={product.title}
    //       contentFit="contain"
    //       style={styles.image}
    //     />
    //     <View style={styles.info}>
    //       <Text style={styles.name}>{product.title}</Text>
    //       <Text style={styles.price}>${product.price.toFixed(2)}</Text>
    //     </View>
    //   </View>
    // </View>
    <View
      nativeID={`home-product-${product.id}`}
      style={[styles.cell, { width }]}
    >
      <Link
        href={{
          pathname: "/product-detail",
          params: {
            id: String(product.id),
            title: product.title,
            price: String(product.price),
            thumbnail: product.thumbnail,
          },
        }}
        asChild
      >
        <Pressable
          accessibilityRole="link"
          accessibilityLabel={`View details for ${product.title}`}
          style={styles.card}
        >
          <Image
            source={{ uri: product.thumbnail }}
            accessibilityLabel={product.title}
            contentFit="contain"
            style={styles.image}
          />
          <View style={styles.info}>
            <Text style={styles.name}>{product.title}</Text>
            <Text style={styles.price}>${product.price.toFixed(2)}</Text>
          </View>
        </Pressable>
      </Link>
    </View>
  );
}

export function PopularProducts() {
  const width = useResponsiveWidth();
  // products lưu danh sách; setProducts cập nhật danh sách và giao diện.
  const [products, setProducts] = useState<Product[]>([]);
  // status cho biết đang tải, đã tải xong hay gặp lỗi.
  const [status, setStatus] = useState<"loading" | "ready" | "error">(
    "loading",
  );
  // Mỗi lần nhấn Try again, attempt tăng và useEffect tải lại sản phẩm.
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    // controller cho phép hủy yêu cầu nếu component không còn cần kết quả.
    const controller = new AbortController();

    async function loadProducts() {
      setStatus("loading");
      try {
        // Gửi yêu cầu và đợi phản hồi từ API.
        const response = await fetch(PRODUCTS_URL, {
          signal: controller.signal,
        });

        // fetch không tự báo lỗi khi server trả về mã HTTP như 404 hoặc 500.
        if (!response.ok) throw new Error(`HTTP ${response.status}`);

        // Chuyển JSON thành đối tượng và kiểm tra có danh sách products.
        const data: { products: Product[] } = await response.json();
        if (!Array.isArray(data.products))
          throw new Error("Invalid product list");

        // API thành công và yêu cầu chưa bị hủy: lưu sản phẩm, báo đã tải xong.
        if (!controller.signal.aborted) {
          setProducts(data.products);
          setStatus("ready");
        }
      } catch {
        // API gặp lỗi và yêu cầu chưa bị hủy: báo lỗi để hiện nút Try again.
        // Nếu yêu cầu đã bị hủy, không cập nhật trạng thái hay báo lỗi.
        if (!controller.signal.aborted) setStatus("error");
      }
    }
    loadProducts();
    // React gọi hàm này khi component bị gỡ hoặc trước lần chạy effect tiếp theo.
    return () => controller.abort();
  }, [attempt]);

  return (
    <View style={styles.section}>
      <View style={styles.heading}>
        <Text style={styles.title}>Popular products</Text>
        <Link href="/store" prefetch style={styles.seeAll}>
          See all
        </Link>
      </View>
      {/* Hiển thị giao diện tương ứng với trạng thái tải dữ liệu. */}
      {status === "loading" && (
        <View accessibilityRole="progressbar" style={styles.status}>
          <ActivityIndicator color="#3167eb" />
          <Text style={styles.statusText}>Loading products...</Text>
        </View>
      )}
      {status === "error" && (
        <View style={styles.status}>
          <Text style={styles.statusText}>Could not load products.</Text>
          <Pressable
            accessibilityRole="button"
            onPress={() => setAttempt((value) => value + 1)}
            style={styles.retry}
          >
            <Text style={styles.retryText}>Try again</Text>
          </Pressable>
        </View>
      )}
      {status === "ready" &&
        (products.length ? (
          <View style={styles.grid}>
            {products.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                width={width >= 768 ? "25%" : "50%"}
              />
            ))}
          </View>
        ) : (
          <Text style={styles.statusText}>No products available.</Text>
        ))}
    </View>
  );
}
const styles = StyleSheet.create({
  section: { paddingVertical: 24 },
  heading: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,
  },
  title: { fontSize: 22, fontWeight: "600", color: "#212529", flexShrink: 1 },
  seeAll: {
    color: "#3167eb",
    borderColor: "#3167eb",
    borderWidth: 1,
    borderRadius: 5,
    paddingHorizontal: 12,
    paddingVertical: 8,
    overflow: "hidden",
  },
  grid: { flexDirection: "row", flexWrap: "wrap", marginHorizontal: -6 },
  cell: { paddingHorizontal: 6, paddingBottom: 20 },
  card: {
    borderWidth: 1,
    borderColor: "#e4e4e4",
    borderRadius: 5,
    overflow: "hidden",
    backgroundColor: "#fff",
    flex: 1,
  },
  image: { width: "100%", height: 220, backgroundColor: "#fff" },
  info: { paddingVertical: 18, paddingHorizontal: 20, gap: 5 },
  name: { color: "#212529", fontSize: 14 },
  price: { color: "#212529", fontWeight: "700", fontSize: 15 },
  status: {
    minHeight: 100,
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
  },
  statusText: { color: "#6c757d", fontSize: 14 },
  retry: {
    borderRadius: 4,
    backgroundColor: "#3167eb",
    paddingVertical: 8,
    paddingHorizontal: 14,
  },
  retryText: { color: "#fff", fontSize: 14 },
});
