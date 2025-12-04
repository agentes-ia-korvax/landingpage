import { MessageCircle } from 'lucide-react';

export default function WhatsAppButton() {
  const whatsappNumber = '558481013626';
  const whatsappLink = `https://wa.me/${whatsappNumber}?text=Olá! Preciso de suporte.`;

  return (
    <a
      href={whatsappLink}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-8 right-8 z-50 w-14 h-14 bg-green-500 hover:bg-green-600 text-white rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-110 flex items-center justify-center"
      aria-label="Contate-nos no WhatsApp"
    >
      <MessageCircle className="w-7 h-7" />
    </a>
  );
}
