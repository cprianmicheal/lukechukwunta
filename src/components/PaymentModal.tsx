import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { safeCopyText } from '../utils/supabaseCms';
import {
  X,
  Landmark,
  Copy,
  Check,
  CheckCircle2,
  MessageSquare,
  ShieldCheck,
  ShoppingBag
} from 'lucide-react';

export const PaymentModal: React.FC = () => {
  const { paymentModalItem, setPaymentModalItem, bankDetails, submitEnquiry, activeSiteContent } = useApp();
  const currency = activeSiteContent.currencySymbol || '₦';
  const [copied, setCopied] = useState(false);
  const [buyerName, setBuyerName] = useState('');
  const [buyerPhone, setBuyerPhone] = useState('');
  const [quantity, setQuantity] = useState<number>(1);
  const [transferNote, setTransferNote] = useState('');
  const [confirmedSent, setConfirmedSent] = useState(false);

  useEffect(() => {
    if (paymentModalItem) {
      setQuantity(paymentModalItem.quantity && paymentModalItem.quantity > 0 ? paymentModalItem.quantity : 1);
      setCopied(false);
      setConfirmedSent(false);
      setTransferNote('');
    }
  }, [paymentModalItem]);

  if (!paymentModalItem) return null;

  const hasUnitPrice = typeof paymentModalItem.unitPrice === 'number' && paymentModalItem.unitPrice > 0;
  const computedTotal = hasUnitPrice ? paymentModalItem.unitPrice! * quantity : null;
  const displayAmount = computedTotal ? `${currency}${computedTotal.toLocaleString()}` : (paymentModalItem.price || 'As Agreed / Quoted');

  const handleCopyAccount = async () => {
    const ok = await safeCopyText(bankDetails.accountNumber);
    if (ok) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  const handleSendWhatsAppConfirmation = () => {
    const cleanPhone = bankDetails.whatsappNumber.replace(/\D/g, '') || '2349157062582';
    const qtyLine = hasUnitPrice ? `\nQuantity: ${quantity} unit(s)` : '';
    const amountLine = `\nAmount Sent: ${displayAmount}`;
    const buyerLine = buyerName ? `\nBuyer Name: ${buyerName}` : '';
    const phoneLine = buyerPhone ? `\nBuyer Phone: ${buyerPhone}` : '';
    const noteLine = transferNote ? `\nSender/Reference Note: ${transferNote}` : '';

    const messageText =
      `Hello Luke Chukwunta, I have just made a bank transfer payment on your website.\n\n` +
      `Item / Service: ${paymentModalItem.title}` +
      qtyLine +
      amountLine +
      `\nPaid To: ${bankDetails.bankName} — ${bankDetails.accountNumber} (${bankDetails.accountName})` +
      buyerLine +
      phoneLine +
      noteLine +
      `\n\nPlease confirm receipt of my payment so we can proceed.`;

    // Log order payment attempt to Admin Panel notifications
    submitEnquiry({
      name: buyerName || 'Direct Bank Transfer Buyer',
      email: buyerPhone ? `${buyerPhone.replace(/\D/g, '')}@whatsapp.buyer` : 'bank-transfer@buyer.ng',
      phone: buyerPhone || 'Sent via WhatsApp',
      subject: `Payment Sent: ${paymentModalItem.title} (${displayAmount})`,
      message: `Buyer confirmed transfer to ${bankDetails.bankName} ${bankDetails.accountNumber}. Item: ${paymentModalItem.title}${qtyLine}. Amount: ${displayAmount}. Notes: ${transferNote || 'N/A'}`,
      type: 'General'
    });

    setConfirmedSent(true);

    const waUrl = `https://wa.me/${cleanPhone}?text=${encodeURIComponent(messageText)}`;
    const link = document.createElement('a');
    link.href = waUrl;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div
      onClick={() => setPaymentModalItem(null)}
      className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-white rounded-3xl max-w-lg w-full shadow-2xl border border-slate-200 overflow-hidden relative max-h-[92vh] overflow-y-auto animate-in fade-in zoom-in-95 duration-200"
      >
        {/* Header */}
        <div className="bg-gradient-to-r from-[#005930] to-[#02381f] text-white p-6 relative">
          <button
            onClick={() => setPaymentModalItem(null)}
            className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center transition-colors cursor-pointer"
            aria-label="Close payment modal"
          >
            <X className="w-4 h-4" />
          </button>

          <div className="flex items-center gap-2 text-[#cca159] typo-caption font-bold uppercase tracking-widest mb-1">
            <ShoppingBag className="w-3.5 h-3.5" />
            <span>Direct Bank Transfer Checkout</span>
          </div>
          <h3 className="typo-h4 text-white pr-8">
            {paymentModalItem.title}
          </h3>
          {paymentModalItem.category && (
            <span className="inline-block mt-2 px-2.5 py-0.5 rounded-md bg-white/15 text-emerald-100 typo-caption font-bold uppercase tracking-wider border border-white/20">
              {paymentModalItem.category}
            </span>
          )}
        </div>

        <div className="p-6 sm:p-7 space-y-5 text-xs">
          {paymentModalItem.description && (
            <p className="typo-secondary text-slate-600 bg-slate-50 p-3.5 rounded-xl border border-slate-200">
              {paymentModalItem.description}
            </p>
          )}

          {/* Optional Quantity Selector when unitPrice is available */}
          {hasUnitPrice && (
            <div className="bg-emerald-50/70 border border-emerald-200 rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <div className="font-bold text-slate-900 text-sm">Select Quantity</div>
                <div className="typo-caption text-slate-500">
                  Unit Price: <strong className="text-[#005930] tabular-nums">{currency}{paymentModalItem.unitPrice!.toLocaleString()}</strong>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-8 h-8 rounded-lg bg-white border border-slate-300 font-bold text-slate-700 hover:bg-slate-100 cursor-pointer"
                >
                  -
                </button>
                <input
                  type="number"
                  min={1}
                  value={quantity}
                  onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value, 10) || 1))}
                  className="w-20 text-center py-1.5 px-2 border border-slate-300 rounded-lg font-bold text-slate-900 bg-white tabular-nums focus:outline-none focus:ring-2 focus:ring-[#005930]"
                />
                <button
                  type="button"
                  onClick={() => setQuantity(quantity + 1)}
                  className="w-8 h-8 rounded-lg bg-white border border-slate-300 font-bold text-slate-700 hover:bg-slate-100 cursor-pointer"
                >
                  +
                </button>
              </div>
            </div>
          )}

          {/* Amount Summary */}
          <div className="flex items-center justify-between px-4 py-3 bg-slate-50 rounded-xl border border-slate-200">
            <span className="font-semibold text-slate-600">Amount Payable:</span>
            <span className="text-lg font-extrabold text-[#005930] font-mono tabular-nums">{displayAmount}</span>
          </div>

          {/* Official Access Bank Transfer Details Card */}
          <div className="rounded-2xl border-2 border-[#cca159] bg-gradient-to-br from-amber-50/80 via-white to-emerald-50/50 p-5 space-y-3 shadow-sm">
            <div className="flex items-center justify-between border-b border-amber-200/80 pb-2.5">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-[#005930] text-[#cca159] flex items-center justify-center">
                  <Landmark className="w-4 h-4" />
                </div>
                <div>
                  <div className="typo-caption font-bold uppercase tracking-widest text-amber-800">
                    Official Payment Account
                  </div>
                  <div className="font-extrabold text-sm text-slate-900">{bankDetails.bankName}</div>
                </div>
              </div>
              <span className="px-2.5 py-1 rounded-md bg-emerald-100 text-[#005930] typo-caption font-bold flex items-center gap-1">
                <ShieldCheck className="w-3 h-3" />
                Verified
              </span>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white p-3.5 rounded-xl border border-slate-200">
              <div>
                <div className="typo-caption text-slate-500 font-semibold uppercase tracking-wider">
                  Account Number
                </div>
                <div className="text-2xl font-black tracking-widest text-[#005930] font-mono tabular-nums select-all">
                  {bankDetails.accountNumber}
                </div>
                <div className="typo-caption font-semibold text-slate-700 mt-0.5">
                  Account Name: <span className="text-slate-900 font-bold">{bankDetails.accountName}</span>
                </div>
              </div>

              <button
                type="button"
                onClick={handleCopyAccount}
                className={`px-4 py-2.5 rounded-xl typo-btn flex items-center justify-center gap-1.5 transition-all cursor-pointer shrink-0 ${
                  copied
                    ? 'bg-emerald-600 text-white shadow-sm'
                    : 'bg-[#005930] hover:bg-emerald-900 text-white shadow-sm'
                }`}
              >
                {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4 text-[#cca159]" />}
                <span>{copied ? 'Copied!' : 'Copy Account No.'}</span>
              </button>
            </div>

            <p className="text-[11px] text-slate-600 leading-relaxed">
              <strong>Step 1:</strong> Transfer the payment to <strong>{bankDetails.bankName} ({bankDetails.accountNumber})</strong>.<br />
              <strong>Step 2:</strong> After sending the money, click the WhatsApp button below to message our official line and confirm your order.
            </p>
          </div>

          {/* Buyer Details (Optional for Pre-filled WhatsApp Receipt Message) */}
          <div className="space-y-3">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Your Name (Optional)</label>
                <input
                  type="text"
                  value={buyerName}
                  onChange={(e) => setBuyerName(e.target.value)}
                  placeholder="e.g. Chief Emeka"
                  className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#005930]"
                />
              </div>
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Phone / WhatsApp (Optional)</label>
                <input
                  type="tel"
                  value={buyerPhone}
                  onChange={(e) => setBuyerPhone(e.target.value)}
                  placeholder="e.g. 0803 123 4567"
                  className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#005930]"
                />
              </div>
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">
                Sender Name / Delivery Address / Payment Reference (Optional)
              </label>
              <input
                type="text"
                value={transferNote}
                onChange={(e) => setTransferNote(e.target.value)}
                placeholder="e.g. Sent by Emeka Okonkwo, Delivery to Enugu"
                className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#005930]"
              />
            </div>
          </div>

          {/* Confirmation Banner */}
          {confirmedSent && (
            <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 flex items-start gap-2.5 text-emerald-900">
              <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
              <div className="text-xs leading-relaxed">
                <strong>Order Logged!</strong> WhatsApp is opening with your pre-filled payment confirmation to <strong>+{bankDetails.whatsappNumber}</strong>. Please attach or send your transfer receipt in the chat.
              </div>
            </div>
          )}

          {/* Action Button: Send Payment Confirmation Message to Website WhatsApp Number */}
          <div className="pt-1 flex flex-col gap-2.5">
            <button
              type="button"
              onClick={handleSendWhatsAppConfirmation}
              className="w-full py-3.5 px-5 bg-[#25D366] hover:bg-[#1fb858] text-white font-bold text-xs sm:text-sm rounded-xl shadow-lg flex items-center justify-center gap-2 transition-all cursor-pointer active:scale-[0.99]"
            >
              <MessageSquare className="w-4 h-4 fill-current shrink-0" />
              <span>
                I Have Sent the Money — Message on WhatsApp (+{bankDetails.whatsappNumber.replace(/\D/g, '') || '2349157062582'})
              </span>
            </button>
            <button
              type="button"
              onClick={() => setPaymentModalItem(null)}
              className="w-full py-2.5 text-slate-500 hover:text-slate-800 font-semibold text-xs transition-colors cursor-pointer"
            >
              Close Window
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
