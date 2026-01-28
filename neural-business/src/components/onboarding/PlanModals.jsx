import { useState, useEffect } from 'react';
import { UpgradeModal } from './UpgradeModal';
import { DowngradeModal } from './DowngradeModal';

export const PlanModals = () => {
  const [showUpgrade, setShowUpgrade] = useState(false);
  const [showDowngrade, setShowDowngrade] = useState(false);

  useEffect(() => {
    // Register global functions in the browser console
    window.upgrade = () => {
      setShowUpgrade(true);
      console.log('Modal de upgrade aberto');
    };

    window.downgrade = () => {
      setShowDowngrade(true);
      console.log('Modal de downgrade aberto');
    };

    // Cleanup on unmount
    return () => {
      delete window.upgrade;
      delete window.downgrade;
    };
  }, []);

  return (
    <>
      <UpgradeModal
        isOpen={showUpgrade}
        onClose={() => setShowUpgrade(false)}
      />
      <DowngradeModal
        isOpen={showDowngrade}
        onClose={() => setShowDowngrade(false)}
      />
    </>
  );
};

export default PlanModals;
