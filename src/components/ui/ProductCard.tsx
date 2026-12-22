import { ArrowRight, Heart } from 'lucide-react';
import { useRef, useState } from 'react';
import { ACCENT_TINT } from '../../content/site';
import type { Product } from '../../content/types';
import { useStore } from '../../hooks/useStore';
import { formatINR } from '../../lib/format';
import { Cup } from '../packaging/Cup';
import { Pouch } from '../packaging/Pouch';

interface ProductCardProps {
  product: Product;
  overlapTop?: boolean;
  className?: string;
}

export function ProductCard({
  product,
  overlapTop = true,
  className = '',
}: ProductCardProps) {
  const { isFavorite, toggleFavorite, addToOrder, openProductDrawer } = useStore();
  const [heartPop, setHeartPop] = useState(false);
  const addBtnRef = useRef<HTMLButtonElement | null>(null);

  const fav = isFavorite(product.id);
  const cardBg = ACCENT_TINT[product.accent];

  const handleHeart = (e: React.MouseEvent) => {
    e.stopPropagation();
    toggleFavorite(product.id);
    setHeartPop(true);
    window.setTimeout(() => setHeartPop(false), 320);
  };

  const handleAdd = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    addToOrder(product, { sourceEl: e.currentTarget });
  };

  const handleOpen = (e: React.MouseEvent<HTMLElement>) => {
    openProductDrawer(product, e.currentTarget);
  };

  return (
    <article
      className={`group relative flex flex-col h-full ${overlapTop ? 'pt-14' : ''} ${className}`}
    >
      {/* Soft tinted card surface with 12px radius and no shadow at rest */}
      <div
        className="relative flex flex-col flex-1 rounded-[12px] px-5 pb-5 pt-4 transition-colors duration-200"
        style={{ backgroundColor: cardBg }}
      >
        {/* Visual container (stands taller & overlaps top edge for pouches/cups) */}
        <button
          type="button"
          onClick={handleOpen}
          aria-label={`Customize ${product.name}`}
          className={`relative mx-auto flex w-full cursor-pointer items-end justify-center focus-visible:outline-2 focus-visible:outline-caramel focus-visible:outline-offset-2 rounded-lg ${
            overlapTop ? '-mt-20 mb-3 h-[212px]' : 'mb-4 h-[196px]'
          }`}
        >
          <div className="transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-3 group-hover:rotate-[3deg] motion-reduce:transform-none flex items-end justify-center w-full h-full">
            {product.packaging === 'pouch' && (
              <Pouch
                accent={product.accent}
                productName={product.name}
                label={product.roast ? `${product.roast} roast` : product.category}
                origin={product.origin ?? 'Small batch'}
                weight="250 g"
                motif={product.artworkMotif}
                imageUrl={product.imageUrl}
                imageAlt={product.imageAlt}
                className="h-[224px] w-auto transition-[filter] duration-300 group-hover:drop-shadow-[0_18px_20px_rgba(43,28,20,0.12)]"
              />
            )}
            {product.packaging === 'cup' && (
              <Cup
                accent={product.accent}
                productName={product.name}
                label={product.category === 'Cold' ? 'Chilled pour' : 'Fresh pour'}
                variant="compact"
                imageUrl={product.imageUrl}
                imageAlt={product.imageAlt}
                className="h-[214px] w-auto transition-[filter] duration-300 group-hover:drop-shadow-[0_18px_20px_rgba(43,28,20,0.12)]"
              />
            )}
            {product.packaging === 'photo' && (
              <div className="w-full h-full rounded-[10px] bg-white/75 border border-espresso/8 p-5 flex flex-col items-center justify-center text-center">
                <p className="text-[12px] tracking-[0.12em] uppercase text-caramel font-medium">
                  Baked daily
                </p>
                <p className="mt-2 font-script text-[1.8rem] text-espresso leading-tight">
                  {product.name.split(' ').slice(0, 2).join(' ')}
                </p>
                <p className="mt-2 text-[0.8rem] text-muted leading-snug max-w-[18ch]">
                  {product.tastingNotes.slice(0, 2).join(' · ')}
                </p>
              </div>
            )}
          </div>
        </button>

        {/* Quiet unboxed metadata line */}
        <div className="text-center">
          <p className="text-[0.8rem] text-muted tracking-[0.04em]">
            {product.category}
            {product.origin ? ` · ${product.origin}` : ''}
          </p>
          <h3 className="mt-1 text-[1.05rem] font-medium text-espresso leading-snug">
            <button
              type="button"
              onClick={handleOpen}
              className="cursor-pointer hover:text-caramel transition-colors focus-visible:outline-2 focus-visible:outline-caramel focus-visible:outline-offset-2 rounded"
            >
              {product.name}
            </button>
          </h3>
        </div>

        {/* Price and origin hairline row */}
        <div className="mt-3 flex items-center justify-between border-t border-espresso/10 pt-3 text-[0.875rem]">
          <span className="text-muted text-[0.8rem]">
            {product.unitLabel ?? 'Standard'}
          </span>
          <span className="font-medium text-espresso tabular-nums">
            {formatINR(product.basePrice)}
          </span>
        </div>

        {/* Action row: Add to order pill + heart button */}
        <div className="mt-auto pt-4 flex items-center gap-2.5">
          <button
            ref={addBtnRef}
            type="button"
            onClick={handleAdd}
            className="group/btn flex-1 h-11 rounded-full bg-white text-espresso text-[0.85rem] font-medium border border-espresso/10 hover:bg-caramel hover:text-white hover:border-caramel transition-colors duration-200 inline-flex items-center justify-center gap-1.5 cursor-pointer whitespace-nowrap px-4"
          >
            <span>Add to order</span>
            <ArrowRight
              className="h-3.5 w-3.5 transition-transform duration-200 group-hover/btn:translate-x-0.5"
              strokeWidth={1.75}
              aria-hidden="true"
            />
          </button>

          <button
            type="button"
            onClick={handleHeart}
            aria-label={fav ? `Remove ${product.name} from favorites` : `Save ${product.name} to favorites`}
            aria-pressed={fav}
            className={`h-11 w-11 shrink-0 rounded-full bg-white border border-espresso/10 inline-flex items-center justify-center cursor-pointer transition-colors duration-200 hover:border-caramel ${
              fav ? 'text-caramel' : 'text-espresso/75 hover:text-caramel'
            } ${heartPop ? 'animate-heart-pop' : ''}`}
          >
            <Heart
              className="h-[18px] w-[18px]"
              strokeWidth={1.75}
              fill={fav ? 'currentColor' : 'none'}
              aria-hidden="true"
            />
          </button>
        </div>
      </div>
    </article>
  );
}
