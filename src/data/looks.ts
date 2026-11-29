/**
 * Finishes used by the catalog and the placeholder image generator.
 * Keep each look on a single line so `npm run generate:images` can read it.
 * Add a line, point a product at the color, then regenerate images.
 */
export type Look = {
  model: string;
  color: string;
  hex: string;
  year: number;
};

export const looks: Look[] = [
  { model: "iPhone 15 Pro", color: "Natural Titanium", hex: "#8F8A81", year: 2023 },
  { model: "iPhone 15 Pro", color: "Blue Titanium", hex: "#3A4452", year: 2023 },
  { model: "iPhone 15 Pro", color: "White Titanium", hex: "#F2F1ED", year: 2023 },
  { model: "iPhone 15 Pro", color: "Black Titanium", hex: "#3C3C3E", year: 2023 },
  { model: "iPhone 15 Pro Max", color: "Natural Titanium", hex: "#8F8A81", year: 2023 },
  { model: "iPhone 15 Pro Max", color: "Blue Titanium", hex: "#3A4452", year: 2023 },
  { model: "iPhone 15 Pro Max", color: "White Titanium", hex: "#F2F1ED", year: 2023 },
  { model: "iPhone 15 Pro Max", color: "Black Titanium", hex: "#3C3C3E", year: 2023 },
  { model: "iPhone 14 Pro", color: "Deep Purple", hex: "#594F63", year: 2022 },
  { model: "iPhone 14 Pro", color: "Gold", hex: "#F4E8CE", year: 2022 },
  { model: "iPhone 14 Pro", color: "Silver", hex: "#F0F2F2", year: 2022 },
  { model: "iPhone 14 Pro", color: "Space Black", hex: "#403E3D", year: 2022 },
  { model: "iPhone 14 Pro Max", color: "Deep Purple", hex: "#594F63", year: 2022 },
  { model: "iPhone 14 Pro Max", color: "Gold", hex: "#F4E8CE", year: 2022 },
  { model: "iPhone 14 Pro Max", color: "Silver", hex: "#F0F2F2", year: 2022 },
  { model: "iPhone 14 Pro Max", color: "Space Black", hex: "#403E3D", year: 2022 },
  { model: "iPhone 13 Pro", color: "Sierra Blue", hex: "#A7C1D9", year: 2021 },
  { model: "iPhone 13 Pro", color: "Alpine Green", hex: "#576856", year: 2021 },
  { model: "iPhone 13 Pro", color: "Gold", hex: "#F4E8CE", year: 2021 },
  { model: "iPhone 13 Pro", color: "Silver", hex: "#F1F2ED", year: 2021 },
  { model: "iPhone 13 Pro", color: "Graphite", hex: "#54524F", year: 2021 },
  { model: "iPhone 13 Pro Max", color: "Sierra Blue", hex: "#A7C1D9", year: 2021 },
  { model: "iPhone 13 Pro Max", color: "Alpine Green", hex: "#576856", year: 2021 },
  { model: "iPhone 13 Pro Max", color: "Gold", hex: "#F4E8CE", year: 2021 },
  { model: "iPhone 13 Pro Max", color: "Silver", hex: "#F1F2ED", year: 2021 },
  { model: "iPhone 13 Pro Max", color: "Graphite", hex: "#54524F", year: 2021 },
  { model: "iPhone 12 Pro", color: "Pacific Blue", hex: "#2D4E5C", year: 2020 },
  { model: "iPhone 12 Pro", color: "Gold", hex: "#F5D7C0", year: 2020 },
  { model: "iPhone 12 Pro", color: "Silver", hex: "#E3E4E5", year: 2020 },
  { model: "iPhone 12 Pro", color: "Graphite", hex: "#52514F", year: 2020 },
  { model: "iPhone 12 Pro Max", color: "Pacific Blue", hex: "#2D4E5C", year: 2020 },
  { model: "iPhone 12 Pro Max", color: "Gold", hex: "#F5D7C0", year: 2020 },
  { model: "iPhone 12 Pro Max", color: "Silver", hex: "#E3E4E5", year: 2020 },
  { model: "iPhone 12 Pro Max", color: "Graphite", hex: "#52514F", year: 2020 },
  { model: "iPhone 11 Pro", color: "Midnight Green", hex: "#4E5851", year: 2019 },
  { model: "iPhone 11 Pro", color: "Space Gray", hex: "#535150", year: 2019 },
  { model: "iPhone 11 Pro", color: "Silver", hex: "#E4E4E2", year: 2019 },
  { model: "iPhone 11 Pro", color: "Gold", hex: "#FAD7BD", year: 2019 },
  { model: "iPhone 11 Pro Max", color: "Midnight Green", hex: "#4E5851", year: 2019 },
  { model: "iPhone 11 Pro Max", color: "Space Gray", hex: "#535150", year: 2019 },
  { model: "iPhone 11 Pro Max", color: "Silver", hex: "#E4E4E2", year: 2019 },
  { model: "iPhone 11 Pro Max", color: "Gold", hex: "#FAD7BD", year: 2019 },
];

export function findLook(model: string, color: string) {
  return looks.find((look) => look.model === model && look.color === color);
}
