import { FaShoppingBag } from "react-icons/fa";
import { formatCurrency } from "../../utils/format";

export default function ProductCard({ product, onAdd }) {
  const available = Number(product.stock) > 0;

  return (
    <article className="group overflow-hidden rounded-[1.4rem] bg-white shadow-[0_5px_25px_rgba(27,42,26,.06)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_18px_45px_rgba(27,42,26,.14)]">
      <div className="relative aspect-[1.12] overflow-hidden bg-[#e7ecdf]">
        <img
          src={product.image || "/products/tent.png"}
          alt={product.name}
          onError={(e) => {
            e.currentTarget.onerror = null;
            e.currentTarget.src = "/products/tent.png";
          }}
          className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
        />
        {product.tag && (
          <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1.5 text-xs font-medium text-[#354334] backdrop-blur">
            {product.tag}
          </span>
        )}
        {!available && (
          <span className="absolute inset-0 flex items-center justify-center bg-[#172018]/60 text-sm font-semibold text-white">
            Stok habis
          </span>
        )}
        <button
          aria-label={`Order ${product.name}`}
          onClick={() => onAdd(product)}
          disabled={!available}
          className="absolute bottom-4 right-4 flex h-11 w-11 translate-y-2 items-center justify-center rounded-full bg-[#bbd66b] text-[#172018] opacity-0 shadow-lg transition duration-300 hover:bg-white group-hover:translate-y-0 group-hover:opacity-100 disabled:hidden"
        >
          <FaShoppingBag size={16} />
        </button>
      </div>

      <div className="p-5">
        <div className="mb-2 flex items-center justify-between text-xs text-[#758070]">
          <span>{product.category}</span>
          <span>{product.stock} tersedia</span>
        </div>
        <h3 className="font-display text-2xl tracking-[-.03em] text-[#172018]">
          {product.name}
        </h3>
        <div className="mt-4 flex items-end justify-between">
          <p className="text-sm text-[#687365]">
            mulai dari{" "}
            <strong className="text-base font-semibold text-[#172018]">
              {formatCurrency(product.price)}
            </strong>{" "}
            / hari
          </p>
          <button
            className="text-sm font-semibold text-[#59764c] underline decoration-[#bbd66b] decoration-2 underline-offset-4 transition hover:text-[#172018] disabled:cursor-not-allowed disabled:text-[#9aa195] disabled:no-underline"
            onClick={() => onAdd(product)}
            disabled={!available}
          >
            {available ? "Order" : "Stok habis"}
          </button>
        </div>
      </div>
    </article>
  );
}