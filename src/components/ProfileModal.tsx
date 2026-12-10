import { LogOut, Package, User, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { OrderConfirmation, UserProfile } from '../types/shop';
import { formatCurrency } from '../utils/storage';

interface ProfileModalProps {
  isOpen: boolean;
  profile: UserProfile;
  orders: OrderConfirmation[];
  onClose: () => void;
  onSaveProfile: (profile: UserProfile) => void;
}

export function ProfileModal({
  isOpen,
  profile,
  orders,
  onClose,
  onSaveProfile,
}: ProfileModalProps) {
  const [draft, setDraft] = useState<UserProfile>(profile);
  const [activeTab, setActiveTab] = useState<'account' | 'orders'>('account');

  useEffect(() => {
    setDraft(profile);
  }, [profile, isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveProfile({
      ...draft,
      name: draft.name.trim() || 'Guest Shopper',
      signedIn: true,
    });
    onClose();
  };

  const handleSignOut = () => {
    onSaveProfile({ ...draft, signedIn: false });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#174C32]/40 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="profile-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg max-h-[90vh] overflow-y-auto bg-white border border-[#E4E6DD] rounded-2xl shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-4 border-b border-[#E4E6DD] flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-lg bg-[#F9D949] text-[#174C32] flex items-center justify-center">
              <User className="w-4 h-4" aria-hidden="true" />
            </div>
            <div>
              <h2 id="profile-modal-title" className="font-display text-lg font-bold text-[#242424]">
                {profile.signedIn ? profile.name : 'QuickKart Account'}
              </h2>
              <p className="text-xs text-[#525252]">
                {profile.signedIn ? 'Saved locally in browser' : 'Sign in locally for faster checkout'}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close profile dialog"
            className="w-9 h-9 rounded-lg border border-[#E4E6DD] flex items-center justify-center text-[#242424] hover:bg-[#F7F8F3] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Tabs */}
        <div className="px-6 pt-4 flex gap-2 border-b border-[#E4E6DD]">
          <button
            type="button"
            onClick={() => setActiveTab('account')}
            className={`pb-3 px-2 text-sm font-bold border-b-2 transition-colors cursor-pointer ${
              activeTab === 'account'
                ? 'border-[#174C32] text-[#174C32]'
                : 'border-transparent text-[#6B7280] hover:text-[#242424]'
            }`}
          >
            Profile &amp; Address
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('orders')}
            className={`pb-3 px-2 text-sm font-bold border-b-2 transition-colors cursor-pointer ${
              activeTab === 'orders'
                ? 'border-[#174C32] text-[#174C32]'
                : 'border-transparent text-[#6B7280] hover:text-[#242424]'
            }`}
          >
            Recent Orders ({orders.length})
          </button>
        </div>

        {activeTab === 'account' ? (
          <form onSubmit={handleSave} className="p-6 space-y-4">
            <div>
              <label htmlFor="prof-name" className="block text-xs font-semibold text-[#242424] mb-1">
                Full Name
              </label>
              <input
                id="prof-name"
                type="text"
                value={draft.name}
                onChange={(e) => setDraft({ ...draft, name: e.target.value })}
                className="w-full px-3.5 py-2 text-sm rounded-xl border border-[#D4D8CA] focus:outline-none focus:ring-2 focus:ring-[#174C32]"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label htmlFor="prof-email" className="block text-xs font-semibold text-[#242424] mb-1">
                  Email
                </label>
                <input
                  id="prof-email"
                  type="email"
                  value={draft.email}
                  onChange={(e) => setDraft({ ...draft, email: e.target.value })}
                  className="w-full px-3.5 py-2 text-sm rounded-xl border border-[#D4D8CA] focus:outline-none focus:ring-2 focus:ring-[#174C32]"
                />
              </div>
              <div>
                <label htmlFor="prof-phone" className="block text-xs font-semibold text-[#242424] mb-1">
                  Phone
                </label>
                <input
                  id="prof-phone"
                  type="tel"
                  value={draft.phone}
                  onChange={(e) => setDraft({ ...draft, phone: e.target.value })}
                  className="w-full px-3.5 py-2 text-sm rounded-xl border border-[#D4D8CA] focus:outline-none focus:ring-2 focus:ring-[#174C32]"
                />
              </div>
            </div>

            <div>
              <label htmlFor="prof-addr" className="block text-xs font-semibold text-[#242424] mb-1">
                Default Delivery Address
              </label>
              <input
                id="prof-addr"
                type="text"
                value={draft.savedAddress}
                onChange={(e) => setDraft({ ...draft, savedAddress: e.target.value })}
                className="w-full px-3.5 py-2 text-sm rounded-xl border border-[#D4D8CA] focus:outline-none focus:ring-2 focus:ring-[#174C32]"
              />
            </div>

            <div className="pt-2 flex items-center justify-between gap-3">
              {profile.signedIn ? (
                <button
                  type="button"
                  onClick={handleSignOut}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-bold text-[#525252] hover:text-red-600 border border-[#E4E6DD] rounded-xl cursor-pointer"
                >
                  <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Sign Out</span>
                </button>
              ) : (
                <span className="text-xs text-[#6B7280]">Saved in browser LocalStorage</span>
              )}

              <button type="submit" className="qk-btn-primary px-5 py-2.5 text-sm">
                {profile.signedIn ? 'Save Changes' : 'Save & Sign In'}
              </button>
            </div>
          </form>
        ) : (
          <div className="p-6 space-y-3">
            {orders.length === 0 ? (
              <div className="py-10 text-center space-y-2">
                <Package className="w-8 h-8 text-[#8C8F85] mx-auto" aria-hidden="true" />
                <p className="text-sm font-semibold text-[#242424]">No orders placed yet</p>
                <p className="text-xs text-[#6B7280]">
                  Complete a checkout preview to view your saved order receipts here.
                </p>
              </div>
            ) : (
              orders.map((order) => (
                <div
                  key={order.orderId}
                  className="p-4 rounded-xl border border-[#E4E6DD] bg-[#FAFBF7] space-y-2"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-bold text-[#174C32]">
                      {order.orderId}
                    </span>
                    <span className="text-xs text-[#6B7280]">{order.createdAt}</span>
                  </div>
                  <p className="text-xs text-[#4A4E44]">
                    {order.items.length} {order.items.length === 1 ? 'item' : 'items'} ·{' '}
                    {order.locationLabel}
                  </p>
                  <div className="flex items-center justify-between pt-1 border-t border-[#E4E6DD] text-sm font-bold text-[#242424]">
                    <span>Total Paid</span>
                    <span className="tabular-nums">{formatCurrency(order.total)}</span>
                  </div>
                </div>
              ))
            )}
          </div>
        )}
      </div>
    </div>
  );
}
