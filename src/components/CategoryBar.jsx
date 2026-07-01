/**
 * CategoryBar — scrollable kategori bergaya ShopeeFood.
 * Setiap kategori ditampilkan sebagai ikon emoji + label.
 */
export const CATEGORY_LIST = [
  { key: 'Semua',   label: 'Semua',    emoji: '🍽️' },
  { key: 'Nasi',    label: 'Nasi',     emoji: '🍚' },
  { key: 'Mie',     label: 'Mie',      emoji: '🍜' },
  { key: 'Ayam',    label: 'Ayam',     emoji: '🍗' },
  { key: 'Seafood', label: 'Seafood',  emoji: '🦐' },
  { key: 'Bakso',   label: 'Bakso',    emoji: '🥣' },
  { key: 'Soto',    label: 'Soto',     emoji: '🍲' },
  { key: 'Minuman', label: 'Minuman',  emoji: '🧋' },
  { key: 'Dessert', label: 'Dessert',  emoji: '🍮' },
  { key: 'Pedas',   label: 'Pedas',    emoji: '🌶️' },
];

export default function CategoryBar({ active, onSelect }) {
  return (
    <div className="flex gap-3 overflow-x-auto no-scrollbar py-1">
      {CATEGORY_LIST.map((cat) => {
        const isActive = active === cat.key;
        return (
          <button
            key={cat.key}
            onClick={() => onSelect(cat.key)}
            className={`flex flex-col items-center gap-1 shrink-0 transition-all duration-200 ${
              isActive ? 'opacity-100 scale-105' : 'opacity-75 hover:opacity-100'
            }`}
          >
            <span className={`w-14 h-14 flex items-center justify-center rounded-2xl text-2xl transition-all duration-200 shadow-sm ${
              isActive
                ? 'bg-brand-500 shadow-brand-500/30 shadow-md'
                : 'bg-white border border-gray-100 hover:border-brand-200'
            }`}>
              {cat.emoji}
            </span>
            <span className={`text-xs font-semibold transition ${isActive ? 'text-brand-600' : 'text-gray-600'}`}>
              {cat.label}
            </span>
          </button>
        );
      })}
    </div>
  );
}
