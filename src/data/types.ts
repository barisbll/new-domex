export interface DoorVariant {
  name: string;
  nameEn: string;
  colorCode: string;
  imgSuffix: string;
}

export interface InsideDoor {
  id: string;
  name: string;
  baseName: string;
  imgSrc: string;
  href: string;
  originalHref: string;
}

export interface StalDoor {
  id: string;
  name: string;
  bigImgSrc: string;
  smallImgSrc: string;
}
