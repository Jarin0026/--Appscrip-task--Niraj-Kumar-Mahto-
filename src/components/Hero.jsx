import { Helmet } from "react-helmet";
import Header from "./Header";
import "./Hero.css";
import { useEffect, useState } from "react";
import SEO from "./SEO";

const Hero = () => {
  const [showFilter, setShowFilter] = useState(false);
  const [sortOpen, setSortOpen] = useState(false);
  const [selectedSort, setSelectedSort] = useState("RECOMMENDED");

  const [openSection, setOpenSection] = useState("ideal");

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const [filteredProducts, setFilteredProducts] = useState([]);
  const [filters, setFilters] = useState({
    category: [],
  });

  const toggleSection = (section) => {
    setOpenSection(openSection === section ? "" : section);
  };

  const sortOptions = [
    "RECOMMENDED",
    "NEWEST FIRST",
    "POPULAR",
    "PRICE : HIGH TO LOW",
    "PRICE : LOW TO HIGH",
  ];

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await fetch("https://fakestoreapi.com/products");
        const data = await res.json();
        setProducts(data);
      } catch (err) {
        console.error("Error fetching products:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  const handleAllCategories = () => {
    setFilters({
      category: [],
    });
  };

  const handleCategoryChange = (value) => {
    setFilters((prev) => {
      if (prev.category.includes(value)) {
        return {
          ...prev,
          category: prev.category.filter((c) => c !== value),
        };
      } else {
        return {
          ...prev,
          category: [...prev.category, value],
        };
      }
    });
  };

  useEffect(() => {
    let temp = [...products];

    if (filters.category.length > 0) {
      temp = temp.filter((item) => filters.category.includes(item.category));
    }

    if (selectedSort === "PRICE : HIGH TO LOW") {
      temp.sort((a, b) => b.price - a.price);
    }

    if (selectedSort === "PRICE : LOW TO HIGH") {
      temp.sort((a, b) => a.price - b.price);
    }

    if (selectedSort === "POPULAR") {
      temp.sort((a, b) => b.rating.rate - a.rating.rate);
    }

    if (selectedSort === "NEWEST FIRST") {
      temp.sort((a, b) => b.id - a.id);
    }

    setFilteredProducts(temp);
  }, [products, filters, selectedSort]);

  return (
    <>
      <SEO
        title={
          filters.category.length > 0
            ? `${filters.category.join(", ")} Products | My Store`
            : "Discover Products | My Store"
        }
        description="Browse high-quality products with filters, sorting, and best prices."
        keywords="products, ecommerce, shopping, fashion, electronics"
        image="https://via.placeholder.com/1200x630"
        url={window.location.href}
      />

      <div className="hero">
        <h1>DISCOVER OUR PRODUCTS</h1>
        <p>
          Lorem ipsum dolor sit amet consectetur. Amet est posuere rhoncus
          scelerisque. Dolor integer scelerisque nibh amet mi ut elementum
          dolor.
        </p>
      </div>

      <div className="filter-bar">
        <div className="left">
          <span className="item-count">{filteredProducts.length} ITEMS</span>

          <button
            className="filter-toggle"
            onClick={() => setShowFilter(!showFilter)}
          >
            <span className={`filter-caret ${showFilter ? "open" : ""}`}></span>
            <p className="filter-text">
              {showFilter ? "HIDE FILTER" : "SHOW FILTER"}
            </p>
          </button>
        </div>

        <div className="right">
          <div className="sort" onClick={() => setSortOpen(!sortOpen)}>
            <span className="rec-sort">{selectedSort}</span>
            <span className={`sort-caret ${sortOpen ? "open" : ""}`}></span>

            {sortOpen && (
              <div className="dropdown">
                {sortOptions.map((item) => (
                  <p
                    key={item}
                    className={selectedSort === item ? "active" : ""}
                    onClick={() => {
                      setSelectedSort(item);
                      setSortOpen(false);
                    }}
                  >
                    {selectedSort === item ? "✓ " : ""} {item}
                  </p>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {showFilter && window.innerWidth <= 768 && (
        <div className="overlay" onClick={() => setShowFilter(false)} />
      )}

      <div className="content">
        {showFilter && (
          <div className={`sidebar ${showFilter ? "open" : ""}`}>
            <label>
              <input type="checkbox" />{" "}
              <span className="cust-text">CUSTOMIZABLE</span>
            </label>

            <div className="section">
              <div
                className="section-header"
                onClick={() => toggleSection("ideal")}
              >
                <h4>IDEAL FOR</h4>
                <span
                  className={`caret ${openSection === "ideal" ? "open" : ""}`}
                ></span>
              </div>

              {openSection === "ideal" && (
                <div className="section-body">
                  <p
                    onClick={handleAllCategories}
                    style={{
                      fontWeight: filters.category.length === 0 ? "600" : "400",
                      cursor: "pointer",
                    }}
                  >
                    All
                  </p>

                  <label>
                    <input
                      type="checkbox"
                      checked={filters.category.includes("men's clothing")}
                      onChange={() => handleCategoryChange("men's clothing")}
                    />
                    Men
                  </label>

                  <label>
                    <input
                      type="checkbox"
                      checked={filters.category.includes("women's clothing")}
                      onChange={() => handleCategoryChange("women's clothing")}
                    />
                    Women
                  </label>

                  <label>
                    <input
                      type="checkbox"
                      checked={filters.category.includes("electronics")}
                      onChange={() => handleCategoryChange("electronics")}
                    />
                    Electronics
                  </label>

                  <label>
                    <input
                      type="checkbox"
                      checked={filters.category.includes("jewelery")}
                      onChange={() => handleCategoryChange("jewelery")}
                    />
                    Jewellery
                  </label>
                </div>
              )}
            </div>

            <div className="section">
              <div
                className="section-header"
                onClick={() => toggleSection("occasion")}
              >
                <h4>OCCASION</h4>
                <span
                  className={`caret ${openSection === "occasion" ? "open" : ""}`}
                ></span>
              </div>

              {openSection === "occasion" && (
                <div className="section-body">
                  <p>All</p>
                </div>
              )}
            </div>

            <div className="section">
              <div
                className="section-header"
                onClick={() => toggleSection("work")}
              >
                <h4>WORK</h4>
                <span
                  className={`caret ${openSection === "work" ? "open" : ""}`}
                ></span>
              </div>

              {openSection === "work" && (
                <div className="section-body">
                  <p>All</p>
                </div>
              )}
            </div>

            <div className="section">
              <div
                className="section-header"
                onClick={() => toggleSection("fabric")}
              >
                <h4>FABRIC</h4>
                <span
                  className={`caret ${openSection === "fabric" ? "open" : ""}`}
                ></span>
              </div>

              {openSection === "fabric" && (
                <div className="section-body">
                  <p>All</p>
                </div>
              )}
            </div>

            <div className="section">
              <div
                className="section-header"
                onClick={() => toggleSection("segment")}
              >
                <h4>SEGMENT</h4>
                <span
                  className={`caret ${openSection === "segment" ? "open" : ""}`}
                ></span>
              </div>

              {openSection === "segment" && (
                <div className="section-body">
                  <p>All</p>
                </div>
              )}
            </div>

            <div className="section">
              <div
                className="section-header"
                onClick={() => toggleSection("suitable-for")}
              >
                <h4>SUITABLE FOR</h4>
                <span
                  className={`caret ${openSection === "suitable-for" ? "open" : ""}`}
                ></span>
              </div>

              {openSection === "suitable-for" && (
                <div className="section-body">
                  <p>All</p>
                </div>
              )}
            </div>

            <div className="section">
              <div
                className="section-header"
                onClick={() => toggleSection("raw-materials")}
              >
                <h4>RAW MATERIALS</h4>
                <span
                  className={`caret ${openSection === "raw-materials" ? "open" : ""}`}
                ></span>
              </div>

              {openSection === "raw-materials" && (
                <div className="section-body">
                  <p>All</p>
                </div>
              )}
            </div>

            <div className="section">
              <div
                className="section-header"
                onClick={() => toggleSection("pattern")}
              >
                <h4>PATTERN</h4>
                <span
                  className={`caret ${openSection === "pattern" ? "open" : ""}`}
                ></span>
              </div>

              {openSection === "pattern" && (
                <div className="section-body">
                  <p>All</p>
                </div>
              )}
            </div>
          </div>
        )}

        <div className="products">
          {loading ? (
            <div className="product-grid">
              {Array.from({ length: 8 }).map((_, i) => (
                <div className="product-card skeleton" key={i}>
                  <div className="skeleton-img"></div>

                  <div className="skeleton-text title"></div>
                  <div className="skeleton-text price"></div>
                  <div className="skeleton-text rating"></div>
                </div>
              ))}
            </div>
          ) : (
            <div className="product-grid">
              {filteredProducts.map((item) => (
                <div className="product-card" key={item.id}>
                  <img
                    src={item.image}
                    alt={`${item.title} - Buy online`}
                    loading="lazy"
                  />

                  <div className="product-info">
                    <h4>{item.title}</h4>
                    <p className="price">₹{Math.round(item.price * 83)}</p>
                    <div className="rating">
                      ⭐ {item.rating.rate} ({item.rating.count})
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default Hero;
