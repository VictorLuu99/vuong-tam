import { draftPhotos } from "./draftPhotos";
// Thay nội dung tại đây khi bạn đã có thông tin chính thức.
export const wedding = {
  groom: "Quang Vượng",
  bride: "Thanh Tâm",
  date: "2027-01-17",
  time: "10:00",
  timeLabel: "10h sáng",
  timeTentative: true,
  lunarDate: "Mùng 10 tháng 12 năm 2026 (âm lịch)",
  location: "Hưng Yên & Ninh Bình",
  families: [
    {
      id: "groom",
      label: "Nhà trai",
      gift: {
        bank: "Techcombank",
        holder: "LUU QUANG VUONG",
        account: "19037889082013",
        qr: "/images/gifts/groom-qr.png",
      },
      address: "Thôn Vân Cầu, xã Việt Tiến, Hưng Yên",
      mapLink:
        "https://www.google.com/maps/search/?api=1&query=20.81965466709386%2C106.01580081748813",
    },
    {
      id: "bride",
      label: "Nhà gái",
      gift: {
        bank: "BIDV",
        branch: "CN Sở Giao dịch 1",
        holder: "LE THI THANH TAM",
        account: "8825267854",
        qr: "/images/gifts/bride-qr.png",
      },
      address: "Thôn Thô Ốc, xã Trần Thương, Ninh Bình",
      mapLink:
        "https://www.google.com/maps/search/?api=1&query=20.562685172201476%2C106.10332109503041",
    },
  ],
  quote: "Giữa muôn vàn ngã rẽ, thật may vì chúng mình đã tìm thấy nhau.",
  story: "",
  // Temporary placements; reference the original source filename when revising.
  heroSlides: [
    {
      src: "/images/draft/IMG_5610.webp",
      alt: "Bình yên bên biển",
      position: "50% 48%",
      mobilePosition: "50% 45%",
    },
    {
      src: "/images/draft/IMG_8617.webp",
      alt: "Một chút xanh bình yên",
      position: "50% 44%",
      mobilePosition: "50% 45%",
    },
    {
      src: "/images/draft/IMG_7186.webp",
      alt: "Góc phố thân quen",
      position: "50% 40%",
      mobilePosition: "50% 40%",
    },
    {
      src: "/images/draft/IMG_8900.webp",
      alt: "Một ngày thật đẹp",
      position: "50% 45%",
      mobilePosition: "50% 40%",
    },
  ],
  gallery: draftPhotos.map((photo, index) => ({
    id: photo.source,
    src: photo.src,
    source: photo.source,
    caption: [
      "Một ngày có nhau",
      "Góc phố thân quen",
      "Nắng ở bên người",
      "Bình yên một chút",
      "Dịu dàng như thế",
      "Nụ cười ở lại",
      "Đi cùng nhau nhé",
      "Chút xanh trong ngày",
      "Một khoảnh khắc nhỏ",
      "Lưu lại hôm nay",
      "Chậm lại một nhịp",
      "Những điều giản dị",
      "Một chút yêu thương",
      "Ngày trời thật đẹp",
      "Giữ lấy phút giây",
      "Góc nhỏ của chúng mình",
      "Vui thêm chút nữa",
      "Thương những ngày này",
      "Từ đây có nhau",
      "Và mãi về sau",
    ][index],
    position: `50% ${[35, 40, 42, 48, 35, 28, 45, 40, 30, 28, 35, 28, 35, 40, 30, 30, 28, 35, 32, 30][index]}%`,
  })),
  music: {
    title: "Váy Cưới",
    artist: "ERIK x Kai Đinh",
    src: "/audio/vaycuoi.mp3",
    url: "https://www.youtube.com/watch?v=Y5VoCfbB6As",
  },
  theme: "olive",
};
export const milestones = [];
