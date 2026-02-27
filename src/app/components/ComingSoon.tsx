import { useNavigate } from 'react-router';
import { ArrowLeft } from 'lucide-react';

export default function ComingSoon() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#FAFAF8] flex flex-col items-center justify-center p-6 text-center">
      <div className="max-w-md">
        <h1 className="font-['Neutraface_2_Text:Bold',sans-serif] text-[#324D47] text-4xl mb-4">
          Çok Yakında
        </h1>
        <p className="font-['Neutraface_2_Text:Book',sans-serif] text-[#09090F]/60 text-lg mb-8">
          Bu program için içerik hazırlanıyor. Detaylı bilgi almak için bizimle iletişime geçebilirsiniz.
        </p>
        <button
          onClick={() => navigate(-1)}
          className="inline-flex items-center gap-2 px-6 py-3 bg-[#324D47] text-white rounded-full font-['Neutraface_2_Text:Demi',sans-serif] hover:bg-[#3d5e56] transition-colors"
        >
          <ArrowLeft size={18} />
          Geri Dön
        </button>
      </div>
    </div>
  );
}
