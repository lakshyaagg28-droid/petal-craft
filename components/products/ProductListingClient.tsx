// components/products/ProductListingClient.tsx
'use client'

import { useState, useMemo, useEffect } from 'react'
import { ProductCard, Product } from './ProductCard'
import { Drawer } from 'vaul'
import { SlidersHorizontal, X, Grid, List, Search } from 'lucide-react'

interface Category {
  id: string
  name: string
  slug: string
}

interface ProductListingClientProps {
  initialProducts: Product[]
  categories: Category[]
  searchParams: {
    search?: string
    category?: string
    occasion?: string
  }
}

export function ProductListingClient({ initialProducts, categories, searchParams }: ProductListingClientProps) {
  // Filters State
  const [searchQuery, setSearchQuery] = useState(searchParams.search || '')
  const [selectedCategories, setSelectedCategories] = useState<string[]>(
    searchParams.category ? [searchParams.category] : []
  )
  const [selectedOccasions, setSelectedOccasions] = useState<string[]>(
    searchParams.occasion ? [searchParams.occasion] : []
  )
  const [selectedColors, setSelectedColors] = useState<string[]>([])
  const [priceRange, setPriceRange] = useState<string>('all')
  const [sortBy, setSortBy] = useState<string>('popular')
  const [filterDrawerOpen, setFilterDrawerOpen] = useState(false)

  // sync url queries if changed
  useEffect(() => {
    if (searchParams.search) setSearchQuery(searchParams.search)
    if (searchParams.category) setSelectedCategories([searchParams.category])
    if (searchParams.occasion) setSelectedOccasions([searchParams.occasion])
  }, [searchParams])

  const occasionsList = [
    { label: 'Birthday', slug: 'birthday' },
    { label: 'Anniversary', slug: 'anniversary' },
    { label: 'Valentine', slug: 'valentine' },
    { label: "Mother's Day", slug: 'mothers-day' }
  ]

  const colorsList = [
    { label: 'Red', hex: '#E11D48', name: 'Classic Red' },
    { label: 'Pink', hex: '#F472B6', name: 'Blush Pink' },
    { label: 'Lavender', hex: '#C084FC', name: 'Lilac Lavender' },
    { label: 'Yellow', hex: '#FBBF24', name: 'Sunny Yellow' },
    { label: 'White', hex: '#E5E7EB', name: 'Cream White' }
  ]

  // Filter & Sort Logic
  const filteredProducts = useMemo(() => {
    let result = [...initialProducts]

    // Search Query
    if (searchQuery) {
      const q = searchQuery.toLowerCase()
      result = result.filter(
        p => p.name.toLowerCase().includes(q) || p.description.toLowerCase().includes(q)
      )
    }

    // Category
    if (selectedCategories.length > 0) {
      result = result.filter(p => {
        const catSlug = p.category?.slug || ''
        return selectedCategories.includes(catSlug)
      })
    }

    // Occasion
    if (selectedOccasions.length > 0) {
      // @ts-ignore
      result = result.filter(p => {
        // Occasion matches category tags or customizable
        const tags = Array.isArray(p.occasion) ? p.occasion : JSON.parse((p as any).occasion || '[]')
        return selectedOccasions.some(occ => tags.includes(occ))
      })
    }

    // Colors
    if (selectedColors.length > 0) {
      result = result.filter(p => {
        const colors = Array.isArray(p.colors) ? p.colors : JSON.parse((p as any).colors || '[]')
        return selectedColors.some(col => colors.some((c: string) => c.toLowerCase().includes(col.toLowerCase())))
      })
    }

    // Price Range
    if (priceRange !== 'all') {
      result = result.filter(p => {
        const pPrice = p.salePrice || p.price
        if (priceRange === 'under-500') return pPrice < 500
        if (priceRange === '500-1000') return pPrice >= 500 && pPrice <= 1000
        if (priceRange === '1000-2000') return pPrice > 1000 && pPrice <= 2000
        if (priceRange === 'over-2000') return pPrice > 2000
        return true
      })
    }

    // Sort By
    if (sortBy === 'popular') {
      result.sort((a, b) => b.reviewCount - a.reviewCount)
    } else if (sortBy === 'price-asc') {
      result.sort((a, b) => (a.salePrice || a.price) - (b.salePrice || b.price))
    } else if (sortBy === 'price-desc') {
      result.sort((a, b) => (b.salePrice || b.price) - (a.salePrice || a.price))
    } else if (sortBy === 'rating') {
      result.sort((a, b) => b.rating - a.rating)
    } else if (sortBy === 'newest') {
      result.sort((a, b) => (b.isNewArrival ? 1 : 0) - (a.isNewArrival ? 1 : 0))
    }

    return result
  }, [initialProducts, searchQuery, selectedCategories, selectedOccasions, selectedColors, priceRange, sortBy])

  // Clear all filters helper
  const handleClearAll = () => {
    setSearchQuery('')
    setSelectedCategories([])
    setSelectedOccasions([])
    setSelectedColors([])
    setPriceRange('all')
  }

  const toggleCategory = (slug: string) => {
    setSelectedCategories(prev =>
      prev.includes(slug) ? prev.filter(c => c !== slug) : [...prev, slug]
    )
  }

  const toggleOccasion = (slug: string) => {
    setSelectedOccasions(prev =>
      prev.includes(slug) ? prev.filter(o => o !== slug) : [...prev, slug]
    )
  }

  const toggleColor = (label: string) => {
    setSelectedColors(prev =>
      prev.includes(label) ? prev.filter(c => c !== label) : [...prev, label]
    )
  }

  const activeFiltersCount =
    (searchQuery ? 1 : 0) +
    selectedCategories.length +
    selectedOccasions.length +
    selectedColors.length +
    (priceRange !== 'all' ? 1 : 0)

  // Filters UI Fragment to share between Desktop Sidebar and Mobile Sheet
  const renderFilters = () => (
    <div className="space-y-6">
      {/* Search Input */}
      <div>
        <label className="block text-xs font-bold text-text-dark uppercase mb-2">Search</label>
        <div className="relative">
          <input
            type="text"
            placeholder="Search products..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full h-10 px-3 pl-9 rounded-xl border border-rose/30 bg-white text-xs focus:outline-none focus:ring-2 focus:ring-rose text-text-dark"
          />
          <Search className="absolute top-3 left-3 text-text-light" size={14} />
        </div>
      </div>

      {/* Category Checklist */}
      <div>
        <label className="block text-xs font-bold text-text-dark uppercase mb-2.5">Category</label>
        <div className="space-y-2">
          {categories.map((cat) => {
            const isChecked = selectedCategories.includes(cat.slug)
            return (
              <label key={cat.id} className="flex items-center gap-2.5 text-xs text-text-muted hover:text-text-dark cursor-pointer font-medium">
                <input
                  type="checkbox"
                  checked={isChecked}
                  onChange={() => toggleCategory(cat.slug)}
                  className="rounded border-rose/30 text-dusty-pink focus:ring-dusty-pink h-4 w-4"
                />
                {cat.name}
              </label>
            )
          })}
        </div>
      </div>

      {/* Occasion Checklist */}
      <div>
        <label className="block text-xs font-bold text-text-dark uppercase mb-2.5">Occasion</label>
        <div className="space-y-2">
          {occasionsList.map((occ) => {
            const isChecked = selectedOccasions.includes(occ.slug)
            return (
              <label key={occ.slug} className="flex items-center gap-2.5 text-xs text-text-muted hover:text-text-dark cursor-pointer font-medium">
                <input
                  type="checkbox"
                  checked={isChecked}
                  onChange={() => toggleOccasion(occ.slug)}
                  className="rounded border-rose/30 text-dusty-pink focus:ring-dusty-pink h-4 w-4"
                />
                {occ.label}
              </label>
            )
          })}
        </div>
      </div>

      {/* Color Swatches */}
      <div>
        <label className="block text-xs font-bold text-text-dark uppercase mb-2.5">Colors</label>
        <div className="flex gap-2.5 flex-wrap">
          {colorsList.map((col) => {
            const isSelected = selectedColors.includes(col.label)
            return (
              <button
                key={col.label}
                onClick={() => toggleColor(col.label)}
                className={`h-7 w-7 rounded-full flex items-center justify-center border transition-all ${
                  isSelected ? 'border-text-dark scale-110 shadow-sm ring-1 ring-rose/50' : 'border-rose/25'
                }`}
                style={{ backgroundColor: col.hex }}
                title={col.name}
              >
                {isSelected && (
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${
                      col.label === 'White' ? 'bg-black' : 'bg-white'
                    }`}
                  />
                )}
              </button>
            )
          })}
        </div>
      </div>

      {/* Price Ranges Selector */}
      <div>
        <label className="block text-xs font-bold text-text-dark uppercase mb-2.5">Price Range</label>
        <div className="grid grid-cols-2 gap-2">
          {[
            { label: 'All Prices', value: 'all' },
            { label: 'Under ₹500', value: 'under-500' },
            { label: '₹500 - ₹1000', value: '500-1000' },
            { label: '₹1000 - ₹2000', value: '1000-2000' },
            { label: 'Over ₹2000', value: 'over-2000' }
          ].map((range) => {
            const isSelected = priceRange === range.value
            return (
              <button
                key={range.value}
                onClick={() => setPriceRange(range.value)}
                className={`px-2 py-1.5 rounded-lg border text-[10px] font-semibold transition-colors ${
                  isSelected
                    ? 'bg-dusty-pink text-white border-dusty-pink'
                    : 'bg-white text-text-muted border-rose/20'
                }`}
              >
                {range.label}
              </button>
            )
          })}
        </div>
      </div>
    </div>
  )

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 flex-grow">
      {/* Title */}
      <div className="mb-8 text-center sm:text-left">
        <h1 className="font-display text-3xl font-bold text-text-dark">Handcrafted Collections</h1>
        <p className="text-xs sm:text-sm text-text-muted mt-1">Unique flower arrangements woven for long-lasting memories</p>
      </div>

      {/* Grid Layout (Desktop) / Column Layout (Mobile) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Sidebar (Desktop Only) */}
        <aside className="hidden lg:block lg:col-span-3 sticky top-24 glass-card p-6 rounded-3xl border border-rose/30">
          <div className="flex justify-between items-center mb-5 pb-3 border-b border-rose/10">
            <span className="font-display text-sm font-bold text-text-dark flex items-center gap-1.5">
              Filters {activeFiltersCount > 0 && <span className="bg-rose px-2 py-0.5 rounded-full text-[10px] font-bold">{activeFiltersCount}</span>}
            </span>
            {activeFiltersCount > 0 && (
              <button
                onClick={handleClearAll}
                className="text-[10px] font-semibold text-text-light hover:text-rose transition-colors"
              >
                Clear All
              </button>
            )}
          </div>
          {renderFilters()}
        </aside>

        {/* Right Product Grid */}
        <div className="lg:col-span-9 space-y-6">
          {/* Top Controls row */}
          <div className="flex items-center justify-between gap-4 flex-wrap bg-blush/30 px-4 py-3 rounded-2xl border border-rose/10">
            {/* Filter Toggle Trigger (Mobile Only) */}
            <div className="lg:hidden flex items-center">
              <Drawer.Root open={filterDrawerOpen} onOpenChange={setFilterDrawerOpen}>
                <Drawer.Trigger asChild>
                  <button className="h-10 px-4 rounded-xl border border-rose/30 bg-white hover:bg-rose/10 text-xs font-semibold text-text-dark flex items-center gap-2">
                    <SlidersHorizontal size={14} /> Filters
                    {activeFiltersCount > 0 && (
                      <span className="h-5 w-5 rounded-full bg-rose text-[10px] font-bold flex items-center justify-center">
                        {activeFiltersCount}
                      </span>
                    )}
                  </button>
                </Drawer.Trigger>

                <Drawer.Portal>
                  <Drawer.Overlay className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs" />
                  <Drawer.Content className="fixed bottom-0 left-0 right-0 z-50 mt-24 flex h-[85vh] flex-col rounded-t-[2.5rem] bg-cream border-t border-rose/30 outline-none">
                    <div className="flex-1 rounded-t-[2.5rem] p-6 flex flex-col overflow-y-auto">
                      {/* Drag indicator handle */}
                      <div className="mx-auto mb-4 h-1.5 w-12 rounded-full bg-text-light/50 flex-shrink-0" />
                      
                      <div className="flex justify-between items-center mb-5 pb-3 border-b border-rose/10 flex-shrink-0">
                        <span className="font-display text-base font-bold text-text-dark">Filter Options</span>
                        {activeFiltersCount > 0 && (
                          <button
                            onClick={handleClearAll}
                            className="text-xs font-semibold text-rose"
                          >
                            Clear All
                          </button>
                        )}
                      </div>

                      <div className="flex-grow">
                        {renderFilters()}
                      </div>

                      <div className="mt-6 flex gap-2 flex-shrink-0">
                        <button
                          onClick={() => setFilterDrawerOpen(false)}
                          className="w-full h-11 rounded-full bg-dusty-pink text-white hover:bg-rose hover:text-white font-semibold text-xs transition-colors shadow-sm"
                        >
                          Apply Filters ({filteredProducts.length} Results)
                        </button>
                      </div>
                    </div>
                  </Drawer.Content>
                </Drawer.Portal>
              </Drawer.Root>
            </div>

            {/* Results counter */}
            <span className="text-xs text-text-muted font-medium">
              Showing <span className="font-bold text-text-dark">{filteredProducts.length}</span> of {initialProducts.length} products
            </span>

            {/* Sort Select */}
            <div className="flex items-center gap-2 ml-auto">
              <span className="text-[10px] font-bold text-text-light uppercase tracking-wider hidden sm:inline">Sort By:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="h-10 px-3 rounded-xl border border-rose/30 bg-white text-xs text-text-muted font-semibold focus:outline-none focus:ring-1 focus:ring-rose"
              >
                <option value="popular">Bestselling</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="rating">Top Rated</option>
                <option value="newest">Newest Arrivals</option>
              </select>
            </div>
          </div>

          {/* Active filters chips list */}
          {activeFiltersCount > 0 && (
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="text-[10px] font-bold text-text-light uppercase tracking-wider mr-1">Active:</span>
              {searchQuery && (
                <span className="px-2.5 py-1 text-[10px] rounded-full border border-rose/30 bg-white flex items-center gap-1 font-semibold text-text-muted">
                  Search: &quot;{searchQuery}&quot;
                  <X size={10} className="cursor-pointer text-text-light hover:text-text-dark" onClick={() => setSearchQuery('')} />
                </span>
              )}
              {selectedCategories.map(cat => (
                <span key={cat} className="px-2.5 py-1 text-[10px] rounded-full border border-rose/30 bg-white flex items-center gap-1 font-semibold text-text-muted capitalize">
                  {cat.replace('-', ' ')}
                  <X size={10} className="cursor-pointer text-text-light hover:text-text-dark" onClick={() => toggleCategory(cat)} />
                </span>
              ))}
              {selectedOccasions.map(occ => (
                <span key={occ} className="px-2.5 py-1 text-[10px] rounded-full border border-rose/30 bg-white flex items-center gap-1 font-semibold text-text-muted capitalize">
                  {occ.replace('-', ' ')}
                  <X size={10} className="cursor-pointer text-text-light hover:text-text-dark" onClick={() => toggleOccasion(occ)} />
                </span>
              ))}
              {selectedColors.map(col => (
                <span key={col} className="px-2.5 py-1 text-[10px] rounded-full border border-rose/30 bg-white flex items-center gap-1 font-semibold text-text-muted">
                  Color: {col}
                  <X size={10} className="cursor-pointer text-text-light hover:text-text-dark" onClick={() => toggleColor(col)} />
                </span>
              ))}
              {priceRange !== 'all' && (
                <span className="px-2.5 py-1 text-[10px] rounded-full border border-rose/30 bg-white flex items-center gap-1 font-semibold text-text-muted">
                  Price: {priceRange.replace('-', ' ')}
                  <X size={10} className="cursor-pointer text-text-light hover:text-text-dark" onClick={() => setPriceRange('all')} />
                </span>
              )}
            </div>
          )}

          {/* Grid list or Empty State */}
          {filteredProducts.length === 0 ? (
            <div className="text-center py-20 bg-ivory rounded-3xl border border-rose/20 p-8 max-w-md mx-auto space-y-4">
              <SlidersHorizontal className="mx-auto text-rose/50" size={32} />
              <h3 className="font-display text-lg font-bold text-text-dark">No Products Found</h3>
              <p className="text-xs text-text-muted">We couldn&apos;t find any products matching your current combination of filters. Try clearing some selections.</p>
              <button
                onClick={handleClearAll}
                className="px-5 py-2.5 rounded-full bg-dusty-pink text-white hover:bg-rose hover:text-white text-xs font-semibold transition-colors"
              >
                Reset All Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
