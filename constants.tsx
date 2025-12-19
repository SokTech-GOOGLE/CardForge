
import React from 'react';
import { SupportInfo } from './types';

export const SUPPORT_INFO: SupportInfo = {
  momo: '+231889183557',
  uba: '53020710015394 (Akin S. Sokpah)',
  creator: 'Akin S. Sokpah',
  facebook: 'https://www.facebook.com/share/181LGroiKX/'
};

export const SAMPLE_PROMPTS = [
  "Create a luxury black metal bank card for a high-net-worth individual with gold accents.",
  "Design a vibrant 20% discount coupon for a futuristic coffee shop named 'Cyber Brew'.",
  "A holographic virtual debit card for an AI-powered travel agency with nebula patterns.",
  "Gaming gift card for 'Pixel Arena' with 1000 credits and a volcanic theme."
];

export const CardIcons = {
  BANK: (props: any) => (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="14" x="2" y="5" rx="2"/><line x1="2" x2="22" y1="10" y2="10"/></svg>
  ),
  VIRTUAL: (props: any) => (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10"/><path d="m9 12 2 2 4-4"/></svg>
  ),
  GIFT: (props: any) => (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="8" width="18" height="12" rx="2"/><path d="M12 12V3"/><path d="M15 5a3 3 0 1 0-6 0c0 1 1 3 3 3s3-2 3-3Z"/></svg>
  ),
  COUPON: (props: any) => (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 4V2"/><path d="M15 16v-2"/><path d="M8 4V2"/><path d="M8 16v-2"/><rect x="2" y="4" width="20" height="12" rx="2"/><path d="M2 11h20"/></svg>
  ),
};
