import React from 'react';
import { Branch } from '../types';
import { BRANCHES } from '../data/mockData';

interface BranchModalProps {
  isOpen: boolean;
  selectedBranchId: string;
  onSelect: (branch: Branch) => void;
  onClose: () => void;
}

export const BranchModal: React.FC<BranchModalProps> = ({
  isOpen,
  selectedBranchId,
  onSelect,
  onClose,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-[#110604]/40 backdrop-blur-xs flex items-end justify-center animate-in fade-in duration-200">
      <div
        className="fixed inset-0"
        onClick={onClose}
        aria-hidden="true"
      />
      <div className="relative w-full max-w-md bg-[#fdf9f3] rounded-t-[2rem] p-5 shadow-2xl flex flex-col gap-4 max-h-[85vh] overflow-y-auto z-10 animate-in slide-in-from-bottom duration-300">
        <div className="w-12 h-1.5 bg-surface-container-highest rounded-full mx-auto" />

        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-bold text-on-surface">Pilih Cabang Kopi Karsa</h3>
            <p className="text-xs text-on-surface-variant">
              5 cabang terdekat dari lokasimu saat ini
            </p>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-surface-container flex items-center justify-center text-on-surface-variant hover:text-on-surface transition-colors"
          >
            <span className="material-symbols-outlined text-[18px]">close</span>
          </button>
        </div>

        {/* Outlets List */}
        <div className="flex flex-col gap-2.5 pt-1">
          {BRANCHES.map((b) => {
            const isCurrent = b.id === selectedBranchId;
            return (
              <div
                key={b.id}
                onClick={() => {
                  onSelect(b);
                  onClose();
                }}
                className={`p-3.5 rounded-xl shadow-xs flex items-center justify-between cursor-pointer transition-all ${
                  isCurrent
                    ? 'bg-surface-container-lowest ring-1 ring-secondary/30'
                    : 'bg-surface-container hover:bg-surface-container-high'
                }`}
              >
                <div className="flex flex-col min-w-0 pr-2">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-sm font-bold text-on-surface">{b.name}</span>
                    {isCurrent && (
                      <span className="text-[10px] px-2 py-0.5 rounded-full bg-secondary-fixed text-on-secondary-fixed font-bold">
                        Terpilih
                      </span>
                    )}
                  </div>
                  <span className="text-xs text-on-surface-variant mt-0.5 truncate">
                    {b.address} • {b.distance}
                  </span>
                  <span className="text-[11px] text-emerald-700 mt-1 font-semibold flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 inline-block" />
                    Buka • Tutup {b.hours.split('-')[1]?.trim() || '23:00'}
                  </span>
                </div>

                {isCurrent ? (
                  <span className="material-symbols-outlined text-secondary text-[24px] shrink-0">
                    check_circle
                  </span>
                ) : (
                  <span className="text-xs text-on-surface-variant font-bold shrink-0 hover:text-secondary">
                    Pilih
                  </span>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
