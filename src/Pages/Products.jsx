import { useMemo, useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import { PRODUCTS } from "../data/products";
import ProductList from "../components/ProductList";

export default function Products() {
  const location = useLocation();

  // Read URL params
  const params = new URLSearchParams(location.search);
  const searchFromURL = params.get("search") || "";
  const categoryFromURL = params.get("category") || ""; // ✅ CATEGORY FIX

  const [query, setQuery] = useState(searchFromURL);
  const [sort, setSort] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  const itemsPerPage = 10;

  // Sync URL search → input box
  useEffect(() => {
    setQuery(searchFromURL);
    setCurrentPage(1);
  }, [searchFromURL]);

  const filtered = useMemo(() => {
    let arr = PRODUCTS.slice();

    // ✅ CATEGORY FILTER
    if (categoryFromURL) {
      arr = arr.filter(
        (p) => p.category.toLowerCase() === categoryFromURL.toLowerCase()
      );
    }

    // 🔍 SEARCH FILTER
    if (query) {
      arr = arr.filter((p) =>
        p.title.toLowerCase().includes(query.toLowerCase())
      );
    }

    // ↕ SORTING
    if (sort === "price-asc") arr.sort((a, b) => a.price - b.price);
    if (sort === "price-desc") arr.sort((a, b) => b.price - a.price);

    return arr;
  }, [query, sort, categoryFromURL]);

  // 📄 PAGINATION
  const totalPages = Math.ceil(filtered.length / itemsPerPage);

  const paginatedProducts = filtered.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const goToPage = (page) => {
    if (page < 1 || page > totalPages) return;
    setCurrentPage(page);
  };

  return (
    <div className="page">
      <div className="filters">
        <select
          value={sort}
          onChange={(e) => {
            setSort(e.target.value);
            setCurrentPage(1);
          }}
        >
          <option value="">Sort</option>
          <option value="price-asc">Price: low → high</option>
          <option value="price-desc">Price: high → low</option>
        </select>
      </div>

      <ProductList products={paginatedProducts} />

      {/* PAGINATION */}
      {totalPages > 1 && (
        <div className="pagination">
          <button onClick={() => goToPage(currentPage - 1)}>Prev</button>

          {[...Array(totalPages)].map((_, i) => (
            <button
              key={i}
              className={currentPage === i + 1 ? "active-page" : ""}
              onClick={() => goToPage(i + 1)}
            >
              {i + 1}
            </button>
          ))}

          <button onClick={() => goToPage(currentPage + 1)}>Next</button>
        </div>
      )}
    </div>
  );
}
