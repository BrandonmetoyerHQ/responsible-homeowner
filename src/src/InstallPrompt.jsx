import React, { useEffect, useState } from 'react';
import { Share, PlusSquare, Download, X } from 'lucide-react';

export function InstallPrompt() {
  const [deferredPrompt, setDeferredPrompt] = useState(null);
  const [showBanner, setShowBanner] = useState(false);
  const [isIOS, setIsIOS] = useState(false);

  useEffect(() => {
    // 1. Hide if already running as an installed Home Screen app
    const isStandalone =
      window.matchMedia('(display-mode: standalone)').matches ||
      window.navigator.standalone === true;
    if (isStandalone) return;

    // 2. Hide if user already dismissed it this session
    if (localStorage.getItem('rh_install_dismissed') === '1') return;

    // 3. Detect iPhone / iPad Safari
    const userAgent = window.navigator.userAgent.toLowerCase();
    const iosDevice = /iphone|ipad|ipod/.test(userAgent);
    const isSafari = /safari/.test(userAgent) && !/crios|fxios/.test(userAgent);
    if (iosDevice && isSafari) {
      setIsIOS(true);
      setTimeout(() => setShowBanner(true), 2000); // wait 2s so it feels smooth
    }

    // 4. Listen for Android / Chrome native install event
    const handleBeforeInstall = (e) => {
      e.preventDefault();
      setDeferredPrompt(e);
      setShowBanner(true);
    };
    window.addEventListener('beforeinstallprompt', handleBeforeInstall);
    return () => window.removeEventListener('beforeinstallprompt', handleBeforeInstall);
  }, []);

  const handleAndroidInstall = async () => {
    if (!deferredPrompt) return;
    deferredPrompt.prompt();
    await deferredPrompt.userChoice;
    setDeferredPrompt(null);
    setShowBanner(false);
  };

  const handleDismiss = () => {
    localStorage.setItem('rh_install_dismissed', '1');
    setShowBanner(false);
  };

  if (!showBanner) return null;

  return (
    <div className="fixed bottom-20 left-1/2 -translate-x-1/2 w-[92%] max-w-[400px] z-50 bg-[#111827] text-white border border-[#D4AF37]/40 rounded-2xl p-3.5 shadow-2xl">
      <div className="flex items-start gap-3">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#059669] to-[#047857] flex items-center justify-center font-extrabold text-sm shrink-0">
          RH
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between gap-2">
            <p className="text-xs font-bold">Install Responsible Homeowner</p>
            <button onClick={handleDismiss} className="text-slate-400 hover:text-white">
              <X className="w-4 h-4" />
            </button>
          </div>

          {isIOS ? (
            <p className="text-[11px] text-slate-300 mt-1 leading-relaxed flex flex-wrap items-center gap-1">
              Tap <Share className="w-3.5 h-3.5 inline text-[#E5C158]" /> then{' '}
              <strong className="text-white inline-flex items-center gap-0.5">
                Add to Home Screen <PlusSquare className="w-3 h-3 inline" />
              </strong>
            </p>
          ) : (
            <button
              onClick={handleAndroidInstall}
              className="mt-2 w-full py-2 rounded-xl bg-[#D4AF37] text-[#0B0D10] font-bold text-xs flex items-center justify-center gap-1.5"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Add to Home Screen</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
