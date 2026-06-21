export type CameraStatus = "online" | "warning" | "offline";

export const cameras: Array<{
  id: string;
  location: string;
  name: string;
  status: CameraStatus;
  statusLabel: string;
  streamUrl: string;
}> = [
  {
    id: "cam-01",
    location: "Industrijska cona - sever",
    name: "Kamera 01",
    status: "online",
    statusLabel: "online",
    streamUrl: "rtsp://demo.safeguard.local/cam-01",
  },
  {
    id: "cam-02",
    location: "Gozdni rob - vzhod",
    name: "Kamera 02",
    status: "warning",
    statusLabel: "opozorilo",
    streamUrl: "rtsp://demo.safeguard.local/cam-02",
  },
  {
    id: "cam-03",
    location: "Vodotok - most",
    name: "Kamera 03",
    status: "online",
    statusLabel: "online",
    streamUrl: "rtsp://demo.safeguard.local/cam-03",
  },
  {
    id: "cam-04",
    location: "Skladisce - zahod",
    name: "Kamera 04",
    status: "offline",
    statusLabel: "offline",
    streamUrl: "rtsp://demo.safeguard.local/cam-04",
  },
];

export const events = [
  {
    location: "Gozdni rob - vzhod",
    status: "preverjanje",
    time: "19:12",
    type: "Dim",
  },
  {
    location: "Vodotok - most",
    status: "nadzor",
    time: "18:47",
    type: "Visok vodostaj",
  },
  {
    location: "Industrijska cona - sever",
    status: "zakljuceno",
    time: "17:30",
    type: "Test kamere",
  },
];

export const galleryImages = [
  {
    caption: "Demo posnetek za validacijo dima",
    title: "Dim nad gozdnim robom",
    url: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=80",
  },
  {
    caption: "Referencni kader za zaznavanje pozara",
    title: "Toplotna anomalija",
    url: "https://images.unsplash.com/photo-1523293836414-f04e712e1f3b?auto=format&fit=crop&w=900&q=80",
  },
  {
    caption: "Lokacija za ESP32 merilnik nivoja vode",
    title: "Vodotok pri mostu",
    url: "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=900&q=80",
  },
];

export const modules = [
  {
    description: "Model za klasifikacijo dima iz video kadrov in alarmiranje ob potrjeni anomaliji.",
    name: "AI zaznavanje dima",
    phase: "planirano",
  },
  {
    description: "Ločena verifikacija plamena za manj laznih alarmov v nocnih in industrijskih okoljih.",
    name: "AI zaznavanje ognja",
    phase: "planirano",
  },
  {
    description: "Kasnejsi modul za prepoznavo dronov in vodenje evidence preletov.",
    name: "AI zaznavanje dronov",
    phase: "kasneje",
  },
  {
    description: "ESP32 senzorji vodostaja z meritvami, pragovi in zgodovino odcitkov.",
    name: "Senzorji nivoja vode",
    phase: "priprava",
  },
  {
    description: "Potisna obvestila za intervencijske ekipe, občine in skrbnike sistema.",
    name: "Push obvestila",
    phase: "priprava",
  },
];

export const sensorSummary = {
  normal: 2,
  total: 3,
};
