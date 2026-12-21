import { MessageCircle, Facebook } from 'lucide-react';
import { WHATSAPP_URL, MESSENGER_URL } from '@/config/site-links';

export default function ChatButtons() {
  return (
    <div
      className="fixed bottom-4 right-4 z-50 flex flex-col items-end gap-3"
      style={{ paddingBottom: 'env(safe-area-inset-bottom, 0px)' }}
    >
      {MESSENGER_URL && (
        <a
          href={MESSENGER_URL}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat with us on Facebook Messenger"
          className="flex items-center gap-2 rounded-full px-4 py-3 text-sm font-semibold text-white shadow-lg transition-opacity hover:opacity-90"
          style={{ backgroundColor: '#0084FF' }}
        >
          <Facebook className="h-5 w-5" />
          <span>Messenger</span>
        </a>
      )}
      <a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with us on WhatsApp"
        className="flex items-center gap-2 rounded-full px-5 py-3 text-sm font-semibold text-white shadow-lg transition-opacity hover:opacity-90"
        style={{ backgroundColor: '#25D366' }}
      >
        <MessageCircle className="h-5 w-5" />
        <span>Chat on WhatsApp</span>
      </a>
    </div>
  );
}
