import { Check, Clock, MapPin, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { DELIVERY_LOCATIONS } from '../data/products';
import { DeliveryLocation } from '../types/shop';

interface LocationModalProps {
  isOpen: boolean;
  currentLocation: DeliveryLocation;
  onClose: () => void;
  onSelectLocation: (location: DeliveryLocation) => void;
}

export function LocationModal({
  isOpen,
  currentLocation,
  onClose,
  onSelectLocation,
}: LocationModalProps) {
  const [customLabel, setCustomLabel] = useState('');
  const [customAddress, setCustomAddress] = useState('');

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSaveCustom = (e: React.FormEvent) => {
    e.preventDefault();
    if (customLabel.trim().length < 2 || customAddress.trim().length < 4) return;
    onSelectLocation({
      id: `custom-${Date.now()}`,
      label: customLabel.trim(),
      address: customAddress.trim(),
      etaMinutes: 14,
    });
    setCustomLabel('');
    setCustomAddress('');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#174C32]/40 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="location-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg bg-white border border-[#E4E6DD] rounded-2xl shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-4 border-b border-[#E4E6DD] flex items-center justify-between">
          <div>
            <h2 id="location-modal-title" className="font-display text-lg font-bold text-[#242424]">
              Select Delivery Location
            </h2>
            <p className="text-xs text-[#525252]">
              Choose an express dark-store zone for accurate delivery ETAs
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close location selector"
            className="w-9 h-9 rounded-lg border border-[#E4E6DD] flex items-center justify-center text-[#242424] hover:bg-[#F7F8F3] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 space-y-5">
          <div className="space-y-2.5">
            {DELIVERY_LOCATIONS.map((loc) => {
              const active = loc.id === currentLocation.id;
              return (
                <button
                  key={loc.id}
                  type="button"
                  onClick={() => {
                    onSelectLocation(loc);
                    onClose();
                  }}
                  className={`w-full text-left p-3.5 rounded-xl border flex items-center justify-between gap-3 transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#F9D949]/25 border-[#174C32]'
                      : 'bg-white border-[#E4E6DD] hover:bg-[#F7F8F3]'
                  }`}
                >
                  <div className="flex items-start gap-3 min-w-0">
                    <MapPin className="w-4 h-4 text-[#174C32] shrink-0 mt-0.5" aria-hidden="true" />
                    <div className="min-w-0">
                      <p className="text-sm font-bold text-[#242424] truncate">{loc.label}</p>
                      <p className="text-xs text-[#525252] truncate">{loc.address}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <span className="inline-flex items-center gap-1 text-xs font-bold text-[#174C32] bg-[#EEF5EF] px-2 py-1 rounded">
                      <Clock className="w-3 h-3" aria-hidden="true" />
                      <span>{loc.etaMinutes}m</span>
                    </span>
                    {active && <Check className="w-4 h-4 text-[#174C32]" aria-hidden="true" />}
                  </div>
                </button>
              );
            })}
          </div>

          <form onSubmit={handleSaveCustom} className="pt-4 border-t border-[#E4E6DD] space-y-3">
            <p className="text-xs font-bold uppercase tracking-wider text-[#525252]">
              Or Enter Custom Address
            </p>
            <input
              type="text"
              value={customLabel}
              onChange={(e) => setCustomLabel(e.target.value)}
              placeholder="Label (e.g. Home, Studio)"
              className="w-full px-3.5 py-2 text-sm rounded-xl border border-[#D4D8CA] focus:outline-none focus:ring-2 focus:ring-[#174C32]"
            />
            <input
              type="text"
              value={customAddress}
              onChange={(e) => setCustomAddress(e.target.value)}
              placeholder="Street address & apartment"
              className="w-full px-3.5 py-2 text-sm rounded-xl border border-[#D4D8CA] focus:outline-none focus:ring-2 focus:ring-[#174C32]"
            />
            <button
              type="submit"
              disabled={customLabel.trim().length < 2 || customAddress.trim().length < 4}
              className="qk-btn-primary w-full py-2.5 text-sm disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Use Custom Address
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
