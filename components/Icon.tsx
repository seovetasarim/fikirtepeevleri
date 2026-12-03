import type { CSSProperties } from "react";

export type IconName =
  | "home" | "key" | "star" | "store" | "mapPin" | "help"
  | "search" | "heart" | "user" | "plusCircle" | "bell" | "bookmark"
  | "filter" | "refresh" | "chevronDown" | "sort" | "grid" | "list"
  | "images" | "building" | "layers" | "lira" | "bed" | "area"
  | "floors" | "sofa" | "apartment" | "coins" | "calendar" | "expand"
  | "clock" | "starFilled" | "shield" | "car" | "pool" | "dumbbell"
  | "homeFilled" | "tag" | "key2" | "projects" | "office" | "grid2"
  | "chevronThin" | "user2" | "userPlus" | "plusCircle2" | "search2" | "heart2"
  | "shieldCheck" | "handshake" | "barChart" | "headset"
  | "svcCoins" | "svcShield" | "svcContract" | "svcSearch" | "svcTruck" | "svcBroom" | "svcRoller" | "svcScales" | "svcLayers" | "svcArrow"
  | "envelope" | "gear" | "logout" | "userSolid" | "eye" | "article" | "send"
  | "phone" | "link" | "fullscreen" | "check" | "playground" | "walking" | "balcony" | "document" | "download" | "info" | "mobile" | "landline" | "bath" | "radiator" | "warning" | "pinLine" | "docSearch" | "shieldOk"
  | "bolt" | "target" | "sliders" | "bulb" | "save" | "arrowRight" | "publish" | "land" | "shop"
  | "chat" | "trendUp" | "crown" | "pencil" | "plus"
  | "users" | "megaphone" | "lock" | "eyeOff" | "login" | "cloudUpload" | "arrowLeft" | "idCard" | "fire" | "diamond" | "rocket" | "thumbsUp" | "comment" | "folder" | "binoculars" | "leaf" | "house" | "external" | "listBullets" | "chatSquare" | "database" | "cookie" | "scales" | "award" | "mapFold" | "buildingCheck" | "share" | "calendarCheck" | "phoneRing" | "ckCheck" | "ckClose" | "camera" | "video" | "cube" | "calculator" | "bank" | "percent" | "tools" | "clipboard" | "houseKey" | "housePercent" | "playCircle" | "calendarPlus"
  | "fAkilli" | "fAlarm" | "fAnkastre" | "fAsansor" | "fAvm" | "fBahce" | "fBalkon" | "fBasketbol" | "fBeyaz" | "fBogazM" | "fBulasik" | "fCamasir" | "fCami" | "fCelik" | "fDenizM" | "fDeprem" | "fDiafon" | "fDogaM" | "fDusakabin" | "fEbeveyn" | "fEngelli" | "fEvcil" | "fFitness" | "fGiyinme" | "fGuvenlik" | "fHamam" | "fHastane" | "fHavuz" | "fIsiYalitim" | "fJakuzi" | "fJenerator" | "fKamera" | "fKapaliHavuz" | "fKapaliOtopark" | "fKapici" | "fKiler" | "fKlima" | "fKredi" | "fLamba" | "fMarket" | "fMetro" | "fMetrobus" | "fOkul" | "fOtopark" | "fOyun" | "fPark" | "fParke" | "fSahil" | "fSarj" | "fSauna" | "fSehirM" | "fSesYalitim" | "fSite" | "fSomine" | "fSuDeposu" | "fTenis" | "fTren" | "fUlasim" | "fUniversite" | "fVapur" | "fVestiyer" | "fVideo" | "fYangin" | "fYuruyus";

type Props = {
  name: IconName;
  size?: number;
  className?: string;
  rotate?: number;
  style?: CSSProperties;
};

/**
 * İkonlar /public/icons altındaki siyah-şeffaf PNG maskelerdir.
 * Rengi `color` (currentColor) belirler; aynı ikon beyaz, altın veya lacivert kullanılabilir.
 */
export default function Icon({ name, size, className, rotate, style }: Props) {
  const url = `url(/icons/${name}.png)`;
  return (
    <span
      aria-hidden="true"
      className={`icon${className ? " " + className : ""}`}
      style={{
        width: size,
        height: size,
        WebkitMaskImage: url,
        maskImage: url,
        transform: rotate ? `rotate(${rotate}deg)` : undefined,
        ...style,
      }}
    />
  );
}
