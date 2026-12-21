// Studio frame, vertical crop focus and Vietnamese caption.
const catalog = [
  ["7064", 33, "Anh nhìn em bên những nhành hoa trắng"],
  ["7311", 23, "Quang Vượng mỉm cười sau vai Thanh Tâm"],
  ["7889", 25, "Hai mái đầu tựa vào nhau"],
  ["8309", 32, "Anh nâng khăn voan bên ô cửa ngập nắng"],
  ["8461", 34, "Sánh đôi bên ô cửa nhìn ra vườn"],
  ["8483", 32, "Hai ánh mắt gặp nhau bên bó hoa trắng"],
  ["8560", 26, "Tay trong tay, đôi mình cùng cười"],
  ["8617", 29, "Em khẽ đặt tay lên vai anh"],
  ["8779", 37, "Ngoảnh lại trong ánh chiều"],
  ["9065", 30, "Vòng tay em dưới vòm lá xanh"],
  ["9255", 43, "Tà váy trải rộng bên ô cửa vườn"],
  ["9318", 30, "Thanh Tâm nghiêng đầu bên bó hoa trắng"],
  ["9329", 36, "Anh cúi xuống bên bó hoa trắng"],
  ["9611", 32, "Hai đứa nhìn nhau, anh cầm hoa đỏ"],
  ["9626", 35, "Em tựa đầu lên vai anh"],
  ["9670", 37, "Em khoác tay anh, hoa đỏ buông dài"],
  ["9744", 33, "Anh cúi xuống nâng tấm voan"],
  ["9778", 37, "Bó hoa đỏ rủ trên tà váy"],
  ["9859", 42, "Sát bên nhau trong vệt nắng"],
  ["9942", 39, "Thanh Tâm dưới khăn voan, hoa đỏ trên tay"],
].map(([id, focus, caption]) => ({
  id, caption, position: `50% ${focus}%`,
  src: `/images/album/prewedding/DOE_${id}.webp`,
  thumb: `/images/album/prewedding/DOE_${id}-sm.webp`,
}));

export function shuffle(items) {
  const deck = [...items];
  for (let i = deck.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [deck[i], deck[j]] = [deck[j], deck[i]];
  }
  return deck;
}

// Exclude solo portraits and the opening curtain photo.
const excludedFromSlideshow = new Set(["9255", "9318", "9942", "8617"]);

export function createVisitPhotos(storyChapters) {
  const gallery = shuffle(catalog);
  const deck = [...gallery];
  function draw(eligible) {
    const index = deck.findIndex(eligible);
    if (index < 0) throw new Error("Missing an eligible wedding photograph");
    return deck.splice(index, 1)[0];
  }

  const chapters = storyChapters.map((chapter) => ({
    ...chapter,
    photo: draw((photo) => chapter.photoIds.includes(photo.id)),
  }));
  const covers = deck.filter((photo) => !excludedFromSlideshow.has(photo.id));
  return { chapters, covers, gallery };
}
