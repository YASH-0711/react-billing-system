import { useState, useEffect } from "react";
import { Gem, Plus, Trash2, Printer } from "lucide-react";
import "./App.css";

interface BillingItem {
  id: number;
  itemName: string;
  netWeight: number;
  grossWeight: number;
  amount: number;
}

function App() {
  const [customerName, setCustomerName] = useState("");
  const [customerAddress, setCustomerAddress] = useState("");
  const [customerContact, setCustomerContact] = useState("");
  const [currentDate, setCurrentDate] = useState("");
  const [oldPurchase, setOldPurchase] = useState(0);
  const [disable, setDisable] = useState(false);
  const [items, setItems] = useState<BillingItem[]>([
    { id: 1, itemName: "", netWeight: 0, grossWeight: 0, amount: 0 },
  ]);


  // const printRef = useRef<HTMLDivElement | null>(null);

  const subTotal = items.reduce((s, it) => s + it.amount, 0);
  const total = subTotal - oldPurchase;


  useEffect(() => {
    const today = new Date().toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
    });
    setCurrentDate(today);
  }, []);

  // const calculateGST = () => {
  //   return (calculateSubtotal() * gstPercent) / 100;
  // };

  // const calculateDiscount = () => {
  //   return (calculateSubtotal() * discountPercent) / 100;
  // };

  // const calculateTotal = () => {
  //   return calculateSubtotal() + calculateGST() - calculateDiscount();
  // };

  const handleItemChange = (
    id: number,
    field: keyof BillingItem,
    value: string | number
  ) => {
    setItems(
      items.map((item) => {
        if (item.id === id) {
          const updatedItem = { ...item, [field]: value } as BillingItem;
          return updatedItem;
        }
        return item;
      })
    );
  };

  const addNewItem = () => {
    
    const newId = Math.max(...items.map((i) => i.id), 0) + 1;
    
    if(items.length > 4){
      setDisable(true)
    }else{
      setDisable(false)
      setItems([
        ...items,
        { id: newId, itemName: "", netWeight: 0, grossWeight:0, amount: 0 },
      ]);
    }
  };

  const removeItem = (id: number) => {
    if (items.length > 1) {
      setItems(items.filter((item) => item.id !== id));
      setDisable(false)
    }
  };

  // CSS-only print: hide everything except .bill-wrapper and force it to A5 landscape when printing
  const handlePrint = () => {
    window.print();
  };

  return (
    <>
      {/* Bill that should be printed */}
      <div
        className="bill-wrapper"
        role="region"
        aria-label="A5 bill print preview"
      >
        {/* Make sure the bill DOM fits well inside A5 - use mm sizes where helpful */}
        <div style={{ padding: "6mm", width: "100%", height: "100%" }}>
          <div className="overlay">
            {/* Header: customer left, date/invoice right */}
            <div>
              <div
                className="header"
                style={{ display: "flex", justifyContent: "space-between" }}
              >
                <div className="meta" style={{ textAlign: "left" }}>
                  <div>
                    <strong>Customer:</strong> {customerName}
                  </div>
                  <div style={{ fontSize: 11 }}>{customerAddress}</div>
                </div>

                <div className="meta" style={{ textAlign: "right" }}>
                  <div>
                    <strong>Date:</strong> {currentDate}
                  </div>
                  <div style={{ fontSize: 11 }}>Mob: {customerContact}</div>
                </div>
              </div>

              <div style={{ height: 8 }} />

              {/* Items table */}
              <table
                className="items"
                aria-label="items"
                style={{
                  width: "100%",
                  borderCollapse: "collapse",
                  fontSize: 12,
                  height: "200px"
                }}
              >
                <thead>
                  <tr>
                    <th
                      style={{
                        width: "6mm",
                        border: "1px solid #444",
                        padding: "6px",
                      }}
                    >
                      #
                    </th>
                    <th style={{ border: "1px solid #444", padding: "6px" }}>
                      Item
                    </th>
                    <th
                      style={{
                        width: "28mm",
                        border: "1px solid #444",
                        padding: "6px",
                      }}
                    >
                      Net Wt
                    </th>
                    <th
                      style={{
                        width: "28mm",
                        border: "1px solid #444",
                        padding: "6px",
                      }}
                    >
                      Gross Wt
                    </th>
                    <th
                      style={{
                        width: "28mm",
                        textAlign: "right",
                        border: "1px solid #444",
                        padding: "6px",
                      }}
                    >
                      Amount (₹)
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {items.map((it, idx) => (
                    <tr key={it.id}>
                      <td style={{ border: "1px solid #444", padding: "6px" }}>
                        {idx + 1}
                      </td>
                      <td style={{ border: "1px solid #444", padding: "6px" }}>
                        {it.itemName}
                      </td>
                      <td style={{ border: "1px solid #444", padding: "6px" }}>
                        {it.netWeight}
                      </td>
                      <td style={{ border: "1px solid #444", padding: "6px" }}>
                        {it.grossWeight}
                      </td>
                      <td
                        style={{
                          border: "1px solid #444",
                          padding: "6px",
                          textAlign: "right",
                        }}
                      >
                        {it.amount.toFixed(2)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Footer area */}
            <div
              className="footer"
              style={{
                display: "flex",
                justifyContent: "flex-end",
                marginTop: "30px",
                alignItems:"center"
              }}
            >
              <div style={{ fontSize: 13 }}>
                Old Purchase: ₹{oldPurchase.toFixed(2)}
              </div>
              <div
                className="totals"
                style={{ minWidth: "50mm", textAlign: "right" }}
              >
                <div>Sub Total: ₹{subTotal.toFixed(2)}</div>
                <div>- ₹{oldPurchase.toFixed(2)}</div>
                <div>
                  <strong>Total: ₹{total.toFixed(2)}</strong>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Rest of your app UI (hidden on print via .no-print or the global rule above) */}
      <div className="app-container">
        <div className="app-wrapper">
          <div className="invoice-card">
            <header className="invoice-header">
              <div className="header-title">
                <Gem className="gem-icon" />
                <h1>Padamshree Jewellers</h1>
                <Gem className="gem-icon" />
              </div>
              <div className="header-info">
                {/* <p>123, Diamond Plaza, MG Road, Mumbai - 400001</p> */}
                <p>GST No: 23FYYPS0128AIZE | Contact: +91 8770823751</p>
              </div>
            </header>

            <section className="customer-details">
              <h2 className="section-title">
                <span className="title-bar"></span>
                Customer Details
              </h2>
              <div className="form-grid">
                <div className="form-group">
                  <label>Customer Name</label>
                  <input
                    type="text"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="Enter customer name"
                  />
                </div>
                <div className="form-group">
                  <label>Contact Number</label>
                  <input
                    type="tel"
                    value={customerContact}
                    onChange={(e) => setCustomerContact(e.target.value)}
                    placeholder="Enter contact number"
                  />
                </div>
                <div className="form-group">
                  <label>Address</label>
                  <input
                    type="text"
                    value={customerAddress}
                    onChange={(e) => setCustomerAddress(e.target.value)}
                    placeholder="Enter address"
                  />
                </div>
                <div className="form-group">
                  <label>Date</label>
                  <input
                    type="text"
                    value={currentDate}
                    readOnly
                    className="readonly-input"
                  />
                </div>
              </div>
            </section>

            <section className="items-section">
              <div className="section-header">
                <h2 className="section-title">
                  <span className="title-bar"></span>
                  Items
                </h2>
                <button disabled={disable} onClick={addNewItem} className="add-btn no-print">
                  <Plus className="btn-icon" />
                  Add Item
                </button>
              </div>

              <div className="table-wrapper">
                <table className="items-table">
                  <thead>
                    <tr>
                      <th>Item Name</th>
                      <th className="col-quantity">Gross</th>
                      <th className="col-price">Net</th>
                      <th className="col-total">Amount (₹)</th>
                      <th className="col-action no-print">Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {items.map((item, index) => (
                      <tr
                        key={item.id}
                        className={index % 2 === 0 ? "row-even" : "row-odd"}
                      >
                        <td>
                          <input
                            type="text"
                            value={item.itemName}
                            onChange={(e) =>
                              handleItemChange(
                                item.id,
                                "itemName",
                                e.target.value
                              )
                            }
                            placeholder="Item name"
                            className="table-input"
                          />
                        </td>
                        <td>
                          <input
                            type="number"
                            value={item.netWeight || ""}
                            onChange={(e) =>
                              handleItemChange(
                                item.id,
                                "netWeight",
                                Number(e.target.value)
                              )
                            }
                            placeholder="0"
                            min="0"
                            className="table-input"
                          />
                        </td>
                        <td>
                          <input
                            type="number"
                            value={item.grossWeight || ""}
                            onChange={(e) =>
                              handleItemChange(
                                item.id,
                                "grossWeight",
                                Number(e.target.value)
                              )
                            }
                            placeholder="0"
                            min="0"
                            className="table-input"
                          />
                        </td>
                        <td>
                          <input
                            type="number"
                            value={item.amount || ""}
                            onChange={(e) =>
                              handleItemChange(
                                item.id,
                                "amount",
                                Number(e.target.value)
                              )
                            }
                            placeholder="0.00"
                            min="0"
                            step="0.01"
                            className="table-input"
                          />
                        </td>
                        {/* <td>
                          <div className="total-cell">
                            ₹{total.toFixed(2)}
                          </div>
                        </td> */}
                        <td className="action-cell no-print">
                          <button
                            onClick={() => removeItem(item.id)}
                            disabled={items.length === 1}
                            className={`delete-btn ${
                              items.length === 1 ? "disabled" : ""
                            }`}
                          >
                            <Trash2 className="btn-icon" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            <section className="billing-summary">
              <h2 className="section-title">
                <span className="title-bar"></span>
                Billing Summary
              </h2>

              <div className="summary-content">


                <div className="summary-row">
                  <div className="summary-input-group">
                    <label className="summary-label">oldPurchase:</label>
                    <input
                      type="number"
                      value={oldPurchase || ""}
                      onChange={(e) =>
                        setOldPurchase(Number(e.target.value))
                      }
                      placeholder="0"
                      min="0"
                      step="0.1"
                      className="percent-input"
                    />
                  </div>
                  <span className="summary-value discount">
                    -₹{oldPurchase.toFixed(2)}
                  </span>
                </div>

                <div className="summary-divider"></div>

                <div className="total-row">
                  <span className="total-label">Total Amount:</span>
                  <span className="total-value">
                    ₹{total.toFixed(2)}
                  </span>
                </div>
              </div>
            </section>

            <div className="print-section no-print">
              <button onClick={handlePrint} className="print-btn">
                <Printer className="btn-icon" />
                Print Invoice
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
