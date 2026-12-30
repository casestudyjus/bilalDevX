# Báo cáo đồ án TrinhHM_shop

Cập nhật: 30/12/2026. Tài liệu mô tả trạng thái mã nguồn hiện có; các tính năng trong mẫu HTML không mặc nhiên là tính năng đã hoạt động trong ứng dụng.

## Tổng quan

TrinhHM_shop là ứng dụng Expo/React Native hướng tới Android, iOS và web. Màn hình Home chuyển giao diện trang chủ từ `template/index.html` sang các component React Native.

## Công nghệ và cấu hình

- Expo `~58.1.2`, React `19.3.0`, React Native `0.88.2`, Expo Router `~58.0.35`, TypeScript `~6.0.3`.
- Các thư viện đáng chú ý: Expo Image, Symbols, Device, Web Browser, Splash Screen; React Native Reanimated, Worklets, Gesture Handler, Safe Area Context và Screens; NativeWind và Tailwind CSS có trong dependencies.
- `package.json` dùng điểm vào `expo-router/entry`; `package-lock.json` cho thấy dự án dùng npm. TypeScript bật `strict`, định nghĩa bí danh `@/` cho `src/` và `@/assets/` cho `assets/`.
- `eslint.config.js` được Expo tạo khi chạy lint; lệnh lint cần ESLint được cài đầy đủ trong môi trường.
- `app.json`: tên và slug `TrinhHM_shop`, phiên bản `1.0.0`, hướng dọc, scheme `trinhhmshop`, giao diện theo hệ thống; cấu hình icon, splash screen, Expo Router, web output `server`, typed routes và React Compiler.
- Không thấy thư mục native `ios/` hay `android/` trong danh sách tệp nguồn; cấu hình native nằm trong `app.json`.

## Cấu trúc ứng dụng

| Đường dẫn                                                     | Nội dung                                                                                          |
| ------------------------------------------------------------- | ------------------------------------------------------------------------------------------------- |
| `src/app/_layout.tsx`                                         | Root stack của Expo Router, ẩn header mặc định.                                                   |
| `src/app/+html.tsx`                                           | Tài liệu web server, đưa CSS responsive vào HTML ban đầu.                                         |
| `src/app/index.tsx`                                           | Màn hình Home kết hợp header, banner, sản phẩm và footer.                                         |
| `src/app/signin.tsx`                                          | Đăng nhập email và mật khẩu qua Firebase Authentication.                                          |
| `src/app/register.tsx`                                        | Đăng ký email và mật khẩu qua Firebase Authentication; có kiểm tra dữ liệu và thông báo kết quả.  |
| `src/app/cart.tsx`                                            | Giỏ hàng mẫu, có thay đổi số lượng, xóa và tính tổng tạm thời; chưa kết nối thanh toán.           |
| `src/app/place-order.tsx`                                     | Trang đặt hàng mẫu với thông tin liên hệ, giao hàng và lựa chọn thanh toán.                       |
| `src/services/firebase.ts`                                    | Khởi tạo Firebase Auth; native lưu phiên qua AsyncStorage, web dùng cơ chế mặc định.              |
| `src/contexts/sample-cart.tsx`                                | Trạng thái giỏ hàng mẫu dùng chung trong phiên giữa các màn hình.                                 |
| `src/app/store.tsx`                                           | Trang cửa hàng mẫu với danh sách sản phẩm và lọc khoảng giá cục bộ.                               |
| `src/app/search-result.tsx`, `src/screens/catalog-screen.tsx` | Kết quả tìm kiếm theo tên và giao diện danh sách dùng chung với Store.                            |
| `src/app/product-detail.tsx`                                  | Hiển thị ID, tên, giá và ảnh sản phẩm được truyền từ thẻ sản phẩm trang chủ.                      |
| `src/app/product-detail-api.tsx`                              | Lấy chi tiết sản phẩm DummyJSON theo ID, có trạng thái tải, lỗi và thử lại.                       |
| `src/app/dashboard.tsx`                                       | Dashboard mẫu với thông tin giao hàng, thanh toán và sản phẩm trong đơn hàng.                     |
| `src/app/order_complete.tsx`                                  | Trang xác nhận và hóa đơn mẫu, chưa liên kết với giao dịch thật.                                  |
| `src/components/home/`                                        | Các component trang chủ, sử dụng StyleSheet React Native và ảnh mẫu trong `assets/images/shop/`.  |
| `src/hooks/use-responsive-width*`                             | Hook lấy chiều rộng màn hình, có giá trị ban đầu ổn định khi render web.                          |
| `assets/`                                                     | Icon ứng dụng, splash, ảnh demo Expo/React, icon tab và ảnh cửa hàng trong `assets/images/shop/`. |
| `scripts/reset-project.js`                                    | Script khởi tạo lại mã mẫu; có thể di chuyển hoặc xóa mã và ảnh demo theo lựa chọn người chạy.    |
| `AGENTS.md`                                                   | Quy tắc làm việc, tài liệu Expo và lệnh kiểm tra.                                                 |

