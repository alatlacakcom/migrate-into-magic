// Global Configuration
export const config = {
  whatsapp: {
    phone: "6281246812354", // Format E.164 untuk WhatsApp: 62 + 8xxx tanpa leading zero
    phoneDisplay: "+62 812 4681 2354",
    message: "Halo, saya ingin bertanya tentang layanan AlatLacak.com",
    link: (customMessage?: string) => {
      const message = customMessage || config.whatsapp.message;
      const encodedMessage = encodeURIComponent(message);
      return `https://wa.me/${config.whatsapp.phone}?text=${encodedMessage}`;
    },
  },
};
