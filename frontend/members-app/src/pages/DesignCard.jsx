import { useEffect, useState } from "react";
import DesignCardModal from "../components/DesignCardModal";
import "./DesignCard.css";

export default function DesignCard() {
  const [cards, setCards] = useState([]);
  const [show, setShow] = useState(false);

  function loadCards() {
    fetch("http://localhost:8000/design-cards")
      .then(res => res.json())
      .then(setCards)
      .catch(() => setCards([]));
  }

  useEffect(() => {
    loadCards();
  }, []);

  return (
    <div className="page">
      <div className="page-header">
        <h2>Design Card</h2>
        <button onClick={() => setShow(true)}>+ Add Design Card</button>
      </div>

      <div className="table-wrapper">
        <table className="design-table">
          <thead>
            {/* HEADER ROW 1 */}
            <tr>
              <th rowSpan={2}>Sl. No</th>
              <th rowSpan={2}>Product Type</th>
              <th rowSpan={2}>Product Variety</th>

              <th colSpan={2}>Warp</th>
              <th colSpan={2}>Weft</th>
              <th colSpan={2}>Extra Warp</th>
              <th colSpan={2}>Extra Weft</th>
            </tr>

            {/* HEADER ROW 2 */}
            <tr>
              <th>Type of Yarn</th>
              <th>Kilo Grams</th>

              <th>Type of Yarn</th>
              <th>Kilo Grams</th>

              <th>Type of Yarn</th>
              <th>Kilo Grams</th>

              <th>Type of Yarn</th>
              <th>Kilo Grams</th>
            </tr>
          </thead>

          <tbody>
            {cards.length === 0 && (
              <tr>
                <td colSpan={11} className="no-data">
                  No Design Cards Available
                </td>
              </tr>
            )}

            {cards.map((c, index) => (
              <tr key={c.id}>
                <td>{index + 1}</td>
                <td>{c.product_type}</td>
                <td>{c.product_variety}</td>

                <td>{c.warp_yarn || "-"}</td>
                <td>{c.warp_kg || "-"}</td>

                <td>{c.weft_yarn || "-"}</td>
                <td>{c.weft_kg || "-"}</td>

                <td>{c.extra_warp_yarn || "-"}</td>
                <td>{c.extra_warp_kg || "-"}</td>

                <td>{c.extra_weft_yarn || "-"}</td>
                <td>{c.extra_weft_kg || "-"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {show && (
        <DesignCardModal
          onClose={() => {
            setShow(false);
            loadCards();
          }}
        />
      )}
    </div>
  );
}