## Mẫu website `template/`

Mẫu HTML/CSS/JavaScript sử dụng Bootstrap, jQuery, Roboto và Font Awesome. `template/README.md` mô tả mẫu là mã nguồn mở theo giấy phép MIT. Các trang:

| Trang                          | Nội dung mẫu                                             |
| ------------------------------ | -------------------------------------------------------- |
| `index.html`                   | Trang chủ, banner và sản phẩm phổ biến.                  |
| `store.html`                   | Danh sách sản phẩm cửa hàng.                             |
| `search-result.html`           | Danh sách kết quả tìm kiếm.                              |
| `product-detail.html`          | Thông tin, ảnh và đánh giá sản phẩm.                     |
| `cart.html`                    | Giỏ hàng và liên kết thanh toán.                         |
| `place-order.html`             | Xem lại giỏ, thông tin liên hệ, giao hàng và thanh toán. |
| `order_complete.html`          | Thông báo thanh toán thành công.                         |
| `signin.html`, `register.html` | Biểu mẫu đăng nhập và đăng ký.                           |
| `dashboard.html`               | Trang tài khoản mẫu.                                     |

`template/css/` chứa Bootstrap, giao diện tùy chỉnh và responsive; `template/js/` chứa jQuery, Bootstrap và `script.js` cho dropdown, radio/checkbox và tooltip. `template/images/` chứa ảnh sản phẩm, banner, avatar, logo và thanh toán; `template/fonts/` chứa Roboto và Font Awesome. Nội dung sản phẩm và các biểu mẫu chủ yếu là dữ liệu/giao diện mẫu, chưa chứng minh có xử lý nghiệp vụ hoặc backend. Một số đường dẫn ảnh trong `dashboard.html` dùng `../images/` và cần kiểm tra khi sử dụng.

## Trạng thái chức năng

Ứng dụng hiển thị trang chủ, cửa hàng, kết quả tìm kiếm, chi tiết sản phẩm, đăng nhập, đăng ký, giỏ hàng, đặt hàng và dashboard. Thẻ sản phẩm trang chủ tải tối đa tám sản phẩm từ DummyJSON và truyền ID sang trang chi tiết API, nơi tải tên, giá, ảnh và mô tả bằng GET; các tùy chọn và đánh giá trên trang này là mẫu. Store và tìm kiếm vẫn dùng danh sách mẫu riêng; liên kết chi tiết từ Store chưa truyền dữ liệu và hiển thị sản phẩm mẫu. Giỏ hàng mẫu được chia sẻ trong phiên giữa các màn hình, chưa lưu sau khi tải lại; trang đặt hàng phản ánh số lượng và tổng tạm tính, chưa tính thuế hoặc gửi đơn/thanh toán. Dashboard chỉ chứa dữ liệu ví dụ; theo dõi đơn hàng, nút đăng xuất trong dashboard và các mục tài khoản chưa hoạt động. Cửa hàng có lọc giá trên dữ liệu mẫu; danh mục, kích thước và thêm vào giỏ chưa kết nối dữ liệu.

Đăng ký và đăng nhập dùng Firebase Authentication với email và mật khẩu; cần bật phương thức Email/Password trong Firebase Console. Header theo dõi trạng thái đăng nhập, hiển thị tài khoản và cho phép đăng xuất. Các trường họ tên, giới tính, thành phố và quốc gia trên biểu mẫu đăng ký chưa được lưu; chức năng quên mật khẩu chưa được kết nối. Firebase dùng cơ chế lưu phiên mặc định trên web và AsyncStorage trên Android/iOS; cần kiểm tra việc khôi phục trên thiết bị thực tế.

