// Generate random tax ID
function generateTaxID() {
    const digits = Array.from({ length: 13 }, () => Math.floor(Math.random() * 10));
    return digits.join('');
}

// Function to extract query parameters from URL
function getQueryParams() {
    const params = new URLSearchParams(window.location.search);
    const queryParams = {};
    for (const [key, value] of params) {
        queryParams[key] = decodeURIComponent(value);
    }
    return queryParams;
}

// Calculate VAT and Final Total
function calculateVAT(total) {
    const vatRate = 0.07; // 7% VAT
    const vatAmount = total * vatRate;
    const finalAmount = total + vatAmount;
    return { vatAmount, finalAmount };
}

// Calculate number of nights
function calculateNights(checkinDate, checkoutDate) {
    if (!checkinDate || !checkoutDate) return 0;
    const checkin = new Date(checkinDate);
    const checkout = new Date(checkoutDate);
    return Math.max(0, (checkout - checkin) / (1000 * 3600 * 24));
}

// Populate receipt details
function populateReceipt() {
    const params = getQueryParams();

    // ดึง Booking Reference
    document.getElementById("booking-reference").textContent =
        params['booking-reference'] || `BR-${Math.random().toString(36).substr(2, 9).toUpperCase()}`;

    // ตั้งค่าข้อมูลลูกค้า
    document.getElementById("customer-name").textContent = params.customerName || "-";
    document.getElementById("customer-email").textContent = params.customerEmail || "-";

    // วันที่ออกใบเสร็จ
    const bookingDate = params.bookingDate || new Date().toISOString().split('T')[0];
    document.getElementById("receipt-date").textContent = bookingDate;

    // รายละเอียดห้องพัก
    const roomDetailsElement = document.getElementById("room-details");
    const roomType = params.roomType || "-";
    const numRooms = parseInt(params.numRooms) || 0;
    const numNights = calculateNights(params.checkinDate, params.checkoutDate);
    const roomPricePerNight = {
        Saffron: 2200,
        Amber: 1700,
        "Premier King": 2200,
        Tamarind: 1400
    }[roomType] || 0;

    const roomTotal = numRooms * numNights * roomPricePerNight;

    // รายการเพิ่มเติม
    const additionalItem = params.roomItems || "ไม่มี";
    const numItems = parseInt(params.numItems) || 0;
    const itemPrices = {
        "ไม่มี": 0,
        "เตียงเสริม": 500,
        "อาหารเช้า": 200
    };
    const itemCost = numItems * (itemPrices[additionalItem] || 0);

    // เพิ่มรายละเอียดในใบเสร็จ
    roomDetailsElement.innerHTML = `
        <tr>
            <td>${roomType} x ${numRooms} (คืน ${numNights} คืน)</td>
            <td style="text-align: right;">${roomTotal.toFixed(2)}</td>
        </tr>
        <tr>
            <td>${additionalItem} x ${numItems}</td>
            <td style="text-align: right;">${itemCost.toFixed(2)}</td>
        </tr>
    `;

    // คำนวณราคารวม
    const totalAmount = roomTotal + itemCost;
    const { vatAmount, finalAmount } = calculateVAT(totalAmount);

    document.getElementById("total-amount").textContent = totalAmount.toFixed(2);
    document.getElementById("vat-amount").textContent = vatAmount.toFixed(2);
    document.getElementById("final-amount").textContent = finalAmount.toFixed(2);

    // สร้างเลขผู้เสียภาษี
    document.getElementById("tax-id").textContent = generateTaxID();
}

function cancelBooking() {
    // Example redirect to the booking page (change this URL to your actual booking page URL)
    window.location.href = "booking.html";  // Replace with your booking page URL
}

// Initialize
populateReceipt();
