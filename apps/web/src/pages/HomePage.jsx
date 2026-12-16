import { useState } from "react";
import { useNavigate, useOutletContext } from "react-router-dom";
import BrandStory from "../components/home/BrandStory";
import Footer from "../components/home/Footer";
import HeroSection from "../components/home/HeroSection";
import PackageSection from "../components/home/PackageSection";
import ProductSection from "../components/home/ProductSection";
import RentalFlow from "../components/home/RentalFlow";
import { CATEGORY_LABELS, SAMPLE_PRODUCTS } from "../data/homeData";

export default function HomePage() {
  const navigate = useNavigate();
  const { user, activeCategory, handleAuth, addToCart } = useOutletContext();

  // TODO: ganti SAMPLE_PRODUCTS dengan data dari API (useEffect + fetch)
  const [products] = useState(SAMPLE_PRODUCTS);
  const [searchInfo, setSearchInfo] = useState(null);

  // Semua aksi pemesanan wajib login
  const requireLogin = (action) => {
    if (!user) {
      handleAuth("login");
      return;
    }
    action();
  };

  const handleAdd = (product) =>
    requireLogin(() => addToCart?.({ type: "product", ...product }));

  const handleSelectPackage = (pkg) =>
    requireLogin(() => addToCart?.({ type: "package", ...pkg }));

  const handleSearch = (info) => {
    setSearchInfo(info);
    document.getElementById("alat")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <HeroSection onSearch={handleSearch} />
      <ProductSection
        products={products}
        onAdd={handleAdd}
        searchInfo={searchInfo}
        externalCategory={CATEGORY_LABELS[activeCategory]}
      />
      <PackageSection onSelect={handleSelectPackage} />
      <RentalFlow />
      <BrandStory />
      <Footer onAdmin={user?.role === "ADMIN" ? () => navigate("/admin") : undefined} />
    </>
  );
}