import { useMemo, useRef, useState } from 'react';
import { ChevronDown, SlidersHorizontal, X } from 'lucide-react';
import {
  CATEGORY_META,
  CategorySlug,
  formatINR,
  getProductsByCategory,
} from '../data/catalog';
import { ProductCard } from '../components/ProductCard';
import { closeDialogSmoothly } from '../lib/transitions';

interface CategoryPageProps {
  category: CategorySlug;
}

type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'name-asc';

export function CategoryPage({ category }: CategoryPageProps) {
  const meta = CATEGORY_META[category];
  const baseProducts = useMemo(() => getProductsByCategory(category), [category]);

  const [activeChip, setActiveChip] = useState<string>('All');
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [maxPrice, setMaxPrice] = useState<number>(3000);
  const [onlyBestSellers, setOnlyBestSellers] = useState(false);

  const filterDialogRef = useRef<HTMLDialogElement>(null);

  const filtered = useMemo(() => {
    let list = [...baseProducts];
    if (activeChip !== 'All') {
      list = list.filter((p) => p.subType === activeChip);
    }
    list = list.filter((p) => p.price <= maxPrice);
    if (onlyBestSellers) {
      list = list.filter((p) => p.isBestSeller);
    }

    if (sortBy === 'price-asc') list.sort((a, b) => a.price - b.price);
    if (sortBy === 'price-desc') list.sort((a, b) => b.price - a.price);
    if (sortBy === 'name-asc') list.sort((a, b) => a.name.localeCompare(b.name));
    return list;
  }, [activeChip, baseProducts, maxPrice, onlyBestSellers, sortBy]);

  return (
    <main className="plp">
      <div className="container">
        <div className="plp__header">
          <h1 className="plp__title" tabIndex={-1}>
            {meta.title}
          </h1>
          <p className="plp__count tabular">
            {filtered.length} {filtered.length === 1 ? 'item' : 'items'}
          </p>
        </div>

        {/* Filter Chips */}
        <div className="plp__chips" role="group" aria-label="Filter by product type">
          {meta.chips.map((chip) => {
            const active = activeChip === chip;
            return (
              <button
                key={chip}
                type="button"
                className={`chip ${active ? 'chip--active' : ''}`}
                aria-pressed={active}
                onClick={() => setActiveChip(chip)}
              >
                {chip}
              </button>
            );
          })}
        </div>

        {/* Toolbar: Filter + Sort */}
        <div className="plp__toolbar">
          <button
            type="button"
            className="plp__filter-btn"
            onClick={() => filterDialogRef.current?.showModal()}
          >
            <SlidersHorizontal size={17} strokeWidth={1.85} aria-hidden="true" />
            <span>Filter</span>
          </button>

          <label className="plp__sort-wrap">
            <span className="visually-hidden">Sort products</span>
            <select
              className="plp__sort-select"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
            >
              <option value="featured">Sort by</option>
              <option value="price-asc">Price: Low to high</option>
              <option value="price-desc">Price: High to low</option>
              <option value="name-asc">Name: A to Z</option>
            </select>
            <ChevronDown
              size={16}
              strokeWidth={2}
              style={{ position: 'absolute', insetInlineEnd: 0, pointerEvents: 'none' }}
              aria-hidden="true"
            />
          </label>
        </div>

        {/* Product Grid */}
        {filtered.length === 0 ? (
          <div style={{ paddingBlock: 48, textAlign: 'center' }}>
            <p style={{ fontSize: 15, color: '#666', marginBlockEnd: 14 }}>
              {meta.emptyHint}
            </p>
            <button
              type="button"
              className="chip chip--active"
              onClick={() => {
                setActiveChip('All');
                setMaxPrice(3000);
                setOnlyBestSellers(false);
              }}
            >
              Reset filters
            </button>
          </div>
        ) : (
          <div
            className="product-grid"
            key={`${category}-${activeChip}-${sortBy}-${onlyBestSellers}`}
          >
            {filtered.map((product, idx) => (
              <ProductCard
                key={product.id}
                product={product}
                variant="grid"
                showQuickAdd={false}
                index={idx}
                className="plp-stagger-item"
              />
            ))}
          </div>
        )}
      </div>

      {/* Filter Dialog */}
      <dialog
        ref={filterDialogRef}
        className="sheet-dialog"
        aria-labelledby="filter-dialog-title"
        onCancel={(e) => {
          e.preventDefault();
          void closeDialogSmoothly(filterDialogRef.current);
        }}
        onClick={(e) => {
          if (e.target === filterDialogRef.current)
            void closeDialogSmoothly(filterDialogRef.current);
        }}
      >
        <div className="sheet-dialog__header">
          <h2 id="filter-dialog-title" className="sheet-dialog__title">
            Filter
          </h2>
          <button
            type="button"
            className="icon-btn"
            aria-label="Close filters"
            onClick={() => void closeDialogSmoothly(filterDialogRef.current)}
          >
            <X size={20} />
          </button>
        </div>

        <div
          className="sheet-dialog__body"
          style={{ display: 'flex', flexDirection: 'column', gap: 20 }}
        >
          <div>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                marginBlockEnd: 8,
                fontSize: 14,
                fontWeight: 700,
              }}
            >
              <label htmlFor="price-range">Max price</label>
              <span className="tabular">{formatINR(maxPrice)}</span>
            </div>
            <input
              id="price-range"
              type="range"
              min={300}
              max={3000}
              step={100}
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              style={{ inlineSize: '100%', accentColor: '#fd5202' }}
            />
            <div
              className="tabular"
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                fontSize: 12,
                color: '#666',
              }}
            >
              <span>₹300</span>
              <span>₹3,000</span>
            </div>
          </div>

          <label
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 10,
              fontSize: 14,
              fontWeight: 600,
              cursor: 'pointer',
            }}
          >
            <input
              type="checkbox"
              checked={onlyBestSellers}
              onChange={(e) => setOnlyBestSellers(e.target.checked)}
              style={{ inlineSize: 17, blockSize: 17, accentColor: '#0a0a0a' }}
            />
            <span>Best sellers only</span>
          </label>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: 10,
              marginBlockStart: 6,
            }}
          >
            <button
              type="button"
              className="chip"
              onClick={() => {
                setActiveChip('All');
                setMaxPrice(3000);
                setOnlyBestSellers(false);
              }}
            >
              Clear all
            </button>
            <button
              type="button"
              className="chip chip--active"
              onClick={() => void closeDialogSmoothly(filterDialogRef.current)}
            >
              Show {filtered.length}
            </button>
          </div>
        </div>
      </dialog>
    </main>
  );
}