## Chạy và kiểm tra

Sau khi cài dependencies bằng `npm install`, chạy `npm start` hoặc `npx expo start`; có thể dùng `npm run android`, `npm run ios`, `npm run web`. Kiểm tra bằng `npx expo lint` và `npx tsc --noEmit`. Khi thêm thư viện Expo/native, tuân theo hướng dẫn trong `AGENTS.md` và dùng `npx expo install`.

## Lịch sử thay đổi

- **30/12/2026:** Chuyển liên kết sản phẩm phổ biến sang trang chi tiết API và truyền ID để trang chi tiết tải sản phẩm tương ứng.
- **28/12/2026:** Sửa màn hình demo Firestore: bọc chữ nút trong `Text`, hiển thị trạng thái lưu và lỗi, tránh nhấn lặp trong khi đang lưu.
- **23/12/2026:** Viết lại ghi chú về `FirebaseError`, `getApp`, `getApps` và `initializeApp` để giải thích cách dùng trong mã hiện tại.
- **23/12/2026:** Cấu hình Firebase Auth dùng AsyncStorage trên Android/iOS; tách cấu hình native và web để giữ phiên khi tải lại ứng dụng.
- **22/12/2026:** Khởi tạo Cloud Firestore trên ứng dụng Firebase hiện có và xuất `db`. Chưa có màn hình nào đọc hoặc ghi dữ liệu qua Firestore.

- **17/12/2026:** Thêm màn hình chi tiết lấy dữ liệu DummyJSON bằng GET theo ID, có trạng thái tải, lỗi và thử lại; thẻ sản phẩm trang chủ điều hướng đến màn hình mới.

- **16/12/2026:** Sửa mã hóa tiếng Việt và cập nhật trạng thái xác thực Firebase trong báo cáo.
- **16/12/2026:** Kết nối đăng ký email và mật khẩu với Firebase Authentication, xử lý trạng thái gửi và lỗi; giữ các trường hồ sơ chưa được lưu.

