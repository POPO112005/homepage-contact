let scrollAmount = 0; // ค่าการเลื่อนปัจจุบัน
const scrollStep = 300; // ความกว้างที่เลื่อนแต่ละครั้ง
const gallery = document.querySelector('.gallery'); // เลือกแกลเลอรี

function scrollLeft() {
  scrollAmount -= scrollStep;
  if (scrollAmount < 0) scrollAmount = 0; // ไม่ให้เลื่อนไปเกินจุดเริ่มต้น
  gallery.style.transform = `translateX(-${scrollAmount}px)`; // ปรับตำแหน่งแกลเลอรี
}

function scrollRight() {
  const maxScroll = gallery.scrollWidth - gallery.clientWidth; // คำนวณขีดจำกัด
  scrollAmount += scrollStep;
  if (scrollAmount > maxScroll) scrollAmount = maxScroll; // ไม่ให้เลื่อนเกินขอบ
  gallery.style.transform = `translateX(-${scrollAmount}px)`; // ปรับตำแหน่งแกลเลอรี
}
