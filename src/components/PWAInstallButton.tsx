import React, { useState } from 'react';
import { Download, Share, X } from 'lucide-react';
import { usePWAInstall } from '../hooks/usePWAInstall';

interface PWAInstallButtonProps {
  variant?: 'splash' | 'home';
}

export const PWAInstallButton: React.FC<PWAInstallButtonProps> = ({ variant = 'home' }) => {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showIOSGuide, setShowIOSGuide] = useState(false);

  if (isInstalled) {
    return null;
  }

  const buttonClasses =
    variant === 'splash'
      ? 'px-6 py-3 rounded-full bg-white/20 hover:bg-white/30 border-2 border-white/60 text-white font-bold text-sm shadow-lg backdrop-blur-md transition flex items-center gap-2 cursor-pointer'
      : 'px-5 py-2.5 rounded-2xl bg-[#00ca85] hover:bg-[#00b375] border-2 border-white text-white font-bold text-sm shadow-md active:scale-98 transition flex items-center gap-2 cursor-pointer';

  if (isInstallable) {
    return (
      <button type="button" onClick={install} className={buttonClasses}>
        <Download size={18} />
        Instalar App (PWA)
      </button>
    );
  }

  if (isIOS) {
    return (
      <>
        <button type="button" onClick={() => setShowIOSGuide(true)} className={buttonClasses}>
          <Share size={18} />
          Instalar no iPhone / iPad
        </button>

        {showIOSGuide && (
          <div
            className="fixed inset-0 z-[99999] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
            onClick={(e) => {
              if (e.target === e.currentTarget) setShowIOSGuide(false);
            }}
          >
            <div className="w-full max-w-sm rounded-3xl bg-[#fef6e4] border-4 border-white p-6 shadow-2xl text-[#001858]">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-lg font-extrabold">Instalar no iPhone / iPad</h3>
                <button
                  type="button"
                  onClick={() => setShowIOSGuide(false)}
                  className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-[#001858] shadow-sm cursor-pointer"
                  aria-label="Fechar"
                >
                  <X size={18} />
                </button>
              </div>
              <p className="text-sm leading-relaxed text-[#2d3748]">
                1. Toque no botão <strong>Compartilhar</strong> na barra do Safari.
                <br />
                2. Role para baixo e toque em <strong>Adicionar à Tela de Início</strong>.
              </p>
              <button
                type="button"
                onClick={() => setShowIOSGuide(false)}
                className="mt-5 w-full rounded-2xl bg-[#001858] py-2.5 text-sm font-bold text-white hover:bg-[#0a277a] transition cursor-pointer"
              >
                Entendi
              </button>
            </div>
          </div>
        )}
      </>
    );
  }

  return null;
};