- **15/12/2026:** Giữ bố cục trang chi tiết sản phẩm mẫu; thay ID, tên, giá và ảnh bằng thông tin từ ProductCard khi có dữ liệu, đánh dấu lựa chọn và đánh giá là mẫu.
- **15/12/2026:** Kết nối thẻ sản phẩm DummyJSON trang chủ tới trang chi tiết, truyền và hiển thị bốn trường ID, tên, giá, ảnh.
- **14/12/2026:** Rà soát và gộp các chú thích trùng về attempt và việc tải lại sản phẩm.
- **14/12/2026:** Làm rõ chú thích về kiểm tra yêu cầu bị hủy trong trường hợp tải thành công và gặp lỗi.
- **14/12/2026:** Làm rõ chú thích về attempt, nút Try again và việc useEffect gọi lại API.
- **14/12/2026:** Bổ sung chú thích giải thích từng bước tải và hiển thị sản phẩm DummyJSON trong code trang chủ.
- **14/12/2026:** Làm rõ ví dụ tải sản phẩm bằng fetch, kiểm tra HTTP và danh sách trả về, bổ sung chú thích hủy yêu cầu.
- **14/12/2026:** Rút gọn phần đọc dữ liệu DummyJSON trong trang chủ; giữ xử lý lỗi, thử lại và hủy yêu cầu khi rời màn hình.
- **14/12/2026:** Thay dữ liệu cố định của thẻ sản phẩm trang chủ bằng dữ liệu DummyJSON (tối đa tám sản phẩm), bổ sung trạng thái tải, lỗi và thử lại; thẻ chưa liên kết đến chi tiết tương ứng.
- **11/12/2026:** Sao chép ảnh mẫu sang `assets/images/shop/` và cập nhật các đường dẫn trong ứng dụng để không phụ thuộc vào thư mục `template/`.
- **11/12/2026:** Bổ sung menu xổ xuống chọn nhãn ngôn ngữ và tiền tệ trong header; hiện chỉ là giao diện, chưa dịch nội dung hoặc quy đổi giá.
- **11/12/2026:** Sửa lớp hiển thị của header và nhóm danh mục để menu All category không bị nội dung trang che khuất.
- **11/12/2026:** Thêm trang kết quả tìm kiếm theo mẫu, dùng chung danh sách và bộ lọc với Store; kết nối ô tìm kiếm header và lọc tên sản phẩm mẫu.
- **11/12/2026:** Thêm trang đặt hàng theo mẫu, chia sẻ giỏ hàng tạm giữa các màn hình và kết nối Checkout; thông tin giao hàng và phương thức thanh toán chỉ là mẫu, không gửi đơn hay thanh toán.
- **11/12/2026:** Thêm màn hình xác nhận và hóa đơn mẫu theo `order_complete.html`, liên kết từ dashboard mẫu và trở lại Store; làm rõ không có thanh toán thực tế, sửa tổng mẫu thành $284.40.
- **10/12/2026:** Thêm dashboard theo mẫu, sửa nguồn ảnh đơn hàng và thêm liên kết xem dashboard mẫu từ trang đăng nhập; dữ liệu và các thao tác tài khoản/đơn hàng chưa kết nối backend.
- **10/12/2026:** Thêm trang chi tiết sản phẩm theo mẫu, lựa chọn màu/kích thước và đánh giá; nối sản phẩm từ Home và Store đến trang chi tiết mẫu.
- **10/12/2026:** Thêm màn hình Store theo mẫu với tám sản phẩm và lọc giá cục bộ; kết nối Store, See all và Continue Shopping. Chức năng thêm giỏ hàng chưa được tích hợp.
- **10/12/2026:** Thêm màn hình giỏ hàng theo mẫu, cho phép điều chỉnh số lượng, xóa sản phẩm và tính tổng dữ liệu mẫu; kết nối biểu tượng giỏ hàng và thông báo thanh toán chưa khả dụng.
- **10/12/2026:** Thêm màn hình đăng ký theo `template/register.html`, lựa chọn giới tính/quốc gia, kiểm tra dữ liệu và kết nối liên kết đăng ký/đăng nhập; chưa kết nối backend.
- **10/12/2026:** Render trực tiếp SVG icon header và thanh toán trong HTML web để icon có ngay từ phản hồi server khi F5; giữ phiên bản native riêng.
- **10/12/2026:** Thay icon font còn lại ở header và footer bằng SVG nội tuyến và ảnh có sẵn; tải trước màn hình Sign In qua Expo Router để giảm thời gian chờ điều hướng.
- **10/12/2026:** Thêm màn hình Sign in theo mẫu `template/signin.html`, kết nối liên kết trên header và kiểm tra dữ liệu rỗng; chưa có backend xác thực.
- **10/12/2026:** Thay biểu tượng menu và mũi tên trong nút All category bằng hình vẽ React Native, giúp hiển thị ngay khi F5 mà không chờ font biểu tượng.
- **10/12/2026:** Đưa CSS responsive vào HTML server trả về để header không bị đẩy xuống trong lúc trình duyệt tải JavaScript khi F5.
- **10/12/2026:** Chuyển responsive trang Home trên web sang CSS media query để tránh hiển thị tạm bố cục điện thoại khi tải lại trang; native vẫn sử dụng chiều rộng thiết bị.
- **10/12/2026:** Thay layout tab mẫu bằng root stack không có header; xóa màn hình Explore và các component, theme, hook khởi tạo không còn dùng; điều chỉnh banner, thẻ sản phẩm và footer theo trang mẫu.
- **10/12/2026:** Đồng bộ kích thước màn hình và chế độ màu trong lần render đầu trên web để tránh chênh lệch khi hydration; sau đó cập nhật theo thiết bị thực tế.
- **10/12/2026:** Chỉnh header Home theo phần đầu của `template/index.html`: thanh điều hướng, thương hiệu, danh mục, Store, tìm kiếm, tài khoản và giỏ hàng; bố cục thay đổi theo kích thước màn hình. Các liên kết nghiệp vụ vẫn chưa được kết nối.
- **10/12/2026:** Chuyển trang chủ HTML thành các component React Native trong `src/components/home/`, hiển thị banner và tám sản phẩm mẫu, bố cục lưới thích ứng; kết nối các component vào Home.
- **10/12/2026:** Tạo báo cáo hiện trạng, thống kê cấu trúc ứng dụng và mẫu thương mại điện tử; bổ sung quy tắc cập nhật báo cáo sau mỗi thay đổi vào `AGENTS.md`.
