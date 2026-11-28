import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  X, History, FileText, ChevronRight, Clock, AlertCircle, 
  Smartphone, Hash, ChevronLeft, CreditCard
} from 'lucide-react';
import { WithdrawalTransaction } from '../types/withdrawal';

interface WithdrawHistoryModalProps {
  isOpen: boolean;
  onClose: () => void;
  transactions: WithdrawalTransaction[];
  onViewReceipt: (txn: WithdrawalTransaction) => void;
  onNewWithdraw?: () => void;
}

export function WithdrawHistoryModal({
  isOpen,
  onClose,
  transactions,
  onViewReceipt,
  onNewWithdraw
}: WithdrawHistoryModalProps) {
  if (!isOpen) return null;

  const getNetworkStyle = (network: string) => {
    switch (network.toLowerCase()) {
      case 'mpesa':
        return { name: 'M-Pesa', bg: 'bg-[#E3000F]/15 border-[#E3000F]/40 text-[#E3000F]' };
      case 'tigo':
        return { name: 'Tigo Pesa', bg: 'bg-[#003B71]/20 border-[#003B71]/50 text-[#4A90E2]' };
      case 'airtel':
        return { name: 'Airtel Money', bg: 'bg-[#FF0000]/15 border-[#FF0000]/40 text-[#FF4D4D]' };
      case 'halopesa':
        return { name: 'HaloPesa', bg: 'bg-[#F8981D]/15 border-[#F8981D]/40 text-[#F8981D]' };
      default:
        return { name: network.toUpperCase(), bg: 'bg-emerald-500/15 border-emerald-500/40 text-emerald-400' };
    }
  };

  const pendingCount = transactions.filter(t => t.status.toLowerCase() === 'pending').length;

  return (
    <AnimatePresence>
      <div 
        onClick={onClose}
        className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-900/70 backdrop-blur-md overflow-y-auto"
      >
        <motion.div 
          onClick={(e) => e.stopPropagation()}
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 15 }}
          className="bg-white border border-slate-200 rounded-3xl p-5 sm:p-6 max-w-sm sm:max-w-md w-full shadow-2xl relative my-auto max-h-[90vh] flex flex-col"
        >
          {/* Header */}
          <div className="flex items-start justify-between pb-4 border-b border-slate-200">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-blue-50 border border-blue-200 flex items-center justify-center text-[#1D4ED8] shrink-0">
                <History className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-slate-900 font-black text-base uppercase tracking-wide">
                  Kumbukumbu ya Miamala
                </h3>
                <p className="text-[11px] text-slate-500">
                  {transactions.length === 0 
                    ? 'Huna muamala wowote' 
                    : `${transactions.length} ${transactions.length === 1 ? 'muamala umehifadhiwa' : 'miamala imehifadhiwa'}`}
                </p>
              </div>
            </div>

            <button 
              type="button"
              onClick={onClose}
              className="text-slate-500 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 rounded-full p-1.5 transition-colors cursor-pointer"
              aria-label="Funga"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Pending Status Summary Tag */}
          {pendingCount > 0 && (
            <div className="mt-3 bg-amber-50 border border-amber-200 rounded-xl px-3 py-2 flex items-center justify-between text-xs">
              <div className="flex items-center gap-2 text-amber-800 font-bold">
                <span className="w-2 h-2 rounded-full bg-amber-500 animate-ping" />
                <span>Miamala Iliyo Pending:</span>
              </div>
              <span className="font-mono font-black text-amber-900 bg-amber-200/70 px-2 py-0.5 rounded-full text-[11px]">
                {pendingCount} PENDING
              </span>
            </div>
          )}

          {/* List ya Miamala */}
          <div className="my-3 overflow-y-auto space-y-2.5 max-h-[50vh] pr-1">
            {transactions.length === 0 ? (
              <div className="text-center py-10 px-4 bg-slate-50 border border-slate-200 rounded-2xl space-y-3">
                <div className="w-12 h-12 rounded-full bg-blue-50 flex items-center justify-center mx-auto text-[#1D4ED8]">
                  <CreditCard className="w-6 h-6" />
                </div>
                <h4 className="text-slate-900 font-bold text-xs">Bado Huna Muamala</h4>
                <p className="text-[11px] text-slate-500 leading-relaxed max-w-xs mx-auto">
                  Miamala yote utakayoomba kutoa fedha itaonekana hapa moja kwa moja ikiwa na risiti zake rasmi.
                </p>
              </div>
            ) : (
              transactions.map((txn) => {
                const netStyle = getNetworkStyle(txn.network);
                return (
                  <div
                    key={txn.id}
                    className="bg-slate-50 hover:bg-blue-50/40 border border-slate-200 hover:border-blue-300 rounded-2xl p-3.5 transition-all space-y-2.5 text-left"
                  >
                    {/* Top Row: Network & Status */}
                    <div className="flex items-center justify-between">
                      <span className={`px-2 py-0.5 rounded-md text-[10px] font-black border uppercase ${netStyle.bg}`}>
                        {txn.networkName || netStyle.name}
                      </span>
                      <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-amber-100 border border-amber-300 text-amber-800 text-[10px] font-black uppercase">
                        <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
                        PENDING
                      </span>
                    </div>

                    {/* Middle Row: Amount & Phone */}
                    <div className="flex items-baseline justify-between">
                      <div>
                        <span className="text-[10px] text-slate-500 block uppercase">Kiasi</span>
                        <div className="text-base sm:text-lg font-black text-slate-900 font-mono">
                          TZS {txn.amount.toLocaleString()}
                        </div>
                      </div>
                      <div className="text-right">
                        <span className="text-[10px] text-slate-500 block uppercase">Namba ya Simu</span>
                        <span className="text-xs font-mono font-bold text-slate-700">
                          {txn.phoneNumber}
                        </span>
                      </div>
                    </div>

                    {/* Bottom Row: Code, Date & Tazama Risiti Button */}
                    <div className="pt-2 border-t border-slate-200 flex items-center justify-between text-[11px]">
                      <div className="text-slate-600 font-mono text-[10px]">
                        <div>{txn.id}</div>
                        <div className="text-slate-400">{txn.formattedDate}</div>
                      </div>

                      <button 
                        type="button"
                        onClick={() => onViewReceipt(txn)}
                        className="bg-blue-50 hover:bg-[#1D4ED8] text-[#1D4ED8] hover:text-white font-bold px-3 py-1.5 rounded-xl border border-blue-200 transition-all flex items-center gap-1 cursor-pointer text-xs"
                      >
                        <FileText className="w-3.5 h-3.5" />
                        <span>Tazama Risiti</span>
                        <ChevronRight className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                );
              })
            )}
          </div>

          {/* Footer Buttons */}
          <div className="pt-2 space-y-2">
            {onNewWithdraw && (
              <button 
                type="button"
                onClick={() => {
                  onClose();
                  onNewWithdraw();
                }}
                className="w-full bg-gradient-to-r from-[#1D4ED8] via-[#2563EB] to-[#1E40AF] text-white font-black py-3 rounded-2xl hover:brightness-110 active:scale-95 transition-all text-xs uppercase tracking-wider flex items-center justify-center gap-1.5 cursor-pointer shadow-lg shadow-blue-600/25"
              >
                <CreditCard className="w-4 h-4" />
                <span>TOA PESA TENA</span>
              </button>
            )}

            <button 
              type="button"
              onClick={onClose}
              className="w-full bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold py-2.5 rounded-2xl transition-all text-xs uppercase tracking-wider border border-slate-200 cursor-pointer flex items-center justify-center gap-1"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>RUDI NYUMA</span>
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
