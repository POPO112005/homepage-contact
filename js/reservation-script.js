function generateBookingReference() {
    return 'BR-' + Math.random().toString(36).substr(2, 9).toUpperCase();
}

function getParams() {
    const params = new URLSearchParams(window.location.search);
    return {
        bookingReference: params.get('bookingReference'),
        checkinDate: params.get('checkinDate'),
        checkoutDate: params.get('checkoutDate'),
        roomType: params.get('roomType'),
        numRooms: parseInt(params.get('numRooms')) || 0,
        numAdults: parseInt(params.get('numAdults')) || 0,
        numChildren: parseInt(params.get('numChildren')) || 0,
        customerName: params.get('customerName'),
        customerPhone: params.get('customerPhone'),
        customerEmail: params.get('customerEmail'),
        roomItems: params.get('roomItems'),
        numItems: parseInt(params.get('numItems')) || 0,
    };
}

function calculateNights(checkinDate, checkoutDate) {
    const checkin = new Date(checkinDate);
    const checkout = new Date(checkoutDate);
    const timeDiff = checkout - checkin;
    return Math.max(0, timeDiff / (1000 * 3600 * 24));
}

function displayReceipt() {
    const bookingData = getParams();
    const bookingRef = generateBookingReference();
    const bookingDate = new Date().toLocaleDateString('th-TH');
    const checkinDate = new Date(bookingData.checkinDate).toLocaleDateString('th-TH');
    const checkoutDate = new Date(bookingData.checkoutDate).toLocaleDateString('th-TH');
    document.getElementById('customer-name').textContent = bookingData.customerName;
    document.getElementById('customer-phone').textContent = bookingData.customerPhone;
    document.getElementById('customer-email').textContent = bookingData.customerEmail;
    document.getElementById('booking-reference').textContent = bookingRef;
    document.getElementById('booking-date').textContent = bookingDate;
    document.getElementById('checkin-date').textContent = checkinDate;
    document.getElementById('checkout-date').textContent = checkoutDate;
    document.getElementById('room-type').textContent = bookingData.roomType;
    document.getElementById('num-rooms').textContent = bookingData.numRooms;
    document.getElementById('num-adults').textContent = bookingData.numAdults;
    document.getElementById('num-children').textContent = bookingData.numChildren;

    const nights = calculateNights(bookingData.checkinDate, bookingData.checkoutDate);
    document.getElementById('num-nights').textContent = nights;

    let roomPrice = 0;
    switch (bookingData.roomType) {
        case "Saffron": roomPrice = 2200; break;
        case "Amber": roomPrice = 1700; break;
        case "Premier King": roomPrice = 2200; break;
        case "Tamarind": roomPrice = 1400; break;
        default: roomPrice = 0;
    }

    const totalRoomPrice = roomPrice * bookingData.numRooms * nights;
    document.getElementById('room-price').textContent = `${roomPrice.toLocaleString()} บาท`;
    document.getElementById('room-total-price').textContent = `${totalRoomPrice.toLocaleString()} บาท`;

    const roomItems = bookingData.roomItems || "ไม่มี";
    const numItems = bookingData.numItems || 0;
    const itemPrices = {
        "ไม่มี": 0,
        "เตียงเสริม": 500,
        "อาหารเช้า": 150
    };
    const itemPrice = itemPrices[roomItems] || 0;
    const totalItemPrice = numItems * itemPrice;

    document.getElementById('room-items-details').textContent = roomItems;
    document.getElementById('num-items-details').textContent = `${numItems} รายการ`;
    document.getElementById('item-price-details').textContent = `${itemPrice.toLocaleString()} บาท`;
    document.getElementById('item-total-price-display').textContent = `${totalItemPrice.toLocaleString()} บาท`;

    const finalTotalPrice = totalRoomPrice + totalItemPrice;
    const vatAmount = finalTotalPrice * 0.07;
    const totalToPay = finalTotalPrice + vatAmount;

    document.getElementById('final-total-price').textContent = `${finalTotalPrice.toLocaleString()} บาท`;
    document.getElementById('vat-amount').textContent = `${vatAmount.toLocaleString()} บาท`;
    document.getElementById('total-to-pay').textContent = `${totalToPay.toLocaleString()} บาท`;
}

function printReceipt() {
    window.print();
}

window.onload = displayReceipt;

function displayReceipt() {
    const bookingData = getParams();
    const bookingRef = generateBookingReference(); // สุ่มเลขอ้างอิงการจอง
    const bookingDate = new Date().toLocaleDateString('th-TH');

    document.getElementById('customer-name').textContent = bookingData.customerName;
    document.getElementById('customer-phone').textContent = bookingData.customerPhone;
    document.getElementById('customer-email').textContent = bookingData.customerEmail;
    document.getElementById('booking-reference').textContent = bookingRef;
    document.getElementById('booking-date').textContent = bookingDate;
    document.getElementById('checkin-date').textContent = new Date(bookingData.checkinDate).toLocaleDateString('th-TH');
    document.getElementById('checkout-date').textContent = new Date(bookingData.checkoutDate).toLocaleDateString('th-TH');
    document.getElementById('room-type').textContent = bookingData.roomType;
    document.getElementById('num-rooms').textContent = bookingData.numRooms;
    document.getElementById('num-adults').textContent = bookingData.numAdults;
    document.getElementById('num-children').textContent = bookingData.numChildren;

    // คำนวณราคาและแสดงผล (โค้ดส่วนนี้ยังเหมือนเดิม)
}

