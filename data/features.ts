import type { IconName } from "@/components/Icon";

export type Feature = { id: string; label: string; icon: IconName };
export type FeatureGroup = { id: string; title: string; icon: IconName; items: Feature[] };

/** İlan formunda ve filtrelerde ilk görünen temel özellikler */
export const BASIC_FEATURES: Feature[] = [
  { id: "site", label: "Site İçinde", icon: "fSite" },
  { id: "otopark", label: "Otopark", icon: "fOtopark" },
  { id: "havuz", label: "Havuz", icon: "fHavuz" },
  { id: "guvenlik", label: "7/24 Güvenlik", icon: "fGuvenlik" },
  { id: "fitness", label: "Fitness Salonu", icon: "fFitness" },
  { id: "asansor", label: "Asansör", icon: "fAsansor" },
  { id: "balkon", label: "Balkon / Teras", icon: "fBalkon" },
  { id: "oyun", label: "Çocuk Oyun Alanı", icon: "fOyun" },
  { id: "yuruyus", label: "Yürüyüş Parkuru", icon: "fYuruyus" },
  { id: "ulasim", label: "Toplu Ulaşıma Yakın", icon: "fUlasim" },
  { id: "kredi", label: "Krediye Uygun", icon: "fKredi" },
  { id: "engelli", label: "Engelliye Uygun", icon: "fEngelli" },
  { id: "evcil", label: "Evcil Hayvan Kabul", icon: "fEvcil" },
  { id: "ankastre", label: "Ankastre Mutfak", icon: "fAnkastre" },
  { id: "video", label: "Görüntülü İlan", icon: "fVideo" },
];

/** "Gelişmiş" bölümünde açılan kategoriler */
export const ADVANCED_GROUPS: FeatureGroup[] = [
  {
    id: "ic",
    title: "İç Özellikler",
    icon: "home",
    items: [
      { id: "ebeveyn", label: "Ebeveyn Banyosu", icon: "fEbeveyn" },
      { id: "giyinme", label: "Giyinme Odası", icon: "fGiyinme" },
      { id: "klima", label: "Klima", icon: "fKlima" },
      { id: "somine", label: "Şömine", icon: "fSomine" },
      { id: "akilli", label: "Akıllı Ev", icon: "fAkilli" },
      { id: "jakuzi", label: "Jakuzi", icon: "fJakuzi" },
      { id: "parke", label: "Parke Zemin", icon: "fParke" },
      { id: "celik", label: "Çelik Kapı", icon: "fCelik" },
      { id: "diafon", label: "Görüntülü Diafon", icon: "fDiafon" },
      { id: "beyaz", label: "Beyaz Eşya", icon: "fBeyaz" },
      { id: "kiler", label: "Kiler", icon: "fKiler" },
      { id: "vestiyer", label: "Vestiyer", icon: "fVestiyer" },
      { id: "dusakabin", label: "Duşakabin", icon: "fDusakabin" },
      { id: "alarm", label: "Alarm Sistemi", icon: "fAlarm" },
      { id: "camasir", label: "Çamaşır Odası", icon: "fCamasir" },
      { id: "bulasik", label: "Bulaşık Makinesi", icon: "fBulasik" },
    ],
  },
  {
    id: "dis",
    title: "Dış ve Site Özellikleri",
    icon: "building",
    items: [
      { id: "kapaliOtopark", label: "Kapalı Otopark", icon: "fKapaliOtopark" },
      { id: "kapaliHavuz", label: "Kapalı Havuz", icon: "fKapaliHavuz" },
      { id: "sauna", label: "Sauna", icon: "fSauna" },
      { id: "hamam", label: "Türk Hamamı", icon: "fHamam" },
      { id: "tenis", label: "Tenis Kortu", icon: "fTenis" },
      { id: "basketbol", label: "Basketbol Sahası", icon: "fBasketbol" },
      { id: "jenerator", label: "Jeneratör", icon: "fJenerator" },
      { id: "suDeposu", label: "Su Deposu", icon: "fSuDeposu" },
      { id: "kamera", label: "Kamera Sistemi", icon: "fKamera" },
      { id: "yangin", label: "Yangın Merdiveni", icon: "fYangin" },
      { id: "isiYalitim", label: "Isı Yalıtımı", icon: "fIsiYalitim" },
      { id: "sesYalitim", label: "Ses Yalıtımı", icon: "fSesYalitim" },
      { id: "deprem", label: "Depreme Dayanıklı", icon: "fDeprem" },
      { id: "bahce", label: "Bahçe", icon: "fBahce" },
      { id: "kapici", label: "Kapıcı / Görevli", icon: "fKapici" },
      { id: "sarj", label: "Elektrikli Araç Şarjı", icon: "fSarj" },
    ],
  },
  {
    id: "muhit",
    title: "Muhit ve Ulaşım",
    icon: "mapPin",
    items: [
      { id: "metro", label: "Metro", icon: "fMetro" },
      { id: "metrobus", label: "Metrobüs", icon: "fMetrobus" },
      { id: "marmaray", label: "Marmaray / Tren", icon: "fTren" },
      { id: "vapur", label: "Vapur İskelesi", icon: "fVapur" },
      { id: "hastane", label: "Hastane", icon: "fHastane" },
      { id: "okul", label: "Okul", icon: "fOkul" },
      { id: "universite", label: "Üniversite", icon: "fUniversite" },
      { id: "market", label: "Market", icon: "fMarket" },
      { id: "avm", label: "Alışveriş Merkezi", icon: "fAvm" },
      { id: "park", label: "Park", icon: "fPark" },
      { id: "cami", label: "Cami", icon: "fCami" },
      { id: "sahil", label: "Sahil", icon: "fSahil" },
    ],
  },
  {
    id: "manzara",
    title: "Manzara",
    icon: "eye",
    items: [
      { id: "denizM", label: "Deniz Manzarası", icon: "fDenizM" },
      { id: "bogazM", label: "Boğaz Manzarası", icon: "fBogazM" },
      { id: "sehirM", label: "Şehir Manzarası", icon: "fSehirM" },
      { id: "dogaM", label: "Doğa Manzarası", icon: "fDogaM" },
    ],
  },
];

export const ALL_FEATURES: Feature[] = [...BASIC_FEATURES, ...ADVANCED_GROUPS.flatMap((g) => g.items)];
export const featureById = (id: string) => ALL_FEATURES.find((f) => f.id === id);

export const FURNISH: { id: "esyali" | "esyasiz" | "kismen"; label: string; icon: IconName }[] = [
  { id: "esyali", label: "Eşyalı", icon: "sofa" },
  { id: "esyasiz", label: "Eşyasız", icon: "sofa" },
  { id: "kismen", label: "Kısmen Eşyalı", icon: "fLamba" },
];
