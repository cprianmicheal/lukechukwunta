import React, { useState } from 'react';
import {
  Coins,
  Plus,
  Trash2,
  Eye,
  EyeOff,
  Check,
  Tag
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { CmsPriceItem } from '../../types';

const CATEGORIES: CmsPriceItem['category'][] = [
  'Seedlings',
  'Fertilizers',
  'Publishing Packages',
  'Creative & Digital Services',
  'Discounts & Promos'
];

export const PricingManagerTab: React.FC = () => {
  const {
    cmsPrices,
    addCmsPrice,
    updateCmsPrice,
    deleteCmsPrice,
    cmsDraft,
    updateCmsDraft,
    bankDetails,
    updateBankDetails
  } = useApp();

  const [filterCat, setFilterCat] = useState<string>('All');
  const [savedMsg, setSavedMsg] = useState<string | null>(null);
  const [showAdd, setShowAdd] = useState(false);

  const [newLabel, setNewLabel] = useState('');
  const [newCategory, setNewCategory] = useState<CmsPriceItem['category']>('Discounts & Promos');
  const [newAmount, setNewAmount] = useState('');
  const [newOriginal, setNewOriginal] = useState('');
  const [newPromo, setNewPromo] = useState('');
  const [newUnit, setNewUnit] = useState('/ package');
  const [newDesc, setNewDesc] = useState('');

  const [bankForm, setBankForm] = useState(bankDetails);

  const notify = (msg: string) => {
    setSavedMsg(msg);
    setTimeout(() => setSavedMsg(null), 2600);
  };

  const filtered = cmsPrices.filter((p) => filterCat === 'All' || p.category === filterCat);

  const handleAddPrice = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newLabel.trim()) return;
    addCmsPrice({
      key: `custom_${Date.now()}`,
      label: newLabel.trim(),
      category: newCategory,
      amount: newAmount.trim() === '' ? null : Number(newAmount),
      originalAmount: newOriginal.trim() === '' ? null : Number(newOriginal),
      promoBadge: newPromo.trim() || undefined,
      unitLabel: newUnit.trim() || '/ unit',
      description: newDesc.trim() || 'Configurable service or product tier',
      visible: true
    });
    setNewLabel('');
    setNewAmount('');
    setNewOriginal('');
    setNewPromo('');
    setNewDesc('');
    setShowAdd(false);
    notify('Added new pricing tier globally');
  };

  const currency = cmsDraft.currencySymbol || '₦';

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="typo-h3 text-slate-900">Global Price &amp; Financial Management</h2>
          <p className="typo-secondary text-slate-600 mt-1">
            Any price edited here updates seedlings, fertilizers, hero cards, store pages, and bank transfer modals automatically.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setShowAdd(!showAdd)}
          className="px-4 py-2.5 rounded-xl bg-[#005930] hover:bg-emerald-900 text-white typo-btn flex items-center gap-2 cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>Add New Price Tier</span>
        </button>
      </div>

      {savedMsg && (
        <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 typo-secondary font-medium flex items-center gap-2">
          <Check className="w-4 h-4 text-emerald-600" />
          <span>{savedMsg}</span>
        </div>
      )}

      {/* Global Currency + Bank Checkout Details */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-4 bg-white rounded-2xl border border-slate-200 p-5 space-y-3">
          <div className="flex items-center gap-2">
            <Coins className="w-4 h-4 text-[#005930]" />
            <h3 className="typo-card-title text-slate-900">Display Currency</h3>
          </div>
          <p className="typo-caption text-slate-500">
            Sets the global currency symbol displayed across prices and checkout summaries.
          </p>
          <select
            value={currency}
            onChange={(e) => {
              const sym = e.target.value;
              updateCmsDraft((prev) => ({ ...prev, currencySymbol: sym }));
              notify(`Updated display currency to ${sym}`);
            }}
            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-slate-50 text-slate-900 typo-label"
          >
            <option value="₦">Nigerian Naira (₦)</option>
            <option value="$">US Dollar ($)</option>
            <option value="£">British Pound (£)</option>
            <option value="€">Euro (€)</option>
          </select>
        </div>

        <div className="lg:col-span-8 bg-white rounded-2xl border border-slate-200 p-5 space-y-3">
          <h3 className="typo-card-title text-slate-900">Checkout Bank Account &amp; WhatsApp Order Desk</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            <div>
              <label className="typo-caption text-slate-600 block mb-1">Bank Name</label>
              <input
                type="text"
                value={bankForm.bankName}
                onChange={(e) => setBankForm({ ...bankForm, bankName: e.target.value })}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 text-slate-900 typo-secondary"
              />
            </div>
            <div>
              <label className="typo-caption text-slate-600 block mb-1">Account Number</label>
              <input
                type="text"
                value={bankForm.accountNumber}
                onChange={(e) => setBankForm({ ...bankForm, accountNumber: e.target.value })}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 text-slate-900 typo-secondary tabular-nums"
              />
            </div>
            <div>
              <label className="typo-caption text-slate-600 block mb-1">Account Name</label>
              <input
                type="text"
                value={bankForm.accountName}
                onChange={(e) => setBankForm({ ...bankForm, accountName: e.target.value })}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 text-slate-900 typo-secondary"
              />
            </div>
            <div>
              <label className="typo-caption text-slate-600 block mb-1">WhatsApp Order Number</label>
              <input
                type="text"
                value={bankForm.whatsappNumber}
                onChange={(e) => setBankForm({ ...bankForm, whatsappNumber: e.target.value })}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 text-slate-900 typo-secondary tabular-nums"
              />
            </div>
          </div>
          <div className="flex justify-end">
            <button
              type="button"
              onClick={() => {
                updateBankDetails(bankForm);
                notify('Updated checkout bank & WhatsApp order details globally');
              }}
              className="px-4 py-2 rounded-xl bg-[#005930] hover:bg-emerald-900 text-white typo-btn cursor-pointer"
            >
              Save Bank &amp; WhatsApp Info
            </button>
          </div>
        </div>
      </div>

      {/* Add New Price Form */}
      {showAdd && (
        <form onSubmit={handleAddPrice} className="bg-emerald-50/70 border border-emerald-200 rounded-2xl p-5 space-y-4">
          <h4 className="typo-card-title text-slate-900">Create New Price / Service Tier</h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            <input
              type="text"
              required
              value={newLabel}
              onChange={(e) => setNewLabel(e.target.value)}
              placeholder="Item / Package Name"
              className="px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white typo-secondary text-slate-900"
            />
            <select
              value={newCategory}
              onChange={(e) => setNewCategory(e.target.value as CmsPriceItem['category'])}
              className="px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white typo-secondary text-slate-900"
            >
              {CATEGORIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
            <input
              type="number"
              value={newAmount}
              onChange={(e) => setNewAmount(e.target.value)}
              placeholder="Current Price (blank = Enquiry Only)"
              className="px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white typo-secondary text-slate-900"
            />
            <input
              type="number"
              value={newOriginal}
              onChange={(e) => setNewOriginal(e.target.value)}
              placeholder="Original Price (optional promo)"
              className="px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white typo-secondary text-slate-900"
            />
            <input
              type="text"
              value={newPromo}
              onChange={(e) => setNewPromo(e.target.value)}
              placeholder="Promo Label (e.g. Save 20%)"
              className="px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white typo-secondary text-slate-900"
            />
            <input
              type="text"
              value={newUnit}
              onChange={(e) => setNewUnit(e.target.value)}
              placeholder="Unit (e.g. / seedling, / 50kg bag)"
              className="px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white typo-secondary text-slate-900"
            />
          </div>
          <input
            type="text"
            value={newDesc}
            onChange={(e) => setNewDesc(e.target.value)}
            placeholder="Short pricing description shown on website..."
            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white typo-secondary text-slate-900"
          />
          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setShowAdd(false)}
              className="px-4 py-2 rounded-xl border border-slate-300 bg-white text-slate-700 typo-btn cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-xl bg-[#005930] text-white typo-btn cursor-pointer"
            >
              Save Price Tier
            </button>
          </div>
        </form>
      )}

      {/* Category Filter Tabs */}
      <div className="flex flex-wrap gap-2">
        {['All', ...CATEGORIES].map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setFilterCat(cat)}
            className={`px-3.5 py-1.5 rounded-xl typo-caption font-semibold border transition-all cursor-pointer ${
              filterCat === cat
                ? 'bg-[#005930] text-white border-[#005930]'
                : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Editable Price Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filtered.map((item) => (
          <div
            key={item.id}
            className={`bg-white rounded-2xl border p-5 space-y-3.5 transition-all ${
              item.visible ? 'border-slate-200' : 'border-slate-200 opacity-65 bg-slate-50'
            }`}
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="px-2 py-0.5 rounded bg-emerald-50 text-[#005930] text-[11px] font-semibold border border-emerald-200">
                    {item.category}
                  </span>
                  {item.promoBadge && (
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-amber-50 text-amber-800 text-[11px] font-semibold border border-amber-200">
                      <Tag className="w-3 h-3" /> {item.promoBadge}
                    </span>
                  )}
                </div>
                <input
                  type="text"
                  value={item.label}
                  onChange={(e) => updateCmsPrice({ ...item, label: e.target.value })}
                  className="mt-2 w-full typo-card-title text-slate-900 bg-transparent border-b border-transparent focus:border-[#005930] outline-none"
                />
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => updateCmsPrice({ ...item, visible: !item.visible })}
                  title={item.visible ? 'Hide price from public site' : 'Show price on public site'}
                  className={`p-2 rounded-lg border cursor-pointer ${
                    item.visible
                      ? 'border-emerald-200 bg-emerald-50 text-[#005930]'
                      : 'border-slate-200 bg-slate-100 text-slate-500'
                  }`}
                >
                  {item.visible ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
                </button>
                {!item.linkedTarget && (
                  <button
                    type="button"
                    onClick={() => {
                      deleteCmsPrice(item.id);
                      notify(`Deleted price item "${item.label}"`);
                    }}
                    className="p-2 rounded-lg border border-slate-200 hover:bg-red-50 text-red-600 cursor-pointer"
                    title="Delete price tier"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              <div>
                <label className="typo-caption text-slate-500 block mb-1">
                  Active Price ({currency})
                </label>
                <input
                  type="number"
                  value={item.amount === null ? '' : item.amount}
                  placeholder="No Price"
                  onChange={(e) =>
                    updateCmsPrice({
                      ...item,
                      amount: e.target.value === '' ? null : Number(e.target.value)
                    })
                  }
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 text-slate-900 typo-secondary tabular-nums font-bold"
                />
              </div>
              <div>
                <label className="typo-caption text-slate-500 block mb-1">
                  Old / Promo Compare ({currency})
                </label>
                <input
                  type="number"
                  value={item.originalAmount ?? ''}
                  placeholder="Optional"
                  onChange={(e) =>
                    updateCmsPrice({
                      ...item,
                      originalAmount: e.target.value === '' ? null : Number(e.target.value)
                    })
                  }
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 text-slate-700 typo-secondary tabular-nums"
                />
              </div>
              <div>
                <label className="typo-caption text-slate-500 block mb-1">Unit / Badge</label>
                <input
                  type="text"
                  value={item.unitLabel}
                  onChange={(e) => updateCmsPrice({ ...item, unitLabel: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 text-slate-700 typo-secondary"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <input
                type="text"
                value={item.description}
                onChange={(e) => updateCmsPrice({ ...item, description: e.target.value })}
                placeholder="Pricing description..."
                className="px-3 py-1.5 rounded-lg border border-slate-200 text-slate-600 typo-caption"
              />
              <input
                type="text"
                value={item.promoBadge || ''}
                onChange={(e) => updateCmsPrice({ ...item, promoBadge: e.target.value })}
                placeholder="Promo badge (e.g. Popular, Save 15%)"
                className="px-3 py-1.5 rounded-lg border border-slate-200 text-slate-600 typo-caption"
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
