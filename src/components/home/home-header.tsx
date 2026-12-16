import { Link, router } from "expo-router";
//Bài 6: Login
import { auth } from "@/services/firebase";
import { onAuthStateChanged, signOut, type User } from "firebase/auth";
// K?t th?c B?i 6: Login

import { useSampleCart } from "@/contexts/sample-cart";
import { useResponsiveWidth } from "@/hooks/use-responsive-width";
import { useEffect, useState } from "react";
import {
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { HeaderIcon } from "./header-icon";

const categories = [
  "Machinery / Mechanical Parts / Tools",
  "Consumer Electronics / Home Appliances",
  "Auto / Transportation",
  "Apparel / Textiles / Timepieces",
  "Home & Garden / Construction / Lights",
  "Beauty & Personal Care / Health",
];

export function HomeHeader({ cartCount }: { cartCount?: number }) {
  //Bài 6: Login
  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  //Bài 6: Login
  const [signingOut, setSigningOut] = useState(false);
  const [authMessage, setAuthMessage] = useState("");
  // K?t th?c B?i 6: Login

  //Bài 6: Login
  async function handleSignOut() {
    if (signingOut) return;
    setSigningOut(true);
    setAuthMessage("");
    try {
      await signOut(auth);
    } catch {
      setAuthMessage("Unable to sign out. Please try again.");
    } finally {
      setSigningOut(false);
    }
  }

  //Bài 6: Login
  useEffect(
    () =>
      onAuthStateChanged(auth, (currentUser) => {
        setUser(currentUser);
        setAuthReady(true);
      }),
    [],
  );

  // K?t th?c B?i 6: Login
  const { items } = useSampleCart();
  const count =
    cartCount ?? items.reduce((sum, item) => sum + item.quantity, 0);
  const [categoriesOpen, setCategoriesOpen] = useState(false);
  const [navigationOpen, setNavigationOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<"language" | "currency" | null>(
    null,
  );
  const [language, setLanguage] = useState("English");
  const [currency, setCurrency] = useState("USD");
  const [search, setSearch] = useState("");
  const width = useResponsiveWidth();
  const isWeb = Platform.OS === "web";
  const compact = !isWeb && width < 576;
  const wide = !isWeb && width >= 992;

  function submitSearch() {
    router.navigate({
      pathname: "/search-result",
      params: { q: search.trim() },
    });
  }

  return (
    <View style={styles.header}>
      <View style={styles.topBorder}>
        <View
          nativeID="home-top"
          style={[styles.top, compact && styles.topCompact]}
        >
          {(isWeb || compact) && (
            <Pressable
              nativeID="home-nav-toggle"
              accessibilityRole="button"
              accessibilityLabel="Toggle navigation"
              accessibilityState={{ expanded: navigationOpen }}
              onPress={() => setNavigationOpen((value) => !value)}
              style={styles.navToggle}
            >
              <HeaderIcon name="menu" size={20} color="#777" />
            </Pressable>
          )}
          {(isWeb || !compact || navigationOpen) && (
            <View
              nativeID={
                navigationOpen ? "home-top-links-open" : "home-top-links"
              }
              style={[styles.topLinks, compact && styles.topLinksCompact]}
            >
              <View style={styles.linkGroup}>
                <View style={styles.topMenu}>
                  <Pressable
                    accessibilityRole="button"
                    accessibilityLabel={`Language: ${language}`}
                    accessibilityState={{ expanded: openMenu === "language" }}
                    onPress={() =>
                      setOpenMenu((value) =>
                        value === "language" ? null : "language",
                      )
                    }
                    style={styles.topMenuButton}
                  >
                    <Text style={styles.topLink}>{language}</Text>
                    <Text style={styles.topCaret}>▾</Text>
                  </Pressable>
                  {openMenu === "language" && (
                    <View style={styles.topDropdown}>
                      {["English", "Arabic", "Russian"].map((option) => (
                        <Pressable
                          key={option}
                          accessibilityRole="button"
                          accessibilityState={{ selected: language === option }}
                          onPress={() => {
                            setLanguage(option);
                            setOpenMenu(null);
                          }}
                          style={styles.topOption}
                        >
                          <Text style={styles.topOptionText}>{option}</Text>
                        </Pressable>
                      ))}
                      <Text style={styles.dropdownNote}>Display only</Text>
                    </View>
                  )}
                </View>
                <View style={styles.topMenu}>
                  <Pressable
                    accessibilityRole="button"
                    accessibilityLabel={`Currency: ${currency}`}
                    accessibilityState={{ expanded: openMenu === "currency" }}
                    onPress={() =>
                      setOpenMenu((value) =>
                        value === "currency" ? null : "currency",
                      )
                    }
                    style={styles.topMenuButton}
                  >
                    <Text style={styles.topLink}>{currency}</Text>
                    <Text style={styles.topCaret}>▾</Text>
                  </Pressable>
                  {openMenu === "currency" && (
                    <View style={styles.topDropdown}>
                      {["USD", "EUR", "AED", "RUBL"].map((option) => (
                        <Pressable
                          key={option}
                          accessibilityRole="button"
                          accessibilityState={{ selected: currency === option }}
                          onPress={() => {
                            setCurrency(option);
                            setOpenMenu(null);
                          }}
                          style={styles.topOption}
                        >
                          <Text style={styles.topOptionText}>{option}</Text>
                        </Pressable>
                      ))}
                      <Text style={styles.dropdownNote}>Display only</Text>
                    </View>
                  )}
                </View>
              </View>
              <View style={styles.linkGroup}>
                <View style={styles.topContact}>
                  <HeaderIcon name="email" size={13} color="#6c757d" />
                  <Text style={styles.topLink}>Email</Text>
                </View>
                <View style={styles.topContact}>
                  <HeaderIcon name="phone" size={13} color="#6c757d" />
                  <Text style={styles.topLink}>Call us</Text>
                </View>
              </View>
            </View>
          )}
        </View>
      </View>
      <View nativeID="home-main" style={[styles.main, wide && styles.mainWide]}>
        <View
          nativeID="home-brand-row"
          style={[styles.brandRow, wide && styles.brandRowWide]}
        >
          <Link href="/" style={styles.brand}>
            bilal<Text style={styles.accent}>DevX</Text>
          </Link>
          <View style={styles.categoryWrap}>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="All categories"
              accessibilityState={{ expanded: categoriesOpen }}
              onPress={() => setCategoriesOpen((value) => !value)}
              style={styles.categoryButton}
            >
              <View
                accessibilityElementsHidden
                importantForAccessibility="no-hide-descendants"
                style={styles.menuIcon}
              >
                <View style={styles.menuLine} />
                <View style={styles.menuLine} />
                <View style={styles.menuLine} />
              </View>
              <Text style={styles.categoryButtonText}>All category</Text>
              <View
                accessibilityElementsHidden
                importantForAccessibility="no-hide-descendants"
                style={styles.caretIcon}
              />
            </Pressable>
            {categoriesOpen && (
              <View style={styles.categories}>
                {categories.map((category) => (
                  <Text key={category} style={styles.category}>
                    {category}
                  </Text>
                ))}
              </View>
            )}
          </View>
        </View>
        <View
          nativeID="home-content-row"
          style={[styles.contentRow, wide && styles.contentRowWide]}
        >
          <Link href="/store" prefetch style={styles.store}>
            Store
          </Link>
          <View style={styles.search}>
            <TextInput
              accessibilityLabel="Search products"
              placeholder="Search"
              placeholderTextColor="#6c757d"
              value={search}
              onChangeText={setSearch}
              onSubmitEditing={submitSearch}
              returnKeyType="search"
              style={styles.input}
            />
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Search"
              onPress={submitSearch}
              style={styles.searchIcon}
            >
              <HeaderIcon name="search" size={15} color="#fff" />
            </Pressable>
          </View>
          <View style={styles.account}>
            {/* Bài 6: Login */}
            {!authReady ? (
              <Text style={styles.greeting}>Loading account...</Text>
            ) : user ? (
              <View style={styles.accountInfo}>
                <Text style={styles.greeting}>Welcome!</Text>
                <Text numberOfLines={1} style={styles.accountLinks}>
                  {user.displayName || user.email || "Account"}
                </Text>
                {/* Bài 6: Login */}
                <Pressable accessibilityRole="button" accessibilityState={{ disabled: signingOut }} disabled={signingOut} onPress={handleSignOut}>
                  <Text style={styles.accountLinks}>{signingOut ? "Signing out..." : "Log out"}</Text>
                </Pressable>
                {!!authMessage && <Text accessibilityRole="alert" style={styles.authError}>{authMessage}</Text>}
              </View>
            ) : (
              <View>
                <Text style={styles.greeting}>Welcome guest!</Text>
                <Text style={styles.accountLinks}>
                  <Link href="/signin" prefetch>
                    Sign in
                  </Link>
                  <Text style={styles.separator}> | </Text>
                  <Link href="/register" prefetch>
                    Register
                  </Link>
                </Text>
              </View>
            )}
            {/* K?t th?c B?i 6: Login */}
            <Link href="/cart" prefetch asChild>
              <Pressable
                accessibilityRole="link"
                accessibilityLabel={`Cart, ${count} items`}
                style={styles.cartWrap}
              >
                <View style={styles.cart}>
                  <HeaderIcon name="cart" size={16} color="#3167eb" />
                </View>
                <Text style={styles.count}>{count}</Text>
              </Pressable>
            </Link>
          </View>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    borderBottomWidth: 1,
    borderColor: "#dee2e6",
    backgroundColor: "#fff",
    zIndex: 10,
    overflow: "visible",
  },
  topBorder: {
    borderBottomWidth: 1,
    borderColor: "#dee2e6",
    zIndex: 3,
    overflow: "visible",
  },
  top: {
    width: "100%",
    maxWidth: 1140,
    alignSelf: "center",
    paddingHorizontal: 15,
    minHeight: 40,
    justifyContent: "center",
  },
  topCompact: { paddingVertical: 8, alignItems: "flex-start" },
  navToggle: {
    borderWidth: 1,
    borderColor: "#d5d5d5",
    borderRadius: 4,
    paddingVertical: 5,
    paddingHorizontal: 10,
  },
  topLinks: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  topLinksCompact: {
    alignSelf: "stretch",
    alignItems: "flex-start",
    flexDirection: "column",
    paddingTop: 8,
  },
  linkGroup: { flexDirection: "row", gap: 22 },
  topMenu: { position: "relative", zIndex: 4 },
  topMenuButton: { flexDirection: "row", alignItems: "center", gap: 5 },
  topCaret: { color: "#6c757d", fontSize: 12 },
  topDropdown: {
    position: "absolute",
    top: 36,
    left: 0,
    minWidth: 135,
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: "#dee2e6",
    borderRadius: 4,
    paddingVertical: 4,
    zIndex: 5,
    elevation: 5,
  },
  topOption: { paddingVertical: 8, paddingHorizontal: 12 },
  topOptionText: { color: "#212529", fontSize: 14 },
  dropdownNote: {
    color: "#6c757d",
    fontSize: 11,
    paddingHorizontal: 12,
    paddingVertical: 5,
  },
  topContact: { flexDirection: "row", alignItems: "center", gap: 5 },
  topLink: { color: "#6c757d", fontSize: 14, paddingVertical: 8 },
  main: {
    width: "100%",
    maxWidth: 1140,
    alignSelf: "center",
    paddingHorizontal: 15,
    paddingVertical: 20,
    gap: 15,
    zIndex: 1,
  },
  mainWide: { flexDirection: "row", alignItems: "center", gap: 20 },
  brandRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 15,
    zIndex: 2,
    overflow: "visible",
  },
  brandRowWide: { justifyContent: "flex-start", gap: 30 },
  brand: { fontSize: 30, color: "#212529" },
  accent: { color: "blue", fontWeight: "bold" },
  categoryWrap: { alignItems: "flex-end", zIndex: 2, overflow: "visible" },
  categoryButton: {
    backgroundColor: "#3167eb",
    borderRadius: 5,
    paddingHorizontal: 12,
    height: 38,
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  categoryButtonText: { color: "#fff", fontSize: 14 },
  menuIcon: { width: 14, height: 12, justifyContent: "space-between" },
  menuLine: { height: 2, width: 14, backgroundColor: "#fff", borderRadius: 1 },
  caretIcon: {
    width: 0,
    height: 0,
    borderLeftWidth: 4,
    borderRightWidth: 4,
    borderTopWidth: 5,
    borderLeftColor: "transparent",
    borderRightColor: "transparent",
    borderTopColor: "#fff",
  },
  categories: {
    position: "absolute",
    right: 0,
    top: 42,
    width: 300,
    maxWidth: 300,
    borderWidth: 1,
    borderColor: "#dee2e6",
    borderRadius: 5,
    backgroundColor: "#fff",
    zIndex: 2,
    elevation: 4,
  },
  category: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    color: "#212529",
    fontSize: 14,
  },
  contentRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    alignItems: "center",
    gap: 15,
  },
  contentRowWide: { flex: 1, flexWrap: "nowrap" },
  store: {
    color: "#3167eb",
    borderColor: "#3167eb",
    borderWidth: 1,
    borderRadius: 5,
    paddingHorizontal: 12,
    paddingVertical: 8,
    overflow: "hidden",
    fontSize: 14,
  },
  search: { flexDirection: "row", height: 38, flex: 1, minWidth: 150 },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: "#ced4da",
    borderTopLeftRadius: 5,
    borderBottomLeftRadius: 5,
    paddingHorizontal: 12,
    color: "#212529",
    fontSize: 14,
  },
  searchIcon: {
    width: 42,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#3167eb",
    borderTopRightRadius: 5,
    borderBottomRightRadius: 5,
  },
  account: {
    flexDirection: "row",
    alignItems: "center",
    marginLeft: "auto",
    gap: 16,
  },
  //Bài 6: Login
  accountInfo: { maxWidth: 160 },
  //Bài 6: Login
  authError: { color: "#b52b2b", fontSize: 12 },
  // K?t th?c B?i 6: Login
  greeting: { color: "#6c757d", fontSize: 13 },
  accountLinks: { color: "#3167eb", fontSize: 14 },
  separator: { color: "#6c757d" },
  cartWrap: { position: "relative" },
  cart: {
    width: 40,
    height: 40,
    borderWidth: 1,
    borderColor: "#dee2e6",
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
  },
  count: {
    position: "absolute",
    right: -5,
    top: -5,
    backgroundColor: "#fa3434",
    color: "#fff",
    fontSize: 11,
    overflow: "hidden",
    borderRadius: 10,
    paddingHorizontal: 5,
    paddingVertical: 1,
  },
});
