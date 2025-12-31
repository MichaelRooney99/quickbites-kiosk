import React, { useState, useRef, useEffect } from "react";
import "./kiosk.css";

/* MENU DATA (unchanged logic, trimmed for clarity) */
const menuItems = [
  {
    id: 1,
    name: "Classic Burger",
    price: 8.99,
    category: "Burgers",
    emoji: "🍔",
    desc: "Beef patty, lettuce, tomato",
    customizable: true
  },
  {
    id: 2,
    name: "Bacon Deluxe",
    price: 10.49,
    category: "Burgers",
    emoji: "🥓",
    desc: "Beef patty, bacon, cheese",
    customizable: true
  },
  {
    id: 3,
    name: "French Fries",
    price: 3.49,
    category: "Sides",
    emoji: "🍟",
    desc: "Golden crispy fries",
    customizable: false
  }
];

export default function KioskUI() {
  const [screen, setScreen] = useState("menu");
  const [cart, setCart] = useState([]);
  const [selectedItem, setSelectedItem] = useState(null);
  const [orderNum, setOrderNum] = useState(null);

  const idRef = useRef(1);
  const headingRef = useRef(null);

  /* ---------- ACCESSIBILITY: SCREEN ANNOUNCEMENTS ---------- */
  const screenAnnouncement = {
    menu: "Menu screen",
    customize: "Customize item screen",
    cart: "Cart screen",
    confirm: "Order confirmation screen"
  };

  /* ---------- FOCUS MANAGEMENT ---------- */
  useEffect(() => {
    headingRef.current?.focus();
  }, [screen]);

  /* ---------- CART LOGIC ---------- */
  const addToCart = (item) => {
    if (item.customizable) {
      setSelectedItem(item);
      setScreen("customize");
      return;
    }

    setCart((prev) => [...prev, { ...item, cartId: idRef.current++ }]);
  };

  const confirmCustomization = (options) => {
    setCart((prev) => [
      ...prev,
      {
        ...selectedItem,
        ...options,
        cartId: idRef.current++
      }
    ]);
    setSelectedItem(null);
    setScreen("menu");
  };

  const placeOrder = () => {
    setOrderNum(Math.floor(1000 + Math.random() * 9000));
    setScreen("confirm");
  };

  const startOver = () => {
    setCart([]);
    setOrderNum(null);
    setScreen("menu");
  };

  /* ---------- RENDER ---------- */

  return (
    <div className="kiosk">
      {/* Screen Reader Announcement */}
      <div className="sr-only" aria-live="assertive">
        {screenAnnouncement[screen]}
      </div>

      {/* MAIN HEADING */}
      <h1 ref={headingRef} tabIndex="-1" className="kiosk-title">
        QuickBite Kiosk
      </h1>

      {/* MENU SCREEN */}
      {screen === "menu" && (
        <section>
          <h2>Menu</h2>

          <div className="menu-grid">
            {menuItems.map((item) => (
              <button
                key={item.id}
                className="menu-card"
                onClick={() => addToCart(item)}
                aria-label={`Add ${item.name} to order`}
              >
                <span className="emoji" aria-hidden="true">
                  {item.emoji}
                </span>
                <h3>{item.name}</h3>
                <p>{item.desc}</p>
                <p>${item.price.toFixed(2)}</p>
              </button>
            ))}
          </div>

          {cart.length > 0 && (
            <button className="btn-primary" onClick={() => setScreen("cart")}>
              View Cart ({cart.length})
            </button>
          )}
        </section>
      )}

      {/* CUSTOMIZE SCREEN */}
      {screen === "customize" && selectedItem && (
        <section>
          <h2>Customize {selectedItem.name}</h2>

          <fieldset>
            <legend>Choose size</legend>
            <button onClick={() => confirmCustomization({ size: "Small" })}>
              Small
            </button>
            <button onClick={() => confirmCustomization({ size: "Large" })}>
              Large
            </button>
          </fieldset>

          <button className="btn-secondary" onClick={() => setScreen("menu")}>
            Cancel
          </button>
        </section>
      )}

      {/* CART SCREEN */}
      {screen === "cart" && (
        <section>
          <h2>Your Cart</h2>

          <ul>
            {cart.map((item) => (
              <li key={item.cartId}>{item.name}</li>
            ))}
          </ul>

          <button className="btn-primary" onClick={placeOrder}>
            Place Order
          </button>
          <button className="btn-secondary" onClick={() => setScreen("menu")}>
            Back to Menu
          </button>
        </section>
      )}

      {/* CONFIRMATION SCREEN */}
      {screen === "confirm" && (
        <section>
          <h2>Order Confirmed</h2>
          <div className="order-number">#{orderNum}</div>
          <p>Your order will be ready shortly.</p>
          <button className="btn-primary" onClick={startOver}>
            Start New Order
          </button>
        </section>
      )}
    </div>
  );
}
