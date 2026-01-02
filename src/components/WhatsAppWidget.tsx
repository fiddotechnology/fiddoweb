import { useState } from 'react';
import { MessageCircle, X } from 'lucide-react';

const WhatsAppWidget = () => {
  const [isOpen, setIsOpen] = useState(false);
  const whatsappNumber = '+252614797654';
  const message = 'Hello! I would like to know more about your services.';

  const handleWhatsAppClick = () => {
    const url = `https://wa.me/${whatsappNumber.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
  };

  return (
    <>
      {/* WhatsApp Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full bg-green-500 hover:bg-green-600 text-white shadow-lg flex items-center justify-center transition-colors"
      >
        {isOpen ? (
          <X className="w-6 h-6" />
        ) : (
          <MessageCircle className="w-6 h-6" />
        )}
      </button>

      {/* WhatsApp Chat Box */}
      {isOpen && (
          <div className="fixed bottom-24 right-6 z-50 w-80 bg-white rounded-2xl shadow-2xl overflow-hidden">
            {/* Header */}
            <div className="bg-green-500 p-4 flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center">
                <MessageCircle className="w-6 h-6 text-green-500" />
              </div>
              <div className="flex-1 text-white">
                <h3 className="font-bold">FIDDO TECHNOLOGY</h3>
                <p className="text-xs opacity-90">Online Support</p>
              </div>
            </div>

            {/* Chat Content */}
            <div className="p-4 bg-gray-50">
              <div className="bg-white rounded-lg p-3 shadow-sm mb-3">
                <p className="text-sm text-gray-700">
                  👋 Hi there! Welcome to FIDDO TECHNOLOGY
                </p>
              </div>
              <div className="bg-white rounded-lg p-3 shadow-sm mb-4">
                <p className="text-sm text-gray-700">
                  How can we help you today? Click the button below to start a conversation with us on WhatsApp!
                </p>
              </div>

              {/* WhatsApp Link Button */}
              <button
                onClick={handleWhatsAppClick}
                className="w-full bg-green-500 hover:bg-green-600 text-white font-medium py-3 rounded-lg transition-colors flex items-center justify-center gap-2"
              >
                <MessageCircle className="w-5 h-5" />
                Start Chat on WhatsApp
              </button>

              <p className="text-xs text-gray-500 text-center mt-3">
                Available: Mon-Sat, 9AM-6PM
              </p>
            </div>
          </div>
        )}
    </>
  );
};

export default WhatsAppWidget;

