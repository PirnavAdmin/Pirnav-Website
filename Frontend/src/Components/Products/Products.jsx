import React, { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useProductsLenis } from "./useProductsLenis";
import {
  filterCategories,
  industryCount,
  livePlatformCount,
  productCatalog,
} from "./productData";
import ProductsHero from "./ProductsHero";
import ProductFilterBar from "./ProductFilterBar";
import ProductGrid from "./ProductGrid";
import ProductPagination from "./ProductPagination";
import ProductPreviewPanel from "./ProductPreviewPanel";
import MobileProductPreview from "./MobileProductPreview";
import "./Products.css";

const KNOWN_CATEGORY_IDS = new Set(["enterprise", "health", "education", "hospitality"]);

function Products() {
  const navigate = useNavigate();
  const directoryRef = useRef(null);
  const progressRef = useRef(null);
  const progressWrapRef = useRef(null);

  useProductsLenis(progressRef, progressWrapRef);

  useLayoutEffect(() => {
    const el = directoryRef.current;
    const prefersReducedMotion = window.matchMedia?.(
      "(prefers-reduced-motion: reduce)"
    )?.matches;
    if (!el || prefersReducedMotion) return undefined;

    let ctx = null;
    try {
      ctx = gsap.context(() => {
        const toolbar = el.querySelector(".prod-toolbar");
        const preview = el.querySelector(".prod-preview-panel");
        const pagination = el.querySelector(".prod-pagination-bar");

        if (toolbar) {
          gsap.fromTo(
            toolbar,
            { y: 14, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.45,
              ease: "power3.out",
              clearProps: "transform,opacity",
              scrollTrigger: { trigger: toolbar, start: "top 90%", once: true },
            }
          );
        }

        if (preview) {
          gsap.fromTo(
            preview,
            { x: 16, opacity: 0 },
            {
              x: 0,
              opacity: 1,
              duration: 0.5,
              ease: "power3.out",
              clearProps: "transform,opacity",
              scrollTrigger: { trigger: preview, start: "top 88%", once: true },
            }
          );
        }

        if (pagination) {
          gsap.fromTo(
            pagination,
            { y: 12, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.4,
              ease: "power2.out",
              clearProps: "transform,opacity",
              scrollTrigger: { trigger: pagination, start: "top 94%", once: true },
            }
          );
        }
      }, directoryRef);
    } catch {
      // Fail-safe
    }

    return () => ctx?.revert();
  }, []);

  const [selectedCategory, setSelectedCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("featured");
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(6);

  const [selectedProductId, setSelectedProductId] = useState(
    () => productCatalog[0]?.id || null
  );
  const [isDesktopPreviewOpen, setIsDesktopPreviewOpen] = useState(true);
  const [isMobileDrawerOpen, setIsMobileDrawerOpen] = useState(false);

  const [selectedEditions, setSelectedEditions] = useState({
    "pupil-scholar": "school",
  });

  const featuredProducts = useMemo(
    () => productCatalog.filter((p) => p.featured),
    []
  );

  // Filter + search + sort applied together from single source of truth
  const filteredAndSortedProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    const filtered = productCatalog.filter((product) => {
      const categoryMatch =
        selectedCategory === "all"
          ? true
          : selectedCategory === "other"
          ? !KNOWN_CATEGORY_IDS.has(product.filterCategory)
          : product.filterCategory === selectedCategory;

      if (!categoryMatch) return false;
      if (!query) return true;

      const editionText = Array.isArray(product.editions)
        ? product.editions
            .map(
              (ed) =>
                `${ed.label} ${ed.tagline} ${ed.description} ${(ed.features || []).join(" ")}`
            )
            .join(" ")
        : "";

      const haystack = [
        product.name,
        product.title,
        product.subtitle,
        product.category,
        product.shortLabel,
        product.description,
        ...(product.features || []),
        ...(product.tags || []),
        editionText,
      ]
        .join(" ")
        .toLowerCase();

      return haystack.includes(query);
    });

    if (sortBy === "az") {
      return [...filtered].sort((a, b) => a.name.localeCompare(b.name));
    }
    if (sortBy === "za") {
      return [...filtered].sort((a, b) => b.name.localeCompare(a.name));
    }
    return filtered;
  }, [selectedCategory, searchQuery, sortBy]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredAndSortedProducts.length / pageSize)
  );
  const safeCurrentPage = Math.min(currentPage, totalPages);

  const paginatedProducts = useMemo(() => {
    const start = (safeCurrentPage - 1) * pageSize;
    return filteredAndSortedProducts.slice(start, start + pageSize);
  }, [filteredAndSortedProducts, safeCurrentPage, pageSize]);

  // Derive active preview product cleanly so selection always matches visible items
  const activePreviewProduct = useMemo(() => {
    if (paginatedProducts.length === 0) return null;
    return (
      paginatedProducts.find((item) => item.id === selectedProductId) ||
      paginatedProducts[0]
    );
  }, [paginatedProducts, selectedProductId]);

  useEffect(() => {
    if (!isMobileDrawerOpen) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [isMobileDrawerOpen]);

  const handleCategoryChange = (categoryId) => {
    setSelectedCategory(categoryId);
    setCurrentPage(1);
  };

  const handleSearchChange = (value) => {
    setSearchQuery(value);
    setCurrentPage(1);
  };

  const handleSortChange = (nextSort) => {
    setSortBy(nextSort);
    setCurrentPage(1);
  };

  const handlePageSizeChange = (nextSize) => {
    setPageSize(nextSize);
    setCurrentPage(1);
  };

  const handleClearFilters = () => {
    setSelectedCategory("all");
    setSearchQuery("");
    setSortBy("featured");
    setCurrentPage(1);
  };

  const handleSelectProduct = (product) => {
    setSelectedProductId(product.id);
    setIsDesktopPreviewOpen(true);
    if (typeof window !== "undefined" && window.innerWidth < 1080) {
      setIsMobileDrawerOpen(true);
    }
  };

  const handleExploreFromHero = (product) => {
    if (!product) return;
    setSelectedCategory("all");
    setSearchQuery("");
    setSortBy("featured");

    const indexInCatalog = productCatalog.findIndex((p) => p.id === product.id);
    const targetPage =
      indexInCatalog >= 0 ? Math.floor(indexInCatalog / pageSize) + 1 : 1;

    setCurrentPage(targetPage);
    setSelectedProductId(product.id);
    setIsDesktopPreviewOpen(true);

    if (typeof window !== "undefined" && window.innerWidth < 1080) {
      setIsMobileDrawerOpen(true);
    }

    requestAnimationFrame(() => {
      const target = directoryRef.current;
      if (target) {
        const y = target.getBoundingClientRect().top + window.scrollY - 76;
        window.scrollTo({ top: Math.max(0, y), behavior: "smooth" });
      }
    });
  };

  const handleSelectEdition = (productId, editionId) => {
    setSelectedEditions((prev) => ({
      ...prev,
      [productId]: editionId,
    }));
  };

  const handleBookDemo = (product) => {
    setIsMobileDrawerOpen(false);
    const targetProductTitle = product ? product.title : "";
    const params = new URLSearchParams({ type: "demo" });
    if (targetProductTitle) {
      params.set("product", targetProductTitle);
    }

    navigate(`/contact?${params.toString()}`, {
      state: {
        product: targetProductTitle,
        productId: product?.id,
        deployedUrl: product?.deployedUrl,
        type: "demo",
        scrollToForm: true,
      },
    });
  };

  return (
    <main className="products-page">
      <div ref={progressWrapRef} className="prod-scroll-progress-wrap" aria-hidden="true">
        <div ref={progressRef} className="prod-scroll-progress-bar" />
      </div>
      <ProductsHero
        totalProducts={productCatalog.length}
        livePlatforms={livePlatformCount}
        industriesServed={industryCount}
        featuredProducts={featuredProducts}
        onExploreProduct={handleExploreFromHero}
      />

      <section
        id="products-directory"
        ref={directoryRef}
        className="prod-directory-section"
        aria-label="Enterprise Product Directory"
      >
        <div className="prod-container">
          <ProductFilterBar
            categories={filterCategories}
            selectedCategory={selectedCategory}
            onSelectCategory={handleCategoryChange}
            searchQuery={searchQuery}
            onSearchChange={handleSearchChange}
            sortBy={sortBy}
            onSortChange={handleSortChange}
          />

          <div
            className={`prod-directory-layout ${
              isDesktopPreviewOpen && activePreviewProduct
                ? "has-preview"
                : "is-preview-closed"
            }`}
          >
            <div className="prod-grid-column">
              <ProductGrid
                products={paginatedProducts}
                selectedProductId={activePreviewProduct?.id}
                onSelectProduct={handleSelectProduct}
                isExpandedWidth={!isDesktopPreviewOpen || !activePreviewProduct}
                onClearFilters={handleClearFilters}
              />

              <ProductPagination
                currentPage={safeCurrentPage}
                totalPages={totalPages}
                pageSize={pageSize}
                totalItems={filteredAndSortedProducts.length}
                onPageChange={(page) => setCurrentPage(page)}
                onPageSizeChange={handlePageSizeChange}
              />
            </div>

            {isDesktopPreviewOpen && activePreviewProduct && (
              <ProductPreviewPanel
                product={activePreviewProduct}
                selectedEditionId={selectedEditions[activePreviewProduct.id]}
                onSelectEdition={handleSelectEdition}
                onBookDemo={handleBookDemo}
                onClose={() => setIsDesktopPreviewOpen(false)}
              />
            )}
          </div>
        </div>
      </section>

      <MobileProductPreview
        product={activePreviewProduct}
        isOpen={isMobileDrawerOpen}
        selectedEditionId={
          activePreviewProduct ? selectedEditions[activePreviewProduct.id] : null
        }
        onSelectEdition={handleSelectEdition}
        onBookDemo={handleBookDemo}
        onClose={() => setIsMobileDrawerOpen(false)}
      />
    </main>
  );
}

export default Products;
