import { FiPlus } from "react-icons/fi";
import { formatCurrency } from "../../utils/format";

export default function ProductCard({ product, onAdd }) {
  const available = Number(product.stock) > 0;

  return (
    <article className="equipment-card">
      <div className="equipment-image">
        <img src={product.image || "/products/sleeping-bag.png"} alt={product.name} loading="lazy" width="500" height="420" onError={(event) => { event.currentTarget.onerror = null; event.currentTarget.src = "/products/sleeping-bag.png"; }} />
        {product.tag && <span className="equipment-tag">{product.tag}</span>}
        {!available && <span className="equipment-unavailable">Sedang disewa</span>}
      </div>
      <div className="equipment-details">
        <div className="equipment-meta"><span>{product.category}</span><span className={available ? "stock-available" : "stock-empty"}><span />{available ? `${product.stock} tersedia` : "Stok habis"}</span></div>
        <h3>{product.name}</h3>
        <div className="equipment-card-bottom"><p><strong>{formatCurrency(product.price)}</strong><span> / hari</span></p><button type="button" aria-label={`Sewa ${product.name}`} onClick={() => onAdd(product)} disabled={!available}><FiPlus size={16} /><span>{available ? "Sewa" : "Habis"}</span></button></div>
      </div>
    </article>
  );
}
