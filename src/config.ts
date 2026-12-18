// Tất cả giá trị đọc từ biến môi trường REACT_APP_* (xem .env.example).
// Chuỗi rỗng nghĩa là chưa cấu hình: UI phải ẩn hoặc disable phần tương ứng.
export const APP_LINKS = {
  travelApp: process.env.REACT_APP_TRAVEL_APP_URL ?? "",
  foodApp: process.env.REACT_APP_FOOD_APP_URL ?? "",
  travelIos: process.env.REACT_APP_TRAVEL_IOS_URL ?? "",
  travelAndroid: process.env.REACT_APP_TRAVEL_ANDROID_URL ?? "",
  contactEmail: process.env.REACT_APP_CONTACT_EMAIL ?? "",
  privacy: process.env.REACT_APP_PRIVACY_URL ?? "",
  facebook: process.env.REACT_APP_FACEBOOK_URL ?? "",
  instagram: process.env.REACT_APP_INSTAGRAM_URL ?? "",
  tiktok: process.env.REACT_APP_TIKTOK_URL ?? "",
};
