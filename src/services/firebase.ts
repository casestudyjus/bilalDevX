import AsyncStorage from "@react-native-async-storage/async-storage";
import { FirebaseError, getApp, getApps, initializeApp } from "firebase/app";
import * as FirebaseAuth from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { Platform } from "react-native";
//Không commit lên github nhờ gitignore
const firebaseConfig = {
  apiKey: "AIzaSyAL7CDMwUlTA84G7Iel9wUegQYD71IWHV0",
  authDomain: "shop-36dd8.firebaseapp.com",
  projectId: "shop-36dd8",
  storageBucket: "shop-36dd8.firebasestorage.app",
  messagingSenderId: "76572051632",
  appId: "1:76572051632:web:11d3cb69f9783298275375",
};

// Dùng lại Firebase app nếu app đã được khởi tạo.
const app = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);

function createAuth() {
  // Trên web, Firebase sử dụng cơ chế lưu phiên của trình duyệt.
  if (Platform.OS === "web") return FirebaseAuth.getAuth(app);

  // Bản Firebase hiện tại chưa khai báo hàm này trong kiểu TypeScript chung.
  const nativeAuth = FirebaseAuth as typeof FirebaseAuth & {
    getReactNativePersistence: (
      storage: typeof AsyncStorage,
    ) => FirebaseAuth.Persistence;
  };

  try {
    // Trên Android/iOS, Firebase lưu phiên bằng AsyncStorage.
    return FirebaseAuth.initializeAuth(app, {
      persistence: nativeAuth.getReactNativePersistence(AsyncStorage),
    });
  } catch (error) {
    // Khi Fast Refresh tải lại, dùng Auth đã được khởi tạo.
    if (
      error instanceof FirebaseError &&
      error.code === "auth/already-initialized"
    ) {
      return FirebaseAuth.getAuth(app);
    }
    throw error;
  }
}

export const auth = createAuth();
export const db = getFirestore(app);

/*
  GHI CHÚ: FirebaseError, getApp, getApps và initializeApp

  - FirebaseError: loại lỗi của Firebase. Trong catch, instanceof kiểm tra
    lỗi có phải FirebaseError không; error.code cho biết mã lỗi cụ thể.

  - initializeApp(firebaseConfig): tạo Firebase app từ cấu hình project.
    Khi không đặt tên riêng, app có tên mặc định là "[DEFAULT]". Firebase SDK
    ghi nhớ app đã tạo trong bộ nhớ của chương trình đang chạy.

  - getApps(): lấy danh sách tất cả Firebase app đã tạo trong bộ nhớ đó.
    Ví dụ: [] là chưa có app, [app] là đã có một app. Hàm không tải danh sách
    project từ Firebase Console. Mỗi trình duyệt có bộ nhớ và danh sách riêng;
    khi F5, trang chạy lại và danh sách trong bộ nhớ được tạo lại.

  - getApp(): lấy một app mặc định tên "[DEFAULT]" từ danh sách. Nếu app
    mặc định chưa được tạo, hàm báo lỗi.

  Dòng code phía trên dùng getApps().length để kiểm tra danh sách. Nếu đã có
  app thì getApp() lấy app mặc định; nếu chưa có thì initializeApp() tạo mới.
  Cách này phù hợp khi dự án chỉ dùng app mặc định. Nếu thêm app có tên riêng,
  cần kiểm tra chính app mặc định vì danh sách có thể chỉ chứa app tên riêng.
*/
