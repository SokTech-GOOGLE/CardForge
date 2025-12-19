
export const generateCardNumber = (type: string): string => {
  const prefix = type === 'BANK' ? '4532' : '5241';
  let num = prefix;
  for (let i = 0; i < 12; i++) {
    num += Math.floor(Math.random() * 10);
  }
  return num.match(/.{1,4}/g)?.join(' ') || num;
};

export const generateExpiry = (): string => {
  const month = Math.floor(Math.random() * 12) + 1;
  const year = new Date().getFullYear() + Math.floor(Math.random() * 5) + 1;
  return `${month.toString().padStart(2, '0')}/${year.toString().slice(-2)}`;
};

export const generateCVV = (): string => {
  return Math.floor(Math.random() * 899 + 100).toString();
};

export const generateBalance = (): string => {
  return `$${(Math.random() * 5000 + 50).toFixed(2)}`;
};

export const generateDiscount = (): string => {
  const discounts = ['10% OFF', '20% OFF', '50% OFF', 'BUY 1 GET 1', '$15 CREDIT', 'FREE SHIPPING'];
  return discounts[Math.floor(Math.random() * discounts.length)];
};
