import { useState } from "react";

// การ์ดเมนู 1 ใบ รับข้อมูลผ่าน props แล้วจำยอดหัวใจของตัวเองด้วย state
function MenuCard({ name, price, img, onAddToCart }) {
  const [likes, setLikes] = useState(0);

  return (
    <article className="bg-white border border-brand-200 p-3 text-center">
      <img src={`/images/${img}`} alt={name} className="w-full aspect-square object-cover" />
      <h3 className="font-bold mt-2">{name}</h3>
      <p className="text-brand-700">{price} บาท</p>
      <div className="mt-2 flex items-center justify-center gap-2">
        <button
          type="button"
          onClick={() => setLikes(likes + 1)}
          className="border border-brand-600 text-brand-700 px-3 py-1 hover:bg-brand-50 cursor-pointer"
          aria-label={`ถูกใจ ${name}`}
        >
          ❤️ {likes}
        </button>
        <button
          type="button"
          onClick={() => onAddToCart({ name, price })}
          className="border border-brand-600 bg-brand-600 text-white px-3 py-1 hover:bg-brand-700 cursor-pointer"
          aria-label={`เพิ่ม ${name} ลงตะกร้า`}
        >
          🛒
        </button>
      </div>
    </article>
  );
}

export default MenuCard;
