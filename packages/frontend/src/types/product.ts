export const Audience = {
	Women: "Women",
	Men: "Men",
	Children: "Children",
}

export const Size = {
	XS: "XS",
	S: "S",
	M: "M",
	L: "L",
	XL: "XL",
	XXL: "XXL",
}

export type AudienceType = (typeof Audience)[keyof typeof Audience];
export type SizeType = (typeof Size)[keyof typeof Size];

export interface ProductProps {
  title: string;
  price: number;
  image: string;
  sex: AudienceType;
  size: SizeType;
  article: string;
  description: string;
}
