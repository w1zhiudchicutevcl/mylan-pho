export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: string;
  tag?: string;
}

export interface MenuGroup {
  id: string;
  label: string;
  items: MenuItem[];
}

export const menuGroups: MenuGroup[] = [
  {
    id: "pho",
    label: "Phở",
    items: [
      {
        id: "pho-01",
        name: "Phở Đặc Biệt",
        description: "Bánh phở, nước dùng hầm 12 giờ, bò tái, chín, gân, bò viên",
        price: "14.50",
        tag: "Best seller",
      },
      {
        id: "pho-02",
        name: "Phở Tái",
        description: "Bánh phở, nước dùng bò, thịt bò tái mỏng, hành ngò",
        price: "12.75",
      },
      {
        id: "pho-03",
        name: "Phở Gà",
        description: "Bánh phở, nước dùng gà thanh, ức gà xé, hành lá",
        price: "12.25",
      },
      {
        id: "pho-04",
        name: "Phở Chay",
        description: "Nước dùng rau củ nấm, đậu hũ chiên, rau thơm, giá",
        price: "12.25",
        tag: "Vegetarian",
      },
    ],
  },
  {
    id: "khai-vi",
    label: "Khai Vị",
    items: [
      {
        id: "kv-01",
        name: "Gỏi Cuốn Tôm Thịt",
        description: "Bánh tráng cuốn tôm, thịt heo, bún, rau sống, chấm tương",
        price: "8.50",
      },
      {
        id: "kv-02",
        name: "Chả Giò",
        description: "Chả giò chiên giòn nhân thịt, mộc nhĩ, cà rốt",
        price: "8.00",
      },
      {
        id: "kv-03",
        name: "Gỏi Đu Đủ Bò Khô",
        description: "Đu đủ bào, bò khô, rau răm, đậu phộng, nước mắm chua ngọt",
        price: "9.25",
      },
    ],
  },
  {
    id: "do-uong",
    label: "Nước Uống",
    items: [
      {
        id: "du-01",
        name: "Cà Phê Sữa Đá",
        description: "Cà phê phin truyền thống, sữa đặc, đá",
        price: "4.75",
      },
      {
        id: "du-02",
        name: "Trà Đào Cam Sả",
        description: "Trà lài, đào, cam tươi, sả",
        price: "5.25",
      },
      {
        id: "du-03",
        name: "Sinh Tố Bơ",
        description: "Bơ tươi xay sữa đặc, đá",
        price: "5.75",
      },
    ],
  },
];
