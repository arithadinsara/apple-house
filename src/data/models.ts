export type ModelProfile = {
  model: string;
  year: number;
  chip: string;
  display: string;
  camera: string;
  battery: string;
  video: string;
  resistance: string;
  material: string;
  connector: string;
};

export const modelCatalog: ModelProfile[] = [
  {
    model: "iPhone 11 Pro",
    year: 2019,
    chip: "A13 Bionic",
    display: "5.8-inch Super Retina XDR",
    camera: "Triple 12MP camera system",
    battery: "Up to 18 hours video playback",
    video: "4K video up to 60 fps",
    resistance: "IP68",
    material: "Stainless steel and glass",
    connector: "Lightning",
  },
  {
    model: "iPhone 11 Pro Max",
    year: 2019,
    chip: "A13 Bionic",
    display: "6.5-inch Super Retina XDR",
    camera: "Triple 12MP camera system",
    battery: "Up to 20 hours video playback",
    video: "4K video up to 60 fps",
    resistance: "IP68",
    material: "Stainless steel and glass",
    connector: "Lightning",
  },
  {
    model: "iPhone 12 Pro",
    year: 2020,
    chip: "A14 Bionic",
    display: "6.1-inch Super Retina XDR",
    camera: "Triple 12MP camera system with LiDAR",
    battery: "Up to 17 hours video playback",
    video: "Dolby Vision HDR recording",
    resistance: "IP68",
    material: "Stainless steel and glass",
    connector: "Lightning",
  },
  {
    model: "iPhone 12 Pro Max",
    year: 2020,
    chip: "A14 Bionic",
    display: "6.7-inch Super Retina XDR",
    camera: "Triple 12MP camera system with LiDAR",
    battery: "Up to 20 hours video playback",
    video: "Dolby Vision HDR recording",
    resistance: "IP68",
    material: "Stainless steel and glass",
    connector: "Lightning",
  },
  {
    model: "iPhone 13 Pro",
    year: 2021,
    chip: "A15 Bionic",
    display: "6.1-inch Super Retina XDR, ProMotion 120Hz",
    camera: "Triple 12MP camera system",
    battery: "Up to 22 hours video playback",
    video: "Cinematic mode",
    resistance: "IP68",
    material: "Stainless steel and glass",
    connector: "Lightning",
  },
  {
    model: "iPhone 13 Pro Max",
    year: 2021,
    chip: "A15 Bionic",
    display: "6.7-inch Super Retina XDR, ProMotion 120Hz",
    camera: "Triple 12MP camera system",
    battery: "Up to 28 hours video playback",
    video: "Cinematic mode",
    resistance: "IP68",
    material: "Stainless steel and glass",
    connector: "Lightning",
  },
  {
    model: "iPhone 14 Pro",
    year: 2022,
    chip: "A16 Bionic",
    display: "6.1-inch Super Retina XDR, Always-On, ProMotion",
    camera: "48MP main, ultra wide, and telephoto",
    battery: "Up to 23 hours video playback",
    video: "Action mode and 4K Cinematic",
    resistance: "IP68",
    material: "Stainless steel and glass",
    connector: "Lightning",
  },
  {
    model: "iPhone 14 Pro Max",
    year: 2022,
    chip: "A16 Bionic",
    display: "6.7-inch Super Retina XDR, Always-On, ProMotion",
    camera: "48MP main, ultra wide, and telephoto",
    battery: "Up to 29 hours video playback",
    video: "Action mode and 4K Cinematic",
    resistance: "IP68",
    material: "Stainless steel and glass",
    connector: "Lightning",
  },
  {
    model: "iPhone 15 Pro",
    year: 2023,
    chip: "A17 Pro",
    display: "6.1-inch Super Retina XDR, Always-On, ProMotion",
    camera: "48MP main, ultra wide, and telephoto",
    battery: "Up to 23 hours video playback",
    video: "Log video and 4K at 60 fps",
    resistance: "IP68",
    material: "Titanium and glass",
    connector: "USB-C",
  },
  {
    model: "iPhone 15 Pro Max",
    year: 2023,
    chip: "A17 Pro",
    display: "6.7-inch Super Retina XDR, Always-On, ProMotion",
    camera: "48MP main, ultra wide, and 5x tetraprism telephoto",
    battery: "Up to 29 hours video playback",
    video: "Log video and 4K at 60 fps",
    resistance: "IP68",
    material: "Titanium and glass",
    connector: "USB-C",
  },
];

export const MODEL_ORDER = modelCatalog.map((model) => model.model);

export function getModelProfile(model: string) {
  return modelCatalog.find((entry) => entry.model === model);
}
