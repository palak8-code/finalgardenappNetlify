import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Leaf, Download, Smartphone, CheckCircle, ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
}

const Install = () => {
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [isInstalled, setIsInstalled] = useState(false);
  const [isIOS, setIsIOS] = useState(false);

  useEffect(() => {
    // Check if already installed
    if (window.matchMedia("(display-mode: standalone)").matches) {
      setIsInstalled(true);
    }

    // Check if iOS
    const isIOSDevice = /iPad|iPhone|iPod/.test(navigator.userAgent);
    setIsIOS(isIOSDevice);

    // Listen for install prompt
    const handleBeforeInstallPrompt = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
    };

    window.addEventListener("beforeinstallprompt", handleBeforeInstallPrompt);

    return () => {
      window.removeEventListener("beforeinstallprompt", handleBeforeInstallPrompt);
    };
  }, []);

  const handleInstall = async () => {
    if (!deferredPrompt) return;

    await deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;

    if (outcome === "accepted") {
      setIsInstalled(true);
    }
    setDeferredPrompt(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-garden-cream via-garden-sage/10 to-garden-cream p-4">
      <div className="max-w-md mx-auto pt-8">
        <Link to="/" className="inline-flex items-center gap-2 text-garden-forest hover:text-garden-leaf mb-6">
          <ArrowLeft className="w-4 h-4" />
          Back to App
        </Link>

        <Card className="border-garden-sage/30 shadow-xl">
          <CardHeader className="text-center pb-2">
            <div className="w-20 h-20 bg-gradient-to-br from-garden-leaf to-garden-forest rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg">
              <Leaf className="w-10 h-10 text-white" />
            </div>
            <CardTitle className="text-2xl text-garden-forest">Install Garden Care</CardTitle>
            <CardDescription className="text-garden-moss">
              Get the full app experience on your device
            </CardDescription>
          </CardHeader>

          <CardContent className="space-y-6">
            {isInstalled ? (
              <div className="text-center py-6">
                <CheckCircle className="w-16 h-16 text-garden-leaf mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-garden-forest mb-2">
                  Already Installed!
                </h3>
                <p className="text-garden-moss">
                  Garden Care is ready to use on your device.
                </p>
              </div>
            ) : (
              <>
                <div className="space-y-3">
                  <div className="flex items-start gap-3 p-3 bg-garden-sage/20 rounded-lg">
                    <Smartphone className="w-5 h-5 text-garden-leaf mt-0.5" />
                    <div>
                      <p className="font-medium text-garden-forest text-sm">Works Offline</p>
                      <p className="text-xs text-garden-moss">Access your plants even without internet</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 p-3 bg-garden-sage/20 rounded-lg">
                    <Download className="w-5 h-5 text-garden-leaf mt-0.5" />
                    <div>
                      <p className="font-medium text-garden-forest text-sm">Quick Access</p>
                      <p className="text-xs text-garden-moss">Launch directly from your home screen</p>
                    </div>
                  </div>
                </div>

                {deferredPrompt ? (
                  <Button
                    onClick={handleInstall}
                    variant="garden"
                    size="lg"
                    className="w-full"
                  >
                    <Download className="w-5 h-5 mr-2" />
                    Install App
                  </Button>
                ) : isIOS ? (
                  <div className="bg-garden-sage/20 rounded-lg p-4 space-y-3">
                    <p className="font-medium text-garden-forest text-sm">To install on iOS:</p>
                    <ol className="text-sm text-garden-moss space-y-2 list-decimal list-inside">
                      <li>Tap the Share button <span className="inline-block px-1">⎙</span></li>
                      <li>Scroll down and tap "Add to Home Screen"</li>
                      <li>Tap "Add" to confirm</li>
                    </ol>
                  </div>
                ) : (
                  <div className="bg-garden-sage/20 rounded-lg p-4">
                    <p className="text-sm text-garden-moss text-center">
                      Open this page in Chrome or Safari to install the app on your device.
                    </p>
                  </div>
                )}
              </>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Install;
