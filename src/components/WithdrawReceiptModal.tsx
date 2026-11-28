import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  X, AlertTriangle, ShieldCheck, 
  ArrowRight, Building2, Smartphone, 
  Clock, Hash, FileCheck, ChevronLeft
} from 'lucide-react';
import { WithdrawalTransaction } from '../types/withdrawal';

interface WithdrawReceiptModalProps {
  isOpen: boolean;
  onClose: () => void;
  transaction: WithdrawalTransaction | null;
  showNotice: boolean;
  showActivateBtn: boolean;
  onActivateAccount: () => void;
}

export function WithdrawReceiptModal({
  isOpen,
  onClose,
  transaction,
  showNotice,
  showActivateBtn,
  onActivateAccount
}: WithdrawReceiptModalProps) {
  if (!isOpen || !transaction) return null;

  const getNetworkBadge = (network: string) => {
    switch (network.toLowerCase()) {
      case 'mpesa':
        return { name: 'Vodacom M-Pesa', bg: 'bg-[#E3000F]', text: 'text-white', border: 'border-[#E3000F]' };
      case 'tigo':
        return { name: 'Tigo Pesa', bg: 'bg-[#003B71]', text: 'text-white', border: 'border-[#003B71]' };
      case 'airtel':
        return { name: 'Airtel Money', bg: 'bg-[#FF0000]', text: 'text-white', border: 'border-[#FF0000]' };
      case 'halopesa':
        return { name: 'HaloPesa', bg: 'bg-[#F8981D]', text: 'text-white', border: 'border-[#F8981D]' };
      default:
        return { name: transaction.networkName, bg: 'bg-emerald-600', text: 'text-white', border: 'border-emerald-600' };
    }
  };

  const netInfo = getNetworkBadge(transaction.network);

  return (
    <AnimatePresence>
      <div 
        onClick={onClose}
        className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-900/70 backdrop-blur-md overflow-y-auto"
      >
        <div 
          onClick={(e) => e.stopPropagation()}
          className="w-full max-w-md my-auto py-4 flex flex-col items-center"
        >
          {/* Ujumbe wa juu na kitufe kidogo chini yake (bila kuwa ndani na bila gape kubwa) */}
          <AnimatePresence>
            {showNotice && (
              <motion.div
                initial={{ opacity: 0, y: -15, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -15, scale: 0.96 }}
                transition={{ duration: 0.35, ease: 'easeOut' }}
                className="w-full mb-3 flex flex-col items-center"
              >
                {/* Ujumbe wa maandishi pekee */}
                <div className="w-full bg-amber-50 border-2 border-amber-400 rounded-2xl p-3.5 sm:p-4 shadow-xl text-left">
                  <div className="flex items-start gap-3">
                    <div className="p-2 bg-amber-100 rounded-xl text-amber-700 shrink-0 mt-0.5 border border-amber-300">
                      <AlertTriangle className="w-5 h-5 animate-pulse" />
                    </div>
                    <div className="flex-1 pr-1">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-[11px] font-black uppercase tracking-wider text-amber-800 bg-amber-200/80 px-2 py-0.5 rounded-full border border-amber-300">
                          Taarifa ya Muamala
                        </span>
                      </div>
                      <p className="text-xs sm:text-sm text-amber-950 font-bold leading-relaxed">
                        pesa ulizo omba kutoa zimetolewa kwenye balance yako na ziko pending kwa sababu huna account ya orderverify iliyo ruhusiwa kupokea pesa tafadhali wasiliana na alie kujuza fursa hii ili akupe promo code au link ya kufungua akaunt yako kwa ada ya efu kumi na nne na Mia tano 14,500 tu ili uweze kupokea pesa zako leo
                      </p>
                    </div>
                  </div>
                </div>

                {/* Kitufe kidogo chini ya huo ujumbe bila gape kubwa */}
                <div className="w-full flex justify-end mt-1.5 px-1">
                  <button
                    type="button"
                    onClick={() => alert("KUWEZESHA ACCOUNT YAKO WASILIANA NA ALIE KUJUZA FURSA HII ILI AKUPE PROMO CODE AU LINK YA KUJISAJILI")}
                    className="inline-flex items-center gap-1.5 bg-gradient-to-r from-[#1D4ED8] to-[#2563EB] hover:brightness-110 active:scale-95 text-white font-black px-3.5 py-1.5 rounded-xl text-xs uppercase tracking-wider shadow-md shadow-blue-600/30 cursor-pointer transition-all border border-blue-500"
                  >
                    <span>Wezesha Account Hapa</span>
                    <ArrowRight className="w-3.5 h-3.5 stroke-[3]" />
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Risiti Rasmi ya Muamala (Professional Digital Payout Receipt) */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 15 }}
            className="w-full bg-white border border-slate-200 rounded-3xl shadow-2xl overflow-hidden relative"
          >
            {/* Header ya Juu yenye Nembo na Jina la Kampuni */}
            <div className="bg-gradient-to-r from-[#1E3A8A] via-[#1D4ED8] to-[#2563EB] p-5 border-b border-blue-700/30 relative">
              {/* Close Icon */}
              <button 
                type="button"
                onClick={onClose}
                className="absolute top-4 right-4 text-white/80 hover:text-white bg-white/15 hover:bg-white/25 rounded-full p-1.5 transition-colors cursor-pointer"
                aria-label="Funga"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-2xl bg-white flex items-center justify-center text-[#1D4ED8] font-black shadow-lg shrink-0">
                  <ShieldCheck className="w-6 h-6 text-[#1D4ED8] stroke-[2.5]" />
                </div>
                <div>
                  <h3 className="text-white font-black text-sm sm:text-base tracking-wide uppercase flex items-center gap-1.5">
                    Orderverify LMT
                  </h3>
                  <p className="text-[11px] text-blue-100 font-bold flex items-center gap-1">
                    <FileCheck className="w-3.5 h-3.5" />
                    HATI YA MALIPO (DISBURSEMENT RECEIPT)
                  </p>
                </div>
              </div>
            </div>

            {/* Sehemu Kuu ya Kiasi na Hali ya Muamala */}
            <div className="px-5 pt-5 pb-4 text-center bg-slate-50 border-b border-slate-200">
              <span className="text-[10px] uppercase tracking-widest text-slate-500 font-bold">
                Kiwango Kilichotolewa
              </span>
              <div className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight my-1 flex items-center justify-center gap-1.5 font-mono">
                <span className="text-xs sm:text-sm text-[#1D4ED8] font-sans font-bold">TZS</span>
                <span>{transaction.amount.toLocaleString()}</span>
              </div>

              {/* Status Badge: PENDING */}
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-100 border border-amber-300 text-amber-800 text-xs font-black uppercase tracking-wider mt-1 shadow-sm">
                <span className="w-2 h-2 rounded-full bg-amber-500 animate-ping" />
                <span>PENDING</span>
              </div>
            </div>

            {/* Vipengele vya Risiti (Key-Value Breakdown) */}
            <div className="p-5 space-y-3 text-xs bg-white">
              {/* 1. Namba ya Muamala */}
              <div className="flex items-center justify-between py-1.5 border-b border-slate-100">
                <span className="text-slate-500 font-medium flex items-center gap-1.5">
                  <Hash className="w-3.5 h-3.5 text-slate-400" />
                  Code ya Muamala:
                </span>
                <span className="font-mono font-black text-slate-900 bg-slate-100 px-2.5 py-1 rounded border border-slate-200">
                  {transaction.id}
                </span>
              </div>

              {/* 2. Jina la Kampuni Inayomlipa */}
              <div className="flex items-center justify-between py-1.5 border-b border-slate-100">
                <span className="text-slate-500 font-medium flex items-center gap-1.5">
                  <Building2 className="w-3.5 h-3.5 text-slate-400" />
                  Kampuni Inayolipa:
                </span>
                <span className="font-bold text-slate-900 text-right">
                  Orderverify LMT
                </span>
              </div>

              {/* 3. Namba ya Mpokeaji */}
              <div className="flex items-center justify-between py-1.5 border-b border-slate-100">
                <span className="text-slate-500 font-medium flex items-center gap-1.5">
                  <Smartphone className="w-3.5 h-3.5 text-slate-400" />
                  Namba Iliyojazwa:
                </span>
                <span className="font-mono font-bold text-slate-900 text-sm tracking-wide">
                  {transaction.phoneNumber}
                </span>
              </div>

              {/* 4. Mtandao Husika */}
              <div className="flex items-center justify-between py-1.5 border-b border-slate-100">
                <span className="text-slate-500 font-medium flex items-center gap-1.5">
                  <span>🌐</span>
                  Mtandao wa Simu:
                </span>
                <span className={`px-2 py-0.5 rounded text-[11px] font-black ${netInfo.bg} ${netInfo.text}`}>
                  {netInfo.name}
                </span>
              </div>

              {/* 5. Kiwango Alichotoa */}
              <div className="flex items-center justify-between py-1.5 border-b border-slate-100">
                <span className="text-slate-500 font-medium">Kiwango Kilichotolewa:</span>
                <span className="font-mono font-bold text-slate-900">
                  TZS {transaction.amount.toLocaleString()}
                </span>
              </div>

              {/* 6. Makato (Asilimia 3 ya Muamala) */}
              <div className="flex items-center justify-between py-1.5 border-b border-slate-100">
                <span className="text-slate-500 font-medium">Makato ya Muamala:</span>
                <span className="font-mono font-bold text-slate-700">
                  TZS {(transaction.fee > 0 ? transaction.fee : Math.round(transaction.amount * 0.03)).toLocaleString()}
                </span>
              </div>

              {/* 7. Hali ya Muamala */}
              <div className="flex items-center justify-between py-1.5 border-b border-slate-100">
                <span className="text-slate-500 font-medium">Hali ya Muamala:</span>
                <span className="font-black text-amber-700 uppercase tracking-wide flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" />
                  PENDING
                </span>
              </div>

              {/* 8. Salio Linalobaki Kwenye Balance */}
              <div className="flex items-center justify-between py-2 bg-emerald-50 px-3 rounded-xl border border-emerald-200">
                <span className="text-emerald-900 font-bold text-xs">Salio Lililobaki:</span>
                <span className="font-mono font-black text-emerald-700 text-sm">
                  TZS {transaction.remainingBalance.toLocaleString()}
                </span>
              </div>

              {/* Tarehe na Muda */}
              <div className="flex items-center justify-between pt-1 text-[11px] text-slate-500">
                <span>Tarehe & Muda:</span>
                <span className="font-mono text-slate-600">{transaction.formattedDate}</span>
              </div>
            </div>

            {/* Simulated Barcode & Security Strip */}
            <div className="bg-slate-50 px-5 py-3 border-t border-slate-200 flex flex-col items-center gap-1">
              {/* Barcode Graphic */}
              <div className="w-48 h-6 flex items-center justify-between gap-[2px] opacity-80">
                {[4, 2, 6, 3, 2, 5, 2, 4, 3, 2, 7, 3, 2, 4, 2, 5, 3, 2, 4, 2, 6, 2, 3, 4, 2, 5, 2, 4, 3].map((h, i) => (
                  <div 
                    key={i} 
                    className="bg-slate-800 flex-1 rounded-sm"
                    style={{ height: `${12 + (h * 2)}px` }}
                  />
                ))}
              </div>
              <p className="text-[9px] text-slate-500 font-mono tracking-widest uppercase">
                SECURITY AUTHENTICATED • ORDERVERIFY GATEWAY
              </p>
            </div>

            {/* Footer ya Risiti */}
            <div className="bg-slate-100 py-2.5 px-4 border-t border-slate-200 flex items-center justify-center text-xs">
              <span className="text-[11px] text-slate-600 font-medium">
                Hati Rasmi ya Kielektroniki • Orderverify LMT
              </span>
            </div>
          </motion.div>

          {/* Batani ya Kuwezesha Account */}
          <div className="w-full mt-3 space-y-2">
            <AnimatePresence>
              {showActivateBtn && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95, y: 10 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95, y: 10 }}
                  transition={{ duration: 0.3 }}
                >
                  <button 
                    type="button"
                    onClick={() => alert("KUWEZESHA ACCOUNT YAKO WASILIANA NA ALIE KUJUZA FURSA HII ILI AKUPE PROMO CODE AU LINK YA KUJISAJILI")}
                    className="w-full bg-gradient-to-r from-[#1D4ED8] via-[#2563EB] to-[#1E40AF] hover:brightness-110 active:scale-95 text-white font-black py-4 rounded-2xl transition-all text-xs sm:text-sm uppercase tracking-wider flex items-center justify-center gap-2 shadow-xl shadow-blue-600/30 cursor-pointer"
                  >
                    <span>WEZESHA AKAUNTI YAKO SASA</span>
                    <ArrowRight className="w-5 h-5 stroke-[3]" />
                  </button>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Batani ya Kurudi Nyuma */}
            <button 
              type="button"
              onClick={onClose}
              className="w-full bg-white hover:bg-slate-100 text-slate-700 font-bold py-3 rounded-2xl transition-all text-xs uppercase tracking-wider border border-slate-300 cursor-pointer flex items-center justify-center gap-1.5 shadow-sm"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>RUDI NYUMA</span>
            </button>
          </div>
        </div>
      </div>
    </AnimatePresence>
  );
}
