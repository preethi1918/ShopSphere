import { AlertCircle, CheckCircle2, Clock, ShieldCheck, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { PRODUCTS } from '../data/products';
import {
  CartItem,
  CheckoutFormData,
  DeliveryLocation,
  OrderConfirmation,
  UserProfile,
} from '../types/shop';
import {
  FREE_DELIVERY_THRESHOLD,
  STANDARD_DELIVERY_FEE,
  formatCurrency,
  generateOrderId,
} from '../utils/storage';

interface CheckoutModalProps {
  isOpen: boolean;
  items: CartItem[];
  location: DeliveryLocation;
  profile: UserProfile;
  onClose: () => void;
  onOrderConfirmed: (order: OrderConfirmation) => void;
}

type FormErrors = Partial<Record<keyof CheckoutFormData, string>>;

export function CheckoutModal({
  isOpen,
  items,
  location,
  profile,
  onClose,
  onOrderConfirmed,
}: CheckoutModalProps) {
  const [formData, setFormData] = useState<CheckoutFormData>({
    fullName: profile.name,
    email: profile.email,
    phone: profile.phone,
    address: profile.savedAddress || location.address,
    city: profile.city,
    postalCode: profile.postalCode,
    deliveryNotes: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [confirmation, setConfirmation] = useState<OrderConfirmation | null>(null);

  useEffect(() => {
    if (isOpen && !confirmation) {
      setFormData((prev) => ({
        ...prev,
        fullName: profile.name || prev.fullName,
        email: profile.email || prev.email,
        phone: profile.phone || prev.phone,
        address: prev.address || profile.savedAddress || location.address,
        city: profile.city || prev.city,
        postalCode: profile.postalCode || prev.postalCode,
      }));
    }
  }, [isOpen, confirmation, profile, location.address]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (confirmation) {
          setConfirmation(null);
          onClose();
        } else {
          setErrors({});
          onClose();
        }
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, confirmation, onClose]);

  if (!isOpen) return null;

  const resolvedItems = items
    .map((item) => {
      const product = PRODUCTS.find((p) => p.id === item.productId);
      if (!product) return null;
      return { ...item, product };
    })
    .filter((entry): entry is NonNullable<typeof entry> => entry !== null);

  const subtotal = resolvedItems.reduce(
    (sum, entry) => sum + entry.product.price * entry.quantity,
    0
  );
  const savings = resolvedItems.reduce(
    (sum, entry) =>
      sum + Math.max(0, entry.product.originalPrice - entry.product.price) * entry.quantity,
    0
  );
  const deliveryFee =
    resolvedItems.length === 0 || subtotal >= FREE_DELIVERY_THRESHOLD
      ? 0
      : STANDARD_DELIVERY_FEE;
  const total = subtotal + deliveryFee;

  const handleFieldChange = (field: keyof CheckoutFormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (formData.fullName.trim().length < 2) {
      next.fullName = 'Please enter your full name.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (formData.phone.replace(/\D/g, '').length < 7) {
      next.phone = 'Please enter a valid phone number.';
    }
    if (formData.address.trim().length < 5) {
      next.address = 'Please enter your street address.';
    }
    if (formData.city.trim().length < 2) {
      next.city = 'Please enter your city.';
    }
    if (formData.postalCode.trim().length < 3) {
      next.postalCode = 'Please enter a valid postal code.';
    }
    return next;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const order: OrderConfirmation = {
      orderId: generateOrderId(),
      createdAt: new Date().toLocaleString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
        hour: 'numeric',
        minute: '2-digit',
      }),
      etaMinutes: location.etaMinutes,
      locationLabel: location.label,
      customer: { ...formData },
      items: resolvedItems.map((entry) => ({
        product: entry.product,
        quantity: entry.quantity,
      })),
      subtotal,
      deliveryFee,
      savings,
      total,
    };

    setConfirmation(order);
    onOrderConfirmed(order);
  };

  const handleCloseAfterOrder = () => {
    setConfirmation(null);
    setErrors({});
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#174C32]/45 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="quickkart-checkout-title"
      onClick={confirmation ? handleCloseAfterOrder : onClose}
    >
      <div
        className="relative w-full max-w-4xl max-h-[92vh] overflow-y-auto bg-white border border-[#E4E6DD] rounded-2xl shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 bg-white border-b border-[#E4E6DD] px-6 py-4 flex items-center justify-between gap-4">
          <div>
            <h2
              id="quickkart-checkout-title"
              className="font-display text-lg font-extrabold text-[#242424]"
            >
              {confirmation ? 'Order Confirmed' : 'QuickKart Checkout'}
            </h2>
            <p className="text-xs text-[#525252]">
              {confirmation
                ? `Scheduled dispatch to ${confirmation.locationLabel} in ~${confirmation.etaMinutes} mins`
                : `Delivering from ${location.label} in ${location.etaMinutes} minutes`}
            </p>
          </div>
          <button
            type="button"
            onClick={confirmation ? handleCloseAfterOrder : onClose}
            aria-label="Close checkout"
            className="w-9 h-9 rounded-lg border border-[#E4E6DD] text-[#242424] hover:bg-[#F7F8F3] flex items-center justify-center cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {confirmation ? (
          <div className="p-6 sm:p-8 space-y-6">
            <div className="p-5 rounded-xl bg-[#EEF6EE] border border-[#BBDFC1] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-start gap-3">
                <CheckCircle2
                  className="w-6 h-6 text-[#16A34A] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div>
                  <h3 className="font-display text-base font-bold text-[#242424]">
                    Thank you, {confirmation.customer.fullName}! Your groceries are being packed.
                  </h3>
                  <p className="text-xs sm:text-sm text-[#3F4A41] mt-0.5 inline-flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-[#174C32]" aria-hidden="true" />
                    <span>Estimated doorstep arrival: {confirmation.etaMinutes} minutes</span>
                  </p>
                </div>
              </div>
              <div className="sm:text-right shrink-0">
                <span className="block text-[11px] font-bold uppercase tracking-wider text-[#174C32]">
                  Order ID
                </span>
                <span className="font-mono text-base font-bold text-[#242424] tabular-nums">
                  {confirmation.orderId}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="p-4 rounded-xl border border-[#E4E6DD] bg-[#FAFBF7] space-y-2 text-sm">
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#525252]">
                  Delivery Address
                </h4>
                <p className="font-bold text-[#242424]">{confirmation.customer.fullName}</p>
                <p className="text-[#4A4E44]">{confirmation.customer.address}</p>
                <p className="text-[#4A4E44]">
                  {confirmation.customer.city}, {confirmation.customer.postalCode}
                </p>
                <p className="text-xs text-[#6B7280] tabular-nums">
                  Phone: {confirmation.customer.phone}
                </p>
              </div>

              <div className="p-4 rounded-xl border border-[#E4E6DD] bg-white space-y-3 text-sm">
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#525252]">
                  Bill Summary
                </h4>
                <ul className="divide-y divide-[#F0F1EB] max-h-40 overflow-y-auto">
                  {confirmation.items.map(({ product, quantity }) => (
                    <li key={product.id} className="py-1.5 flex justify-between gap-2">
                      <span className="text-[#242424] truncate">
                        {product.name} × {quantity}
                      </span>
                      <span className="font-semibold tabular-nums shrink-0">
                        {formatCurrency(product.price * quantity)}
                      </span>
                    </li>
                  ))}
                </ul>
                <div className="pt-2 border-t border-[#E4E6DD] space-y-1 text-xs">
                  <div className="flex justify-between text-[#525252]">
                    <span>Subtotal</span>
                    <span className="tabular-nums">{formatCurrency(confirmation.subtotal)}</span>
                  </div>
                  <div className="flex justify-between text-[#525252]">
                    <span>Delivery Fee</span>
                    <span className="tabular-nums text-[#16A34A] font-semibold">
                      {confirmation.deliveryFee === 0
                        ? 'FREE'
                        : formatCurrency(confirmation.deliveryFee)}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm font-extrabold text-[#242424] pt-1">
                    <span>Paid Total</span>
                    <span className="tabular-nums">{formatCurrency(confirmation.total)}</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-[#E4E6DD] flex flex-col sm:flex-row items-center justify-between gap-4">
              <p className="text-xs text-[#6B7280]">
                Order receipt saved to your local Profile history. No real payment was charged.
              </p>
              <button
                type="button"
                onClick={handleCloseAfterOrder}
                className="qk-btn-primary w-full sm:w-auto px-6 py-3 text-sm"
              >
                Continue Shopping
              </button>
            </div>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            noValidate
            className="p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8"
          >
            {/* Left Form */}
            <div className="lg:col-span-7 space-y-5">
              {Object.keys(errors).length > 0 && (
                <div
                  role="alert"
                  className="flex items-start gap-2.5 p-3.5 text-xs font-medium text-red-800 bg-red-50 border border-red-200 rounded-xl"
                >
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-red-600" aria-hidden="true" />
                  <span>Please complete all required customer and delivery address fields.</span>
                </div>
              )}

              <div className="space-y-4">
                <h3 className="text-xs font-bold uppercase tracking-wider text-[#525252]">
                  Customer Details
                </h3>

                <div>
                  <label htmlFor="qk-name" className="block text-xs font-semibold text-[#242424] mb-1">
                    Full Name
                  </label>
                  <input
                    id="qk-name"
                    type="text"
                    value={formData.fullName}
                    onChange={(e) => handleFieldChange('fullName', e.target.value)}
                    className={`w-full px-3.5 py-2.5 text-sm rounded-xl border focus:outline-none focus:ring-2 focus:ring-[#174C32] ${
                      errors.fullName ? 'border-red-500' : 'border-[#D4D8CA]'
                    }`}
                  />
                  {errors.fullName && (
                    <p className="mt-1 text-xs text-red-600">{errors.fullName}</p>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="qk-email" className="block text-xs font-semibold text-[#242424] mb-1">
                      Email
                    </label>
                    <input
                      id="qk-email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => handleFieldChange('email', e.target.value)}
                      className={`w-full px-3.5 py-2.5 text-sm rounded-xl border focus:outline-none focus:ring-2 focus:ring-[#174C32] ${
                        errors.email ? 'border-red-500' : 'border-[#D4D8CA]'
                      }`}
                    />
                    {errors.email && (
                      <p className="mt-1 text-xs text-red-600">{errors.email}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="qk-phone" className="block text-xs font-semibold text-[#242424] mb-1">
                      Phone Number
                    </label>
                    <input
                      id="qk-phone"
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => handleFieldChange('phone', e.target.value)}
                      className={`w-full px-3.5 py-2.5 text-sm rounded-xl border focus:outline-none focus:ring-2 focus:ring-[#174C32] ${
                        errors.phone ? 'border-red-500' : 'border-[#D4D8CA]'
                      }`}
                    />
                    {errors.phone && (
                      <p className="mt-1 text-xs text-red-600">{errors.phone}</p>
                    )}
                  </div>
                </div>
              </div>

              <div className="space-y-4 pt-3 border-t border-[#E4E6DD]">
                <h3 className="text-xs font-bold uppercase tracking-wider text-[#525252]">
                  Delivery Address
                </h3>

                <div>
                  <label htmlFor="qk-address" className="block text-xs font-semibold text-[#242424] mb-1">
                    Street &amp; Apartment
                  </label>
                  <input
                    id="qk-address"
                    type="text"
                    value={formData.address}
                    onChange={(e) => handleFieldChange('address', e.target.value)}
                    className={`w-full px-3.5 py-2.5 text-sm rounded-xl border focus:outline-none focus:ring-2 focus:ring-[#174C32] ${
                      errors.address ? 'border-red-500' : 'border-[#D4D8CA]'
                    }`}
                  />
                  {errors.address && (
                    <p className="mt-1 text-xs text-red-600">{errors.address}</p>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="qk-city" className="block text-xs font-semibold text-[#242424] mb-1">
                      City
                    </label>
                    <input
                      id="qk-city"
                      type="text"
                      value={formData.city}
                      onChange={(e) => handleFieldChange('city', e.target.value)}
                      className={`w-full px-3.5 py-2.5 text-sm rounded-xl border focus:outline-none focus:ring-2 focus:ring-[#174C32] ${
                        errors.city ? 'border-red-500' : 'border-[#D4D8CA]'
                      }`}
                    />
                    {errors.city && (
                      <p className="mt-1 text-xs text-red-600">{errors.city}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="qk-postal" className="block text-xs font-semibold text-[#242424] mb-1">
                      Postal Code
                    </label>
                    <input
                      id="qk-postal"
                      type="text"
                      value={formData.postalCode}
                      onChange={(e) => handleFieldChange('postalCode', e.target.value)}
                      className={`w-full px-3.5 py-2.5 text-sm rounded-xl border focus:outline-none focus:ring-2 focus:ring-[#174C32] ${
                        errors.postalCode ? 'border-red-500' : 'border-[#D4D8CA]'
                      }`}
                    />
                    {errors.postalCode && (
                      <p className="mt-1 text-xs text-red-600">{errors.postalCode}</p>
                    )}
                  </div>
                </div>

                <div>
                  <label htmlFor="qk-notes" className="block text-xs font-semibold text-[#242424] mb-1">
                    Delivery Instructions (Optional)
                  </label>
                  <input
                    id="qk-notes"
                    type="text"
                    value={formData.deliveryNotes}
                    onChange={(e) => handleFieldChange('deliveryNotes', e.target.value)}
                    placeholder="Leave at doorstep, ring bell once..."
                    className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-[#D4D8CA] focus:outline-none focus:ring-2 focus:ring-[#174C32]"
                  />
                </div>
              </div>
            </div>

            {/* Right Order Summary */}
            <div className="lg:col-span-5">
              <div className="p-5 sm:p-6 rounded-2xl bg-[#F7F8F3] border border-[#E4E6DD] space-y-4">
                <h3 className="text-xs font-bold uppercase tracking-wider text-[#525252]">
                  Order Summary ({resolvedItems.length}{' '}
                  {resolvedItems.length === 1 ? 'product' : 'products'})
                </h3>

                <ul className="divide-y divide-[#E4E6DD] max-h-52 overflow-y-auto pr-1 text-sm">
                  {resolvedItems.map(({ product, quantity }) => (
                    <li key={product.id} className="py-2.5 first:pt-0 flex justify-between gap-3">
                      <div className="min-w-0">
                        <p className="font-semibold text-[#242424] truncate">{product.name}</p>
                        <p className="text-xs text-[#6B7280]">
                          {product.weight} × {quantity}
                        </p>
                      </div>
                      <span className="font-bold text-[#242424] tabular-nums shrink-0">
                        {formatCurrency(product.price * quantity)}
                      </span>
                    </li>
                  ))}
                </ul>

                <div className="pt-3 border-t border-[#E4E6DD] space-y-1.5 text-sm">
                  <div className="flex justify-between text-[#525252]">
                    <span>Items Subtotal</span>
                    <span className="font-semibold text-[#242424] tabular-nums">
                      {formatCurrency(subtotal)}
                    </span>
                  </div>
                  {savings > 0 && (
                    <div className="flex justify-between text-[#16A34A] font-medium">
                      <span>Catalog Savings</span>
                      <span className="tabular-nums">−{formatCurrency(savings)}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-[#525252]">
                    <span>Delivery Fee</span>
                    <span className="font-semibold text-[#16A34A] tabular-nums">
                      {deliveryFee === 0 ? 'FREE' : formatCurrency(deliveryFee)}
                    </span>
                  </div>
                  <div className="pt-2 border-t border-[#E4E6DD] flex justify-between text-base font-extrabold text-[#242424]">
                    <span>Final Amount</span>
                    <span className="tabular-nums">{formatCurrency(total)}</span>
                  </div>
                </div>

                <button
                  type="submit"
                  className="qk-btn-primary w-full py-3.5 min-h-[46px] text-sm"
                >
                  Place Order · {formatCurrency(total)}
                </button>

                <div className="flex items-start gap-2 text-xs text-[#525252]">
                  <ShieldCheck className="w-4 h-4 text-[#174C32] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>Frontend checkout simulation — no real payment is processed.</span>
                </div>
              </div>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
