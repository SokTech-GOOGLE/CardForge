
export type CardType = 'BANK' | 'VIRTUAL' | 'GIFT' | 'COUPON';

export interface CardConfig {
  type: CardType;
  title: string;
  subtitle: string;
  themeColor: string;
  secondaryColor: string;
  cardNumber?: string;
  expiry?: string;
  cvv?: string;
  balance?: string;
  discount?: string;
  issuer?: string;
  description?: string;
  pattern?: 'MESH' | 'WAVES' | 'DOTS' | 'NONE';
}

export interface SupportInfo {
  momo: string;
  uba: string;
  creator: string;
  facebook: string;
}

export enum AppSection {
  HOME = 'home',
  GENERATOR = 'generator',
  SUPPORT = 'support',
  GALLERY = 'gallery'
}
