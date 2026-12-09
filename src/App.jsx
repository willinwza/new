import { useState } from "react";
import MenuCard from "./MenuCard.jsx";
import { menu } from "./menu.js";

function App() {
  const [randomMenu, setRandomMenu] = useState(null);
  const [cart, setCart] = useState([]);

  const randomizeMenu = () => {
    const randomIndex = Math.floor(Math.random() * menu.length);
    setRandomMenu(menu[randomIndex]);
  };

  const addToCart = (item) => {
    setCart((currentCart) => {
      const existingItem = currentCart.find((cartItem) => cartItem.name === item.name);

      if (existingItem) {
        return currentCart.map((cartItem) =>
          cartItem.name === item.name
            ? { ...cartItem, quantity: cartItem.quantity + 1 }
            : cartItem
        );
      }

      return [...currentCart, { ...item, quantity: 1 }];
    });
  };

  const changeQuantity = (name, amount) => {
    setCart((currentCart) =>
      currentCart
        .map((cartItem) =>
          cartItem.name === name
            ? { ...cartItem, quantity: cartItem.quantity + amount }
            : cartItem
        )
        .filter((cartItem) => cartItem.quantity > 0)
    );
  };

  const totalPrice = cart.reduce(
    (total, cartItem) => total + cartItem.price * cartItem.quantity,
    0
  );

  return (
    <div className="font-sarabun bg-brand-50 text-slate-800 leading-relaxed min-h-screen">
      <header className="bg-brand-700 text-white text-center px-4 py-10">
        <img
          src="/images/logo.png"
          alt="โลโก้ร้าน Hungry Bowl"
          className="w-30 h-30 mx-auto object-cover rounded-full border-4 border-white"
        />
        <h1 className="text-3xl font-bold mt-4">Hungry Bowl</h1>
        <p className="text-brand-100">อาหารตามสั่งรสมือแม่ หน้าโรงเรียน</p>
      </header>

      <main className="max-w-3xl mx-auto px-4 py-6 space-y-4">
        <section className="bg-white border border-brand-200 px-6 py-4 text-center">
          <h2 className="text-xl font-bold text-brand-700 mb-4">วันนี้กินอะไรดี</h2>
          <button
            type="button"
            onClick={randomizeMenu}
            className="bg-brand-600 text-white font-bold px-5 py-3 rounded-lg border border-brand-700 cursor-pointer"
          >
            🎲 สุ่มเมนูให้หน่อย
          </button>
          {randomMenu && (
            <p className="mt-4 font-bold text-brand-700">
              {randomMenu.name} - {randomMenu.price} บาท
            </p>
          )}
        </section>

        <section className="bg-white border border-brand-200 px-6 py-4">
          <h2 className="text-xl font-bold text-brand-700 mb-4">เมนูทั้งหมด</h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {menu.map((item) => (
              <MenuCard
                key={item.name}
                name={item.name}
                price={item.price}
                img={item.img}
                onAddToCart={addToCart}
              />
            ))}
          </div>
        </section>

        <section className="bg-white border border-brand-200 px-6 py-4">
          <h2 className="text-xl font-bold text-brand-700 mb-4">ตะกร้าอาหาร</h2>
          {cart.length === 0 ? (
            <p className="text-slate-500">ยังไม่มีรายการในตะกร้า</p>
          ) : (
            <>
              <div className="space-y-3">
                {cart.map((cartItem) => (
                  <div
                    key={cartItem.name}
                    className="flex items-center justify-between gap-3 border-b border-brand-100 pb-3"
                  >
                    <div>
                      <p className="font-bold">{cartItem.name}</p>
                      <p className="text-brand-700">{cartItem.price} บาท/จาน</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => changeQuantity(cartItem.name, -1)}
                        className="w-8 h-8 border border-brand-600 text-brand-700 cursor-pointer"
                        aria-label={`ลดจำนวน ${cartItem.name}`}
                      >
                        -
                      </button>
                      <span className="min-w-6 text-center font-bold">{cartItem.quantity}</span>
                      <button
                        type="button"
                        onClick={() => changeQuantity(cartItem.name, 1)}
                        className="w-8 h-8 border border-brand-600 text-brand-700 cursor-pointer"
                        aria-label={`เพิ่มจำนวน ${cartItem.name}`}
                      >
                        +
                      </button>
                    </div>
                  </div>
                ))}
              </div>
              <p className="text-right text-lg font-bold text-brand-700 mt-4">
                ราคารวม: {totalPrice} บาท
              </p>
            </>
          )}
        </section>
      </main>

      <footer className="text-center text-slate-500 p-4">
        <p>ร้านสมมติ สร้างด้วย React และ Tailwind CSS ในวิชา ว30259 ภาพอาหารเป็นภาพการ์ตูน</p>
      </footer>
    </div>
  );
}

export default App;
