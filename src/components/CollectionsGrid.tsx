import {ArrowRight} from 'lucide-react';
import {PRODUCT_SPOTLIGHTS} from '../data/lorealCatalog';
import type {BeautyCategory, ProductSpotlight} from '../types/chat';
import {SmartImage} from './SmartImage';

interface CollectionsGridProps {
  activeCategory: BeautyCategory;
  onCategoryChange: (cat: BeautyCategory) => void;
  onAskAboutProduct: (product: ProductSpotlight) => void;
}

export function CollectionsGrid({
  activeCategory,
  onCategoryChange,
  onAskAboutProduct,
}: CollectionsGridProps) {
  const visibleItems =
    activeCategory === 'All'
      ? PRODUCT_SPOTLIGHTS
      : PRODUCT_SPOTLIGHTS.filter((item) => item.category === activeCategory);

  return (
    <section
      id="collections"
      aria-labelledby="collections-heading"
      className="max-w-6xl mx-auto px-6 py-16 border-t border-[#E4DFD5]"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
        <div>
          <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#B5945B] mb-2">
            Signature Portfolio
          </p>
          <h2
            id="collections-heading"
            className="font-display text-3xl md:text-4xl font-semibold text-[#0A0A0A]"
          >
            Explore L’Oréal Collections
          </h2>
        </div>

        {activeCategory !== 'All' && (
          <button
            type="button"
            onClick={() => onCategoryChange('All')}
            className="text-sm font-medium text-[#0A0A0A] underline underline-offset-4 decoration-[#B5945B] hover:text-[#B5945B] transition-colors self-start md:self-auto cursor-pointer whitespace-nowrap shrink-0"
          >
            View All Four Pillars
          </button>
        )}
      </div>

      <div
        className={`grid grid-cols-1 sm:grid-cols-2 ${
          visibleItems.length >= 4 ? 'lg:grid-cols-4' : 'lg:grid-cols-3'
        } gap-6`}
      >
        {visibleItems.map((product) => (
          <article
            key={product.id}
            className="bg-white border border-[#E4DFD5] rounded-xl overflow-hidden flex flex-col transition-transform duration-200 hover:-translate-y-0.5"
          >
            <div className="aspect-[4/3] bg-[#F2EFE9] overflow-hidden">
              <SmartImage
                src={product.image}
                alt={product.imageAlt}
                fallbackTitle={product.name}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="p-5 flex-1 flex flex-col justify-between gap-4">
              <div>
                <div className="flex items-center gap-2 text-xs text-[#5A5650]">
                  <span className="font-medium text-[#B5945B]">{product.category}</span>
                  <span aria-hidden="true">·</span>
                  <span className="truncate">{product.line}</span>
                </div>

                <h3 className="mt-2 font-display text-xl font-semibold text-[#0A0A0A] leading-snug">
                  {product.name}
                </h3>

                <p className="mt-1 text-xs font-medium text-[#5A5650]">
                  {product.keyActive}
                </p>

                <p className="mt-2.5 text-sm text-[#4A4640] leading-relaxed">
                  {product.description}
                </p>
              </div>

              <button
                type="button"
                onClick={() => onAskAboutProduct(product)}
                className="w-full py-2.5 px-4 text-xs font-medium bg-[#FAF9F6] border border-[#E4DFD5] text-[#0A0A0A] rounded-md hover:bg-[#0A0A0A] hover:text-[#FAF9F6] hover:border-[#0A0A0A] transition-colors flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#B5945B]"
              >
                <span>Ask Advisor</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
