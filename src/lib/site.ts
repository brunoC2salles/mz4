export const site = {
  name: "MZ4 Ateliê",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.mz4atelie.com.br",
  email: "atelie@mz4atelie.com.br",
  whatsappDisplay: "+55 55 99965-7668",
  whatsappNumber: "5555999657668",
  instagramUrl: "https://www.instagram.com/ateliemz4/",
  instagramHandle: "@ateliemz4",
  company: "MZ4 DECOR e CONSTRUÇÃO",
  cnpj: "55.549.997/0001-25",
  address: {
    street: "Estrada dos Calegari, 5100",
    district: "Pains",
    city: "Santa Maria",
    region: "RS",
    zip: "97140-000",
  },
} as const;

export const addressLine = `${site.address.street}, ${site.address.district}, ${site.address.city}/${site.address.region}, CEP ${site.address.zip}`;

export const whatsappMessage =
  "Olá! Vim pelo site da MZ4 Ateliê e gostaria de conversar com o especialista sobre uma peça.";

export function waLink(message: string = whatsappMessage): string {
  return `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
