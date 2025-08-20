// script.js
function updateRoomPreview() {
    const roomType = document.getElementById('room-type').value;
    const roomPreview = document.getElementById('room-preview');

    const roomDetails = {
        "Saffron(Premier twin)": {
            img: "https://www.on8bangkok.com/wp-content/uploads/2018/09/PTPL1-748x400.jpg",
            title: "Saffron(Premier twin)",
            description: "32 ตารางเมตร | รองรับ: 2 ท่าน",
            price: 2200
        },
        "Amber(Delux)": {
            img: "https://www.on8bangkok.com/wp-content/uploads/2022/10/Amber-Deluxe-King-room1-748x400.jpg",
            title: "Amber(Delux)",
            description: "40 ตารางเมตร | รองรับ: 3 ท่าน",
            price: 1700
        },
        "Saffron(Premier King)": {
            img: "https://www.on8bangkok.com/wp-content/uploads/2022/10/Saffron-Premier-King-room1-748x400.jpg",
            title: "Saffron(Premier King)",
            description: "50 ตารางเมตร | รองรับ: 4 ท่าน",
            price: 2200
        },
        "Tamarind (Superior) ": {
            img: "https://www.tamarindgardenhotel.com/wp-content/uploads/2018/12/image-promotion.jpg",
            title: "Tamarind(Superior)",
            description: "40 ตารางเมตร | รองรับ: 3 ท่าน",
            price: 1400
        }
    };

    const selected = roomDetails[roomType];
    if (!selected) {
        roomPreview.style.display = 'none';
        roomPreview.innerHTML = '';
        return;
    }

    roomPreview.innerHTML = `
        <img src="${selected.img}" alt="Room Preview">
        <div>
            <h3>${selected.title}</h3>
            <p>รายละเอียด: ${selected.description}</p>
            <p>ราคา: ${selected.price} บาท/วัน</p>
        </div>
    `;
    roomPreview.style.display = 'flex';

    calculateTotalPrice();
}

function calculateTotalPrice() {
    const checkinDate = document.getElementById('checkin-date').value;
    const checkoutDate = document.getElementById('checkout-date').value;

    if (checkinDate && checkoutDate) {
        const roomType = document.getElementById('room-type').value;
        const priceMap = {
            "Saffron(Premier twin)": 2200,
            "Amber(Delux)": 1700,
            "Saffron(Premier King)": 2200,
            "Tamarind (Superior) ": 1400
        };
        const roomPrice = priceMap[roomType];
        if (!roomPrice) return;

        const numRooms = document.getElementById('num-rooms').value;
        const numAdults = document.getElementById('num-adults').value;
        const numChildren = document.getElementById('num-children').value;

        const nights = calculateNights(checkinDate, checkoutDate);

        const totalPrice = roomPrice * numRooms * nights;

        // Calculate the cost of additional items
        const roomItems = document.getElementById('room-items').value;
        const numItems = document.getElementById('num-items').value;

        let itemPrices = {
            "ไม่มี": 0,
            "เตียงเสริม": 500,  // Extra bed price
            "อาหารเช้า": 200   // Breakfast price
        };

        const itemCost = itemPrices[roomItems] * numItems;

        const finalTotalPrice = totalPrice + itemCost;

        // Display the total price
        document.getElementById('total-price').textContent = `${finalTotalPrice} บาท`;
    }
}

function calculateNights(checkinDate, checkoutDate) {
    const checkin = new Date(checkinDate);
    const checkout = new Date(checkoutDate);
    const timeDiff = checkout - checkin;
    return timeDiff / (1000 * 3600 * 24); // Convert milliseconds to days
}

function cancelBooking() {
    // Redirect to the homepage (index.html)
    window.location.href = 'index.html';
}

function submitBooking() {
    // ดึงค่าจากฟอร์ม
    const customerName = document.getElementById('customer-name').value;
    const customerPhone = document.getElementById('customer-phone').value;
    const customerEmail = document.getElementById('customer-email').value;
    const checkinDate = document.getElementById('checkin-date').value;
    const checkoutDate = document.getElementById('checkout-date').value;
    const roomType = document.getElementById('room-type').value;
    const numRooms = document.getElementById('num-rooms').value;
    const numAdults = document.getElementById('num-adults').value;
    const numChildren = document.getElementById('num-children').value;
    const roomItems = document.getElementById('room-items') ? document.getElementById('room-items').value : "ไม่มี";
    const numItems = document.getElementById('num-items') ? document.getElementById('num-items').value : 0;

    // สุ่ม Booking Reference
    const bookingReference = `BR-${Math.random().toString(36).substr(2, 9).toUpperCase()}`;

    // สร้าง URL เพื่อส่งข้อมูลไปยังหน้าใบเสร็จ
    const receiptURL = `receipt.html?booking-reference=${encodeURIComponent(bookingReference)}&customerName=${encodeURIComponent(customerName)}&customerPhone=${encodeURIComponent(customerPhone)}&customerEmail=${encodeURIComponent(customerEmail)}&checkinDate=${encodeURIComponent(checkinDate)}&checkoutDate=${encodeURIComponent(checkoutDate)}&roomType=${encodeURIComponent(roomType)}&numRooms=${encodeURIComponent(numRooms)}&numAdults=${encodeURIComponent(numAdults)}&numChildren=${encodeURIComponent(numChildren)}&roomItems=${encodeURIComponent(roomItems)}&numItems=${encodeURIComponent(numItems)}`;

    // Redirect ไปยังหน้าใบเสร็จ
    window.location.href = receiptURL;
}


  
