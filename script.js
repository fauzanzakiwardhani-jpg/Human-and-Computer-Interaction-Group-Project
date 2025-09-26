// Global variables shared across pages (will be passed via URL parameters)
let searchHistory = []; // Untuk simulasi rekomendasi personal
let selectedTrip = null; // Menyimpan trip yang dipilih untuk proses booking

// --- Simulated Data (Tidak ada perubahan di sini dari balasan sebelumnya) ---
const simulatedFlights = [
    {
        id: 'flight1', type: 'flight', operator: 'Garuda Indonesia', rating: 4.8, reviews: 500,
        from: 'Soekarno Hatta International Airport', to: 'Juanda', time: '07:00', arrivalTime: '08:30', duration: '1j 30m',
        price: 'Rp 850.000', image: 'assets/images/garuda-indonesia.png',
        fleet: 'Boeing 737', seatLayout: '3-3', capacity: '150 seats',
        facilities: ['Meal', 'In-flight Entertainment', 'WiFi'], reschedule: true, refund: true,
        convenienceFee: 15000
    },
    {
        id: 'flight2', type: 'flight', operator: 'Lion Air', rating: 3.9, reviews: 800,
        from: 'Soekarno Hatta International Airport', to: 'Juanda', time: '09:00', arrivalTime: '10:45', duration: '1j 45m',
        price: 'Rp 600.000', image: 'assets/images/lion-air.png',
        fleet: 'Airbus A320', seatLayout: '3-3', capacity: '180 seats',
        facilities: ['Snacks'], reschedule: false, refund: false,
        convenienceFee: 10000
    },
    {
        id: 'flight3', type: 'flight', operator: 'Citilink', rating: 4.2, reviews: 650,
        from: 'Soekarno Hatta International Airport', to: 'Juanda', time: '11:30', arrivalTime: '13:00', duration: '1j 30m',
        price: 'Rp 720.000', image: 'https://via.placeholder.com/150/008000/FFFFFF?text=Citilink',
        fleet: 'Airbus A320', seatLayout: '3-3', capacity: '180 seats',
        facilities: ['Snacks'], reschedule: true, refund: false,
        convenienceFee: 12000
    },
    {
        id: 'flight4', type: 'flight', operator: 'Batik Air', rating: 4.5, reviews: 750,
        from: 'Juanda', to: 'Soekarno Hatta International Airport', time: '14:00', arrivalTime: '15:30', duration: '1j 30m',
        price: 'Rp 800.000', image: 'https://via.placeholder.com/150/8B0000/FFFFFF?text=BatikAir',
        fleet: 'Boeing 737', seatLayout: '3-3', capacity: '150 seats',
        facilities: ['Meal', 'In-flight Entertainment'], reschedule: true, refund: true,
        convenienceFee: 14000
    },
    {
        id: 'flight5', type: 'flight', operator: 'Garuda Indonesia', rating: 4.8, reviews: 500,
        from: 'Ngurah Rai International Airport', to: 'Soekarno Hatta International Airport', time: '10:00', arrivalTime: '11:45', duration: '1j 45m',
        price: 'Rp 1.200.000', image: 'assets/images/garuda-indonesia.png',
        fleet: 'Airbus A330', seatLayout: '2-4-2', capacity: '250 seats',
        facilities: ['Meal', 'In-flight Entertainment', 'WiFi'], reschedule: true, refund: true,
        convenienceFee: 20000
    },
    {
        id: 'flight6', type: 'flight', operator: 'Lion Air', rating: 3.8, reviews: 600,
        from: 'Ngurah Rai International Airport', to: 'Juanda', time: '13:00', arrivalTime: '14:00', duration: '1j 0m',
        price: 'Rp 550.000', image: 'assets/images/lion-air.png',
        fleet: 'Airbus A320', seatLayout: '3-3', capacity: '180 seats',
        facilities: ['Snacks'], reschedule: false, refund: false,
        convenienceFee: 9000
    },
    {
        id: 'flight7', type: 'flight', operator: 'Batik Air', rating: 4.4, reviews: 450,
        from: 'Juanda', to: 'Ngurah Rai International Airport', time: '08:00', arrivalTime: '09:00', duration: '1j 0m',
        price: 'Rp 680.000', image: 'https://via.placeholder.com/150/8B0000/FFFFFF?text=BatikAir',
        fleet: 'Boeing 737', seatLayout: '3-3', capacity: '150 seats',
        facilities: ['Meal'], reschedule: true, refund: false,
        convenienceFee: 11000
    },
    {
        id: 'flight8', type: 'flight', operator: 'Garuda Indonesia', rating: 4.9, reviews: 700,
        from: 'Soekarno Hatta International Airport', to: 'Adisutjipto International Airport', time: '15:00', arrivalTime: '16:10', duration: '1j 10m',
        price: 'Rp 950.000', image: 'assets/images/garuda-indonesia.png',
        fleet: 'Boeing 737', seatLayout: '3-3', capacity: '150 seats',
        facilities: ['Meal', 'In-flight Entertainment'], reschedule: true, refund: true,
        convenienceFee: 16000
    },
    {
        id: 'flight9', type: 'flight', operator: 'Citilink', rating: 4.1, reviews: 580,
        from: 'Adisutjipto International Airport', to: 'Soekarno Hatta International Airport', time: '17:30', arrivalTime: '18:40', duration: '1j 10m',
        price: 'Rp 690.000', image: 'https://via.placeholder.com/150/008000/FFFFFF?text=Citilink',
        fleet: 'Airbus A320', seatLayout: '3-3', capacity: '180 seats',
        facilities: ['Snacks'], reschedule: false, refund: false,
        convenienceFee: 10500
    },
    {
        id: 'flight10', type: 'flight', operator: 'Lion Air', rating: 3.7, reviews: 720,
        from: 'Soekarno Hatta International Airport', to: 'Sultan Hasanuddin Airport', time: '06:00', arrivalTime: '09:30', duration: '3j 30m',
        price: 'Rp 1.100.000', image: 'assets/images/lion-air.png',
        fleet: 'Boeing 737', seatLayout: '3-3', capacity: '180 seats',
        facilities: ['Snacks'], reschedule: false, refund: false,
        convenienceFee: 15000
    },
    {
        id: 'flight11', type: 'flight', operator: 'Garuda Indonesia', rating: 4.7, reviews: 650,
        from: 'Sultan Hasanuddin Airport', to: 'Ngurah Rai International Airport', time: '10:00', arrivalTime: '11:40', duration: '1j 40m',
        price: 'Rp 780.000', image: 'assets/images/garuda-indonesia.png',
        fleet: 'Airbus A320', seatLayout: '3-3', capacity: '150 seats',
        facilities: ['Meal'], reschedule: true, refund: true,
        convenienceFee: 12000
    },
    {
        id: 'flight12', type: 'flight', operator: 'Batik Air', rating: 4.3, reviews: 510,
        from: 'Husein Sastranegara International Airport', to: 'Ngurah Rai International Airport', time: '09:00', arrivalTime: '10:30', duration: '1j 30m',
        price: 'Rp 700.000', image: 'https://via.placeholder.com/150/8B0000/FFFFFF?text=BatikAir',
        fleet: 'Airbus A320', seatLayout: '3-3', capacity: '150 seats',
        facilities: ['Snacks'], reschedule: false, refund: true,
        convenienceFee: 10000
    },
    {
        id: 'flight13', type: 'flight', operator: 'Citilink', rating: 4.0, reviews: 480,
        from: 'Ngurah Rai International Airport', to: 'Husein Sastranegara International Airport', time: '14:00', arrivalTime: '15:30', duration: '1j 30m',
        price: 'Rp 650.000', image: 'https://via.placeholder.com/150/008000/FFFFFF?text=Citilink',
        fleet: 'Airbus A320', seatLayout: '3-3', capacity: '180 seats',
        facilities: ['Snacks'], reschedule: true, refund: false,
        convenienceFee: 9500
    },
    {
        id: 'flight14', type: 'flight', operator: 'Garuda Indonesia', rating: 4.9, reviews: 600,
        from: 'Juanda', to: 'Adisutjipto International Airport', time: '10:00', arrivalTime: '11:00', duration: '1j 0m',
        price: 'Rp 550.000', image: 'assets/images/garuda-indonesia.png',
        fleet: 'Boeing 737', seatLayout: '3-3', capacity: '150 seats',
        facilities: ['Meal'], reschedule: true, refund: true,
        convenienceFee: 10000
    },
    {
        id: 'flight15', type: 'flight', operator: 'Lion Air', rating: 3.6, reviews: 700,
        from: 'Adisutjipto International Airport', to: 'Juanda', time: '12:00', arrivalTime: '13:00', duration: '1j 0m',
        price: 'Rp 480.000', image: 'assets/images/lion-air.png',
        fleet: 'Airbus A320', seatLayout: '3-3', capacity: '180 seats',
        facilities: ['Snacks'], reschedule: false, refund: false,
        convenienceFee: 8000
    }
];

const simulatedHotels = [
    {
        id: 'hotel1', type: 'hotel', operator: 'Grand Hyatt Jakarta', rating: 4.9, reviews: 1200,
        destination: 'Jakarta', price: 'Rp 2.500.000', image: 'assets/images/grand-hyatt-jakarta.jpg',
        roomType: 'Deluxe King', facilities: ['Gym', 'Pool', 'Restaurant', 'Spa', 'Free WiFi'],
        checkinPolicy: '14:00', checkoutPolicy: '12:00',
        convenienceFee: 25000
    },
    {
        id: 'hotel2', type: 'hotel', operator: 'Aston Kuta Hotel', rating: 4.5, reviews: 900,
        destination: 'Bali', price: 'Rp 750.000', image: 'assets/images/aston-kuta-hotel.jpg',
        roomType: 'Superior Twin', facilities: ['Pool', 'Restaurant', 'Beach Access'],
        checkinPolicy: '15:00', checkoutPolicy: '12:00',
        convenienceFee: 10000
    },
    {
        id: 'hotel3', type: 'hotel', operator: 'Pullman Bandung Grand Central', rating: 4.7, reviews: 800,
        destination: 'Bandung', price: 'Rp 1.500.000', image: 'https://via.placeholder.com/150/6A5ACD/FFFFFF?text=Pullman',
        roomType: 'Executive Suite', facilities: ['Pool', 'Restaurant', 'Gym', 'Free WiFi'],
        checkinPolicy: '14:00', checkoutPolicy: '12:00',
        convenienceFee: 18000
    },
    {
        id: 'hotel4', type: 'hotel', operator: 'The Alana Hotel Yogyakarta', rating: 4.6, reviews: 700,
        destination: 'Yogyakarta', price: 'Rp 650.000', image: 'https://via.placeholder.com/150/FF69B4/FFFFFF?text=Alana',
        roomType: 'Standard Double', facilities: ['Pool', 'Restaurant', 'Free WiFi'],
        checkinPolicy: '14:00', checkoutPolicy: '12:00',
        convenienceFee: 9000
    },
    {
        id: 'hotel5', type: 'hotel', operator: 'Novotel Surabaya Hotel & Suites', rating: 4.3, reviews: 600,
        destination: 'Surabaya', price: 'Rp 850.000', image: 'https://via.placeholder.com/150/800000/FFFFFF?text=Novotel',
        roomType: 'Premier King', facilities: ['Pool', 'Restaurant', 'Gym', 'Free WiFi'],
        checkinPolicy: '14:00', checkoutPolicy: '12:00',
        convenienceFee: 12000
    },
    {
        id: 'hotel6', type: 'hotel', operator: 'Four Points by Sheraton Makassar', rating: 4.5, reviews: 550,
        destination: 'Makassar', price: 'Rp 900.000', image: 'https://via.placeholder.com/150/000080/FFFFFF?text=FourPoints',
        roomType: 'Classic Room', facilities: ['Pool', 'Restaurant', 'Free WiFi'],
        checkinPolicy: '14:00', checkoutPolicy: '12:00',
        convenienceFee: 13000
    },
    {
        id: 'hotel7', type: 'hotel', operator: 'Grand Dafam Imperial Trawas', rating: 4.2, reviews: 300,
        destination: 'Malang', price: 'Rp 500.000', image: 'https://via.placeholder.com/150/FFD700/000000?text=Dafam',
        roomType: 'Deluxe Room', facilities: ['Pool', 'Restaurant', 'View'],
        checkinPolicy: '14:00', checkoutPolicy: '12:00',
        convenienceFee: 8000
    },
    {
        id: 'hotel8', type: 'hotel', operator: 'Hotel Santika Premiere Bintaro', rating: 4.6, reviews: 700,
        destination: 'Jakarta', price: 'Rp 1.100.000', image: 'https://via.placeholder.com/150/8B4513/FFFFFF?text=Santika',
        roomType: 'Executive Room', facilities: ['Gym', 'Restaurant', 'Meeting Rooms'],
        checkinPolicy: '14:00', checkoutPolicy: '12:00',
        convenienceFee: 15000
    }
];

const simulatedBusResults = [
    {
        id: 'bus1', type: 'bus', operator: 'PO Maju Jaya', rating: 4.7, reviews: 210,
        from: 'Jakarta', to: 'Bandung', time: '08:00', arrivalTime: '12:00', duration: '4j',
        price: 'Rp 150.000', image: 'assets/images/bus-maju-jaya.jpg',
        fleet: 'Executive Bus', seatLayout: '2-2', capacity: '40 seats',
        facilities: ['AC', 'Reclining Seat', 'Toilet'], reschedule: false, refund: false,
        convenienceFee: 7500
    },
    {
        id: 'bus2', type: 'bus', operator: 'Bus Cepat Express', rating: 4.3, reviews: 155,
        from: 'Jakarta', to: 'Bandung', time: '09:00', arrivalTime: '13:30', duration: '4j 30m',
        price: 'Rp 130.000', image: 'assets/images/bus-cepat-express.jpg',
        fleet: 'Economy Bus', seatLayout: '2-2', capacity: '50 seats',
        facilities: ['AC', 'USB Plug'], reschedule: true, refund: false,
        convenienceFee: 7500
    },
    {
        id: 'bus3', type: 'bus', operator: 'Trans Mandiri', rating: 4.9, reviews: 305,
        from: 'Jakarta', to: 'Bandung', time: '10:00', arrivalTime: '14:00', duration: '4j',
        price: 'Rp 180.000', image: 'assets/images/bus-trans-mandiri.jpg',
        fleet: 'Luxury Bus', seatLayout: '1-2', capacity: '30 seats',
        facilities: ['AC', 'Reclining Seat', 'Toilet', 'USB Plug', 'Snacks', 'WiFi'], reschedule: true, refund: true,
        convenienceFee: 7500
    },
    {
        id: 'bus4', type: 'bus', operator: 'PO Rosalia Indah', rating: 4.6, reviews: 350,
        from: 'Jakarta', to: 'Yogyakarta', time: '19:00', arrivalTime: '04:00', duration: '9j',
        price: 'Rp 220.000', image: 'https://via.placeholder.com/150/800080/FFFFFF?text=Rosalia',
        fleet: 'Super Executive', seatLayout: '2-1', capacity: '30 seats',
        facilities: ['AC', 'Reclining Seat', 'Toilet', 'Bantal', 'Selimut', 'Makan'], reschedule: true, refund: true,
        convenienceFee: 10000
    },
    {
        id: 'bus5', type: 'bus', operator: 'PO Sinar Jaya', rating: 4.2, reviews: 280,
        from: 'Yogyakarta', to: 'Jakarta', time: '18:00', arrivalTime: '03:00', duration: '9j',
        price: 'Rp 200.000', image: 'https://via.placeholder.com/150/00BFFF/FFFFFF?text=SinarJaya',
        fleet: 'Executive', seatLayout: '2-2', capacity: '40 seats',
        facilities: ['AC', 'Reclining Seat', 'Toilet'], reschedule: false, refund: false,
        convenienceFee: 9000
    },
    {
        id: 'bus6', type: 'bus', operator: 'PO Harapan Jaya', rating: 4.5, reviews: 200,
        from: 'Surabaya', to: 'Malang', time: '10:00', arrivalTime: '12:00', duration: '2j',
        price: 'Rp 60.000', image: 'https://via.placeholder.com/150/FF8C00/FFFFFF?text=HarapanJaya',
        fleet: 'Ekonomi AC', seatLayout: '2-2', capacity: '50 seats',
        facilities: ['AC'], reschedule: false, refund: false,
        convenienceFee: 3000
    },
    {
        id: 'bus7', type: 'bus', operator: 'PO Restu', rating: 4.0, reviews: 150,
        from: 'Malang', to: 'Surabaya', time: '14:00', arrivalTime: '16:00', duration: '2j',
        price: 'Rp 55.000', image: 'https://via.placeholder.com/150/ADFF2F/000000?text=Restu',
        fleet: 'Ekonomi', seatLayout: '2-3', capacity: '60 seats',
        facilities: [], reschedule: false, refund: false,
        convenienceFee: 2500
    },
    {
        id: 'bus8', type: 'bus', operator: 'PO Pahala Kencana', rating: 4.7, reviews: 280,
        from: 'Bandung', to: 'Yogyakarta', time: '20:00', arrivalTime: '06:00', duration: '10j',
        price: 'Rp 250.000', image: 'https://via.placeholder.com/150/4B0082/FFFFFF?text=PahalaKencana',
        fleet: 'Executive', seatLayout: '2-2', capacity: '40 seats',
        facilities: ['AC', 'Reclining Seat', 'Toilet', 'Makan'], reschedule: true, refund: true,
        convenienceFee: 11000
    },
    {
        id: 'bus9', type: 'bus', operator: 'PO Shantika', rating: 4.4, reviews: 190,
        from: 'Yogyakarta', to: 'Semarang', time: '09:00', arrivalTime: '11:30', duration: '2j 30m',
        price: 'Rp 70.000', image: 'https://via.placeholder.com/150/CD853F/FFFFFF?text=Shantika',
        fleet: 'Bisnis AC', seatLayout: '2-2', capacity: '50 seats',
        facilities: ['AC'], reschedule: false, refund: false,
        convenienceFee: 3500
    },
    {
        id: 'bus10', type: 'bus', operator: 'PO Raya', rating: 4.6, reviews: 180,
        from: 'Semarang', to: 'Solo', time: '13:00', arrivalTime: '15:00', duration: '2j',
        price: 'Rp 50.000', image: 'https://via.placeholder.com/150/00CED1/FFFFFF?text=Raya',
        fleet: 'Ekonomi AC', seatLayout: '2-2', capacity: '50 seats',
        facilities: ['AC'], reschedule: false, refund: false,
        convenienceFee: 2500
    },
    {
        id: 'bus11', type: 'bus', operator: 'PO Gunung Harta', rating: 4.8, reviews: 250,
        from: 'Denpasar', to: 'Surabaya', time: '17:00', arrivalTime: '23:00', duration: '6j',
        price: 'Rp 180.000', image: 'https://via.placeholder.com/150/228B22/FFFFFF?text=GunungHarta',
        fleet: 'Executive', seatLayout: '2-2', capacity: '40 seats',
        facilities: ['AC', 'Reclining Seat', 'Makan'], reschedule: true, refund: true,
        convenienceFee: 9000
    },
    {
        id: 'bus12', type: 'bus', operator: 'PO Sugeng Rahayu', rating: 4.1, reviews: 300,
        from: 'Surabaya', to: 'Denpasar', time: '07:00', arrivalTime: '13:00', duration: '6j',
        price: 'Rp 160.000', image: 'https://via.placeholder.com/150/FF1493/FFFFFF?text=SugengRahayu',
        fleet: 'Cepat AC', seatLayout: '2-2', capacity: '50 seats',
        facilities: ['AC'], reschedule: false, refund: false,
        convenienceFee: 8000
    },
    {
        id: 'bus13', type: 'bus', operator: 'PO Budiman', rating: 4.5, reviews: 170,
        from: 'Bandung', to: 'Tasikmalaya', time: '14:00', arrivalTime: '17:00', duration: '3j',
        price: 'Rp 75.000', image: 'https://via.placeholder.com/150/A52A2A/FFFFFF?text=Budiman',
        fleet: 'Bisnis AC', seatLayout: '2-2', capacity: '45 seats',
        facilities: ['AC'], reschedule: false, refund: false,
        convenienceFee: 3800
    }
];

const simulatedTrains = [
    {
        id: 'train1', type: 'train', operator: 'KAI Commuter', rating: 4.5, reviews: 400,
        from: 'Gambir', to: 'Bandung', time: '07:00', arrivalTime: '10:00', duration: '3j',
        price: 'Rp 120.000', image: 'assets/images/kai-commuter.png',
        fleet: 'Ekonomi AC', seatLayout: '2-2', capacity: '80 seats',
        facilities: ['AC', 'Toilet'], reschedule: true, refund: false,
        convenienceFee: 5000
    },
    {
        id: 'train2', type: 'train', operator: 'KAI Argo', rating: 4.9, reviews: 700,
        from: 'Gambir', to: 'Yogyakarta', time: '08:00', arrivalTime: '16:00', duration: '8j',
        price: 'Rp 280.000', image: 'assets/images/kai-argo.png',
        fleet: 'Eksekutif', seatLayout: '2-2', capacity: '50 seats',
        facilities: ['AC', 'Reclining Seat', 'Toilet', 'Dining Car'], reschedule: true, refund: true,
        convenienceFee: 10000
    },
    {
        id: 'train3', type: 'train', operator: 'KAI Ekonomi', rating: 4.0, reviews: 250,
        from: 'Bandung', to: 'Gambir', time: '11:00', arrivalTime: '14:00', duration: '3j',
        price: 'Rp 100.000', image: 'https://via.placeholder.com/150/808080/FFFFFF?text=KAI+Ekonomi',
        fleet: 'Ekonomi', seatLayout: '3-2', capacity: '100 seats',
        facilities: ['Toilet'], reschedule: false, refund: false,
        convenienceFee: 4000
    },
    {
        id: 'train4', type: 'train', operator: 'KAI Malabar', rating: 4.7, reviews: 300,
        from: 'Yogyakarta', to: 'Malang Kota Lama', time: '13:00', arrivalTime: '20:00', duration: '7j',
        price: 'Rp 180.000', image: 'https://via.placeholder.com/150/0000FF/FFFFFF?text=KAI+Malabar',
        fleet: 'Eksekutif', seatLayout: '2-2', capacity: '50 seats',
        facilities: ['AC', 'Reclining Seat', 'Toilet', 'Dining Car'], reschedule: true, refund: true,
        convenienceFee: 9000
    },
    {
        id: 'train5', type: 'train', operator: 'KAI Bima', rating: 4.8, reviews: 400,
        from: 'Surabaya Gubeng', to: 'Gambir', time: '19:00', arrivalTime: '06:00', duration: '11j',
        price: 'Rp 350.000', image: 'https://via.placeholder.com/150/00008B/FFFFFF?text=KAI+Bima',
        fleet: 'Eksekutif', seatLayout: '2-2', capacity: '50 seats',
        facilities: ['AC', 'Reclining Seat', 'Toilet', 'Dining Car'], reschedule: true, refund: true,
        convenienceFee: 12000
    },
    {
        id: 'train6', type: 'train', operator: 'KAI Sri Tanjung', rating: 4.1, reviews: 220,
        from: 'Yogyakarta', to: 'Surabaya Gubeng', time: '07:00', arrivalTime: '13:00', duration: '6j',
        price: 'Rp 110.000', image: 'https://via.placeholder.com/150/20B2AA/FFFFFF?text=KAI+Sri',
        fleet: 'Ekonomi AC', seatLayout: '3-2', capacity: '100 seats',
        facilities: ['AC', 'Toilet'], reschedule: false, refund: false,
        convenienceFee: 4500
    },
    {
        id: 'train7', type: 'train', operator: 'KAI Sembrani', rating: 4.9, reviews: 550,
        from: 'Semarang Tawang', to: 'Gambir', time: '09:00', arrivalTime: '14:00', duration: '5j',
        price: 'Rp 200.000', image: 'https://via.placeholder.com/150/D2B48C/000000?text=KAI+Sembrani',
        fleet: 'Eksekutif', seatLayout: '2-2', capacity: '50 seats',
        facilities: ['AC', 'Reclining Seat', 'Toilet', 'WiFi'], reschedule: true, refund: true,
        convenienceFee: 8000
    },
    {
        id: 'train8', type: 'train', operator: 'KAI Taksaka', rating: 4.8, reviews: 450,
        from: 'Gambir', to: 'Yogyakarta', time: '10:00', arrivalTime: '17:00', duration: '7j',
        price: 'Rp 260.000', image: 'https://via.placeholder.com/150/B0C4DE/000000?text=KAI+Taksaka',
        fleet: 'Eksekutif', seatLayout: '2-2', capacity: '50 seats',
        facilities: ['AC', 'Reclining Seat', 'WiFi'], reschedule: true, refund: true,
        convenienceFee: 9500
    },
    {
        id: 'train9', type: 'train', operator: 'KAI Argo Wilis', rating: 4.7, reviews: 380,
        from: 'Bandung', to: 'Surabaya Gubeng', time: '08:00', arrivalTime: '17:00', duration: '9j',
        price: 'Rp 220.000', image: 'https://via.placeholder.com/150/4682B4/FFFFFF?text=KAI+Wilis',
        fleet: 'Eksekutif', seatLayout: '2-2', capacity: '50 seats',
        facilities: ['AC', 'Reclining Seat', 'Dining Car'], reschedule: true, refund: true,
        convenienceFee: 9000
    },
    {
        id: 'train10', type: 'train', operator: 'KAI Sancaka', rating: 4.5, reviews: 310,
        from: 'Yogyakarta', to: 'Surabaya Gubeng', time: '14:00', arrivalTime: '19:00', duration: '5j',
        price: 'Rp 160.000', image: 'https://via.placeholder.com/150/6A5ACD/FFFFFF?text=KAI+Sancaka',
        fleet: 'Eksekutif', seatLayout: '2-2', capacity: '50 seats',
        facilities: ['AC', 'Reclining Seat'], reschedule: true, refund: false,
        convenienceFee: 7000
    },
    {
        id: 'train11', type: 'train', operator: 'KAI Kutojaya Utara', rating: 4.0, reviews: 200,
        from: 'Solo Balapan', to: 'Pasar Senen', time: '21:00', arrivalTime: '06:00', duration: '9j',
        price: 'Rp 140.000', image: 'https://via.placeholder.com/150/008080/FFFFFF?text=KAI+Kutojaya',
        fleet: 'Ekonomi AC', seatLayout: '3-2', capacity: '100 seats',
        facilities: ['AC', 'Toilet'], reschedule: false, refund: false,
        convenienceFee: 6000
    },
    {
        id: 'train12', type: 'train', operator: 'KAI Fajar Utama Yogya', rating: 4.6, reviews: 350,
        from: 'Yogyakarta', to: 'Pasar Senen', time: '07:00', arrivalTime: '15:00', duration: '8j',
        price: 'Rp 190.000', image: 'https://via.placeholder.com/150/8B0000/FFFFFF?text=KAI+Fajar',
        fleet: 'Eksekutif', seatLayout: '2-2', capacity: '50 seats',
        facilities: ['AC', 'Reclining Seat', 'Dining Car'], reschedule: true, refund: true,
        convenienceFee: 8500
    }
];

const simulatedFerries = [
    {
        id: 'ferry1', type: 'ferry', operator: 'ASDP Ferry', rating: 4.1, reviews: 180,
        from: 'Merak', to: 'Bakauheni', time: '08:00', arrivalTime: '11:00', duration: '3j',
        price: 'Rp 50.000', image: 'assets/images/asdp-ferry.png',
        fleet: 'KMP Portlink', seatLayout: 'Open Deck', capacity: '1000 pax',
        facilities: ['Toilet', 'Cafetaria'], reschedule: false, refund: false,
        convenienceFee: 3000
    },
    {
        id: 'ferry2', type: 'ferry', operator: 'Kapal Cepat Express', rating: 4.6, reviews: 90,
        from: 'Gilimanuk', to: 'Ketapang', time: '10:00', arrivalTime: '10:45', duration: '0j 45m',
        price: 'Rp 80.000', image: 'assets/images/kapal-cepat-express.png',
        fleet: 'Fast Boat', seatLayout: 'Cabin', capacity: '200 pax',
        facilities: ['AC', 'Toilet'], reschedule: true, refund: false,
        convenienceFee: 5000
    },
    {
        id: 'ferry3', type: 'ferry', operator: 'ASDP Ferry', rating: 3.8, reviews: 120,
        from: 'Bakauheni', to: 'Merak', time: '13:00', arrivalTime: '16:00', duration: '3j',
        price: 'Rp 50.000', image: 'assets/images/asdp-ferry.png',
        fleet: 'KMP Express', seatLayout: 'Open Deck', capacity: '900 pax',
        facilities: ['Toilet', 'Musholla'], reschedule: false, refund: false,
        convenienceFee: 3000
    },
    {
        id: 'ferry4', type: 'ferry', operator: 'Kapal Cepat Sanur', rating: 4.8, reviews: 150,
        from: 'Sanur', to: 'Nusa Penida', time: '09:00', arrivalTime: '09:30', duration: '0j 30m',
        price: 'Rp 100.000', image: 'https://via.placeholder.com/150/FFA07A/FFFFFF?text=Sanur',
        fleet: 'Speedboat', seatLayout: 'Cabin', capacity: '80 pax',
        facilities: ['Life Vest'], reschedule: true, refund: false,
        convenienceFee: 7000
    },
    {
        id: 'ferry5', type: 'ferry', operator: 'Pelni', rating: 4.0, reviews: 200,
        from: 'Makassar', to: 'Balikpapan', time: '20:00', arrivalTime: '08:00', duration: '12j',
        price: 'Rp 150.000', image: 'https://via.placeholder.com/150/483D8B/FFFFFF?text=Pelni',
        fleet: 'KM Kelud', seatLayout: 'Bunk Bed', capacity: '2000 pax',
        facilities: ['Restoran', 'Musholla', 'Klinik'], reschedule: false, refund: true,
        convenienceFee: 8000
    },
    {
        id: 'ferry6', type: 'ferry', operator: 'ASDP Ferry', rating: 4.2, reviews: 90,
        from: 'Padangbai', to: 'Lembar', time: '11:00', arrivalTime: '15:00', duration: '4j',
        price: 'Rp 65.000', image: 'assets/images/asdp-ferry.png',
        fleet: 'KMP Gili Raje', seatLayout: 'Open Deck', capacity: '800 pax',
        facilities: ['Toilet'], reschedule: false, refund: false,
        convenienceFee: 3500
    },
    {
        id: 'ferry7', type: 'ferry', operator: 'Kapal Cepat Sanur', rating: 4.7, reviews: 80,
        from: 'Nusa Penida', to: 'Sanur', time: '16:00', arrivalTime: '16:30', duration: '0j 30m',
        price: 'Rp 100.000', image: 'https://via.placeholder.com/150/FFA07A/FFFFFF?text=Sanur',
        fleet: 'Speedboat', seatLayout: 'Cabin', capacity: '80 pax',
        facilities: ['Life Vest'], reschedule: true, refund: false,
        convenienceFee: 7000
    },
    {
        id: 'ferry8', type: 'ferry', operator: 'Pelni', rating: 3.9, reviews: 180,
        from: 'Balikpapan', to: 'Makassar', time: '15:00', arrivalTime: '03:00', duration: '12j',
        price: 'Rp 150.000', image: 'https://via.placeholder.com/150/483D8B/FFFFFF?text=Pelni',
        fleet: 'KM Labobar', seatLayout: 'Bunk Bed', capacity: '2000 pax',
        facilities: ['Restoran', 'Musholla'], reschedule: false, refund: true,
        convenienceFee: 8000
    },
    {
        id: 'ferry9', type: 'ferry', operator: 'Kapal Feri', rating: 3.5, reviews: 50,
        from: 'Ketapang', to: 'Gilimanuk', time: '12:00', arrivalTime: '12:45', duration: '0j 45m',
        price: 'Rp 75.000', image: 'https://via.placeholder.com/150/6495ED/FFFFFF?text=Ferry',
        fleet: 'Kapal Roro', seatLayout: 'Open Deck', capacity: '1500 pax',
        facilities: ['Toilet'], reschedule: false, refund: false,
        convenienceFee: 2800
    }
];


const simulatedFerryRoutes = {
    'merak': ['bakauheni'],
    'gilimanuk': ['ketapang'],
    'bakauheni': ['merak'],
    'ketapang': ['gilimanuk'],
    'padangbai': ['lembar'],
    'lembar': ['padangbai'],
    'sanur': ['nusa penida'],
    'nusa penida': ['sanur'],
    'makassar': ['balikpapan'],
    'balikpapan': ['makassar']
};

const simulatedRecommendations = [
    {
        id: 'rec1', type: 'bus', title: 'Tiket Bus Jakarta - Yogyakarta',
        description: 'Perjalanan nyaman dengan operator rating tinggi.',
        image: 'assets/images/rec-bus-yogya.jpg',
        price: 'Mulai Rp 200.000'
    },
    {
        id: 'rec2', type: 'hotel', title: 'Hotel Pilihan di Bali',
        description: 'Diskon spesial untuk liburan Anda di Bali.',
        image: 'assets/images/rec-hotel-bali.jpg',
        price: 'Mulai Rp 450.000/malam'
    },
    {
        id: 'rec3', type: 'ferry', title: 'Ferry Surabaya - Lombok',
        description: 'Jelajahi keindahan Lombok dengan rute ferry populer.',
        image: 'assets/images/rec-ferry-lombok.jpg',
        price: 'Mulai Rp 120.000'
    }
];

const popularAirports = [
    { name: "Soekarno Hatta International Airport", code: "CGK", city: "Jakarta", country: "Indonesia", icon: "plane" },
    { name: "Ngurah Rai International Airport", code: "DPS", city: "Denpasar, Bali", country: "Indonesia", icon: "plane" },
    { name: "Changi Intl", code: "SIN", city: "Singapore", country: "Singapore", icon: "plane" },
    { name: "Kuala Lumpur (All Airports)", code: "KUL", city: "Kuala Lumpur", country: "Malaysia", icon: "plane" },
    { name: "Suvarnabhumi Airport", code: "BKK", city: "Bangkok", country: "Thailand", icon: "plane" },
    { name: "Juanda", code: "SUB", city: "Surabaya", country: "Indonesia", icon: "plane" },
    { name: "Kualanamu International Airport", code: "KNO", city: "Medan", country: "Indonesia", icon: "plane" },
    { name: "Tokyo (All Airports)", code: "TYO", city: "Tokyo", country: "Japan", icon: "plane" },
    { name: "Husein Sastranegara International Airport", code: "BDO", city: "Bandung", country: "Indonesia", icon: "plane" },
    { name: "Adisutjipto International Airport", code: "JOG", city: "Yogyakarta", country: "Indonesia", icon: "plane" },
    { name: "Sultan Hasanuddin Airport", code: "UPG", city: "Makassar", country: "Indonesia", icon: "plane" }
];

const popularCitiesList = [ // For Bus & Hotel Destinations
    { name: "Jakarta", type: "City", region: "Indonesia", hotels: 8402, buses: "All terminals", icon: "city" },
    { name: "Bandung", type: "City", region: "West Java, Indonesia", hotels: 4653, buses: "All terminals", icon: "city" },
    { name: "Yogyakarta", type: "City", region: "Special Region of Yogyakarta, Indonesia", hotels: 3183, buses: "All terminals", icon: "city" },
    { name: "Surabaya", type: "City", region: "East Java, Indonesia", hotels: 2500, buses: "All terminals", icon: "city" },
    { name: "Bali", type: "Region", region: "Indonesia", hotels: 16251, buses: "All terminals", icon: "umbrella-beach" },
    { name: "Singapore", type: "City", region: "Singapore", hotels: 915, buses: "All terminals", icon: "city" },
    { name: "Kuala Lumpur", type: "City", region: "Malaysia", hotels: 700, buses: "All terminals", icon: "city" },
    { name: "Bangkok", type: "City", region: "Thailand", hotels: 1500, buses: "All terminals", icon: "city" },
    { name: "Semarang", type: "City", region: "Central Java, Indonesia", hotels: 1000, buses: "All terminals", icon: "city" },
    { name: "Malang", type: "City", region: "East Java, Indonesia", hotels: 800, buses: "All terminals", icon: "city" },
    { name: "Makassar", type: "City", region: "South Sulawesi, Indonesia", hotels: 950, buses: "All terminals", icon: "city" },
    { name: "Solo", type: "City", region: "Central Java, Indonesia", hotels: 700, buses: "All terminals", icon: "city" },
    { name: "Tasikmalaya", type: "City", region: "West Java, Indonesia", hotels: 200, buses: "All terminals", icon: "city" }
];

const popularStationsList = [ // For Train Stations
    { name: "Bandung", code: "BD", city: "Bandung", icon: "train" },
    { name: "Cirebon", code: "CN", city: "Cirebon", icon: "train" },
    { name: "Gambir", code: "GMR", city: "Jakarta", icon: "train" },
    { name: "Pasar Senen", code: "PSE", city: "Jakarta", icon: "train" },
    { name: "Yogyakarta", code: "YK", city: "Yogyakarta", icon: "train" },
    { name: "Surabaya Gubeng", code: "SGU", city: "Surabaya", icon: "train" },
    { name: "Semarang Tawang", code: "SMT", city: "Semarang", icon: "train" },
    { name: "Solo Balapan", code: "SLO", city: "Solo", icon: "train" },
    { name: "Malang Kota Lama", code: "MLK", city: "Malang", icon: "train" }
];

// --- Initialization Logic ---
document.addEventListener("DOMContentLoaded", () => {
    // Logic specific to index.html
    if (document.location.pathname.endsWith('index.html') || document.location.pathname === '/') {
        const today = new Date();
        const tomorrow = new Date(today);
        tomorrow.setDate(tomorrow.getDate() + 1);

        const todayStr = today.toISOString().split("T")[0];
        const tomorrowStr = tomorrow.toISOString().split("T")[0];

        document.querySelectorAll('input[type="date"]').forEach((input) => {
            if (input.id.includes("checkout")) {
                input.value = tomorrowStr;
            } else {
                input.value = todayStr;
            }
        });

        if (!localStorage.getItem("easybook_visited")) {
            setTimeout(() => {
                if (confirm("Selamat datang di EasyBook! Apakah Anda ingin melihat panduan singkat cara menggunakan platform kami?")) {
                    startTutorial();
                }
                localStorage.setItem("easybook_visited", "true");
            }, 2000);
        }

        document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
            anchor.addEventListener("click", function (e) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute("href"));
                if (target) {
                    target.scrollIntoView({
                        behavior: "smooth",
                        block: "start",
                    });
                }
            });
        });

        document.querySelectorAll(".service-card").forEach((card) => {
            card.addEventListener("click", function () {
                this.style.transform = "scale(0.95)";
                setTimeout(() => {
                    this.style.transform = "";
                }, 150);
            });
        });

        document.querySelectorAll(".btn").forEach((btn) => {
            btn.addEventListener("mouseenter", function () {
                this.style.transform = "translateY(-2px)";
            });

            btn.addEventListener("mouseleave", function () {
                this.style.transform = "";
            });
        });

        // Ferry From/To dynamic options
        const ferryFromSelect = document.getElementById('ferry-from');
        const ferryToSelect = document.getElementById('ferry-to');
        const ferryToMessage = document.getElementById('ferry-to-message');

        if (ferryFromSelect && ferryToSelect) {
            ferryFromSelect.addEventListener('change', () => {
                const selectedFrom = ferryFromSelect.value;
                ferryToSelect.innerHTML = '<option value="">Pilih Tujuan</option>';
                ferryToSelect.disabled = true;
                ferryToMessage.style.display = 'block';

                if (selectedFrom && simulatedFerryRoutes[selectedFrom]) {
                    // Filter "To" options based on "From" selection
                    const availableToPorts = simulatedFerryRoutes[selectedFrom];
                    availableToPorts.forEach(toPort => {
                        const option = document.createElement('option');
                        option.value = toPort;
                        option.textContent = toPort.charAt(0).toUpperCase() + toPort.slice(1);
                        ferryToSelect.appendChild(option);
                    });
                    ferryToSelect.disabled = false;
                    ferryToMessage.style.display = 'none';
                }
            });
        }

        // Setup Autocomplete for various input fields
        setupAutocomplete('flight-from', 'flight-from-suggestions', popularAirports, null); // 'From' field has no related input for filtering self
        setupAutocomplete('flight-to', 'flight-to-suggestions', popularAirports, 'flight-from');
        setupAutocomplete('hotel-destination', 'hotel-destination-suggestions', popularCitiesList, null); // Hotel destination doesn't filter 'to'
        setupAutocomplete('bus-from', 'bus-from-suggestions', popularCitiesList, null);
        setupAutocomplete('bus-to', 'bus-to-suggestions', popularCitiesList, 'bus-from');
        setupAutocomplete('train-from', 'train-from-suggestions', popularStationsList, null);
        setupAutocomplete('train-to', 'train-to-suggestions', popularStationsList, 'train-from');

    }
});

// --- Autocomplete Filtering Logic for 'to' fields ---
// This function is now called from setupAutocomplete's input event listener
function filterToSuggestions(toInputId, toSuggestionsId, dataList, fromValue) {
    const toInput = document.getElementById(toInputId);
    const toSuggestionsContainer = document.getElementById(toSuggestionsId);
    if (!toInput || !toSuggestionsContainer) return;

    // Determine the exact value of 'from' that needs to be excluded from 'to' suggestions
    const fromValLower = fromValue.toLowerCase();

    const filteredData = dataList.filter(item => {
        const itemNameLower = item.name.toLowerCase();
        const itemCodeLower = item.code ? item.code.toLowerCase() : '';
        const itemCityLower = item.city ? item.city.toLowerCase() : '';

        // Check if any of the item's identifiers match the 'from' value
        const isSelfMatch = (itemNameLower === fromValLower) ||
                            (itemCodeLower === fromValLower) ||
                            (itemCityLower === fromValLower);
        
        return !isSelfMatch;
    });

    renderAutocompleteSuggestions(toSuggestionsContainer, filteredData, toInput, toInput.value, true); // Pass true to force display of filtered results
}


// Tab switching functionality (on index.html)
function switchTab(tabName) {
    document.querySelectorAll(".tab").forEach((tab) => tab.classList.remove("active"));
    const targetTabButton = document.querySelector(`.tab[onclick*="switchTab('${tabName}')"]`);
    if (targetTabButton) {
        targetTabButton.classList.add("active");
    }
    document.querySelectorAll(".tab-content").forEach((content) => {
        content.classList.remove("active");
        content.style.display = 'none'; // Ensure display none
    });
    const targetTabContent = document.getElementById(tabName);
    if (targetTabContent) {
        targetTabContent.classList.add("active");
        targetTabContent.style.display = 'block'; // Ensure display block
    }
}

// Search functions (on index.html)
function searchFlights() {
    const from = document.getElementById("flight-from").value;
    const to = document.getElementById("flight-to").value;
    const date = document.getElementById("flight-date").value;
    const passengers = document.getElementById("flight-passengers").value;

    if (!from || !to || !date) {
        showNotification("Mohon lengkapi semua field pencarian", "error");
        return;
    }
    const searchData = { type: 'flight', from, to, date, passengers };
    
    showLoading();
    setTimeout(() => {
        hideLoading();
        // Filter results based on selected 'from' and 'to' (date is ignored as per request)
        const resultsData = simulatedFlights.filter(f => 
            f.from.toLowerCase() === from.toLowerCase() && f.to.toLowerCase() === to.toLowerCase()
        );
        redirectToSearchResults(searchData, resultsData);
        showNotification(`Mencari penerbangan dari ${from} ke ${to} pada ${date}`, "success");
    }, 2000);
}

function searchHotels() {
    const destination = document.getElementById("hotel-destination").value;
    const checkin = document.getElementById("hotel-checkin").value;
    const checkout = document.getElementById("hotel-checkout").value;
    const guests = document.getElementById("hotel-guests").value;

    if (!destination || !checkin || !checkout) {
        showNotification("Mohon lengkapi semua field pencarian", "error");
        return;
    }
    const searchData = { type: 'hotel', destination, checkin, checkout, guests };

    showLoading();
    setTimeout(() => {
        hideLoading();
        // Filter results based on selected 'destination' (date is ignored as per request)
        const resultsData = simulatedHotels.filter(h => h.destination.toLowerCase() === destination.toLowerCase());
        redirectToSearchResults(searchData, resultsData);
        showNotification(`Mencari hotel di ${destination} untuk ${checkin} - ${checkout}`, "success");
    }, 2000);
}

function searchBuses() {
    const from = document.getElementById("bus-from").value;
    const to = document.getElementById("bus-to").value;
    const date = document.getElementById("bus-date").value;
    const passengers = document.getElementById("bus-passengers").value;

    if (!from || !to || !date) {
        showNotification("Mohon lengkapi semua field pencarian", "error");
        return;
    }
    const searchData = { type: 'bus', from, to, date, passengers };

    showLoading();
    setTimeout(() => {
        hideLoading();
        // Filter results based on selected 'from' and 'to' (date is ignored as per request)
        const resultsData = simulatedBusResults.filter(b => 
            b.from.toLowerCase() === from.toLowerCase() && b.to.toLowerCase() === to.toLowerCase()
        );
        redirectToSearchResults(searchData, resultsData);
        showNotification(`Mencari bus dari ${from} ke ${to} pada ${date}`, "success");
    }, 2000);
}

function searchTrains() {
    const from = document.getElementById("train-from").value;
    const to = document.getElementById("train-to").value;
    const date = document.getElementById("train-date").value;
    const passengers = document.getElementById("train-passengers").value;

    if (!from || !to || !date) {
        showNotification("Mohon lengkapi semua field pencarian", "error");
        return;
    }
    const searchData = { type: 'train', from, to, date, passengers };

    showLoading();
    setTimeout(() => {
        hideLoading();
        // Filter results based on selected 'from' and 'to' (date is ignored as per request)
        const resultsData = simulatedTrains.filter(t => 
            t.from.toLowerCase() === from.toLowerCase() && t.to.toLowerCase() === to.toLowerCase()
        );
        redirectToSearchResults(searchData, resultsData);
        showNotification(`Mencari kereta dari ${from} ke ${to} pada ${date}`, "success");
    }, 2000);
}

function searchFerries() {
    const from = document.getElementById("ferry-from").value;
    const to = document.getElementById("ferry-to").value;
    const date = document.getElementById("ferry-date").value;
    const passengers = document.getElementById("ferry-passengers").value;

    if (!from || !to || !date) {
        showNotification("Mohon lengkapi semua field pencarian", "error");
        return;
    }

    if (!simulatedFerryRoutes[from] || !simulatedFerryRoutes[from].includes(to)) {
        showNotification(`Rute ferry dari ${from.charAt(0).toUpperCase() + from.slice(1)} ke ${to.charAt(0).toUpperCase() + to.slice(1)} tidak tersedia. Silakan pilih rute yang valid.`, "error");
        return;
    }
    const searchData = { type: 'ferry', from, to, date, passengers };

    showLoading();
    setTimeout(() => {
        hideLoading();
        // Filter results based on selected 'from' and 'to' (date is ignored as per request)
        const resultsData = simulatedFerries.filter(f => 
            f.from.toLowerCase() === from.toLowerCase() && f.to.toLowerCase() === to.toLowerCase()
        );
        redirectToSearchResults(searchData, resultsData);
        showNotification(`Mencari ferry dari ${from} ke ${to} pada ${date}`, "success");
    }, 2000);
}

// Redirect to Search Results Page
function redirectToSearchResults(searchData, resultsData) {
    searchHistory.push(searchData); // Add to history
    const params = new URLSearchParams({
        searchData: JSON.stringify(searchData),
        resultsData: JSON.stringify(resultsData),
        searchHistory: JSON.stringify(searchHistory) // Pass search history
    }).toString();
    window.location.href = `search_results.html?${params}`;
}


// Function to render simulated search results (executed on search_results.html)
function renderSearchResults(type, from, to, date, results, passengerInfo) {
    const resultsList = document.getElementById('results-list');
    const resultsQuery = document.getElementById('results-for-query');

    resultsList.innerHTML = '';
    
    let queryText = '';
    // Use 'from' and 'to' directly from searchData, as these are the actual input values
    if (type === 'hotel') {
        queryText = `Untuk Hotel di ${from} pada ${date}`;
    } else if (type === 'flight') {
        queryText = `Untuk Penerbangan dari ${from} ke ${to} pada ${date}`;
    } else {
        queryText = `Untuk ${type.charAt(0).toUpperCase() + type.slice(1)} dari ${from} ke ${to} pada ${date}`;
    }
    resultsQuery.textContent = queryText;


    if (results.length === 0) {
        resultsList.innerHTML = '<p>Tidak ada hasil ditemukan untuk pencarian Anda.</p>';
    } else {
        results.forEach(result => {
            const resultCard = document.createElement('div');
            resultCard.classList.add('result-card');
            
            const facilityIcons = result.facilities.map(f => {
                let iconClass = '';
                switch (f) {
                    case 'AC': iconClass = 'fas fa-snowflake'; break;
                    case 'Reclining Seat': iconClass = 'fas fa-chair'; break;
                    case 'Toilet': iconClass = 'fas fa-restroom'; break;
                    case 'USB Plug': iconClass = 'fas fa-usb'; break;
                    case 'Snacks': iconClass = 'fas fa-cookie-bite'; break;
                    case 'WiFi': iconClass = 'fas fa-wifi'; break;
                    case 'Meal': iconClass = 'fas fa-utensils'; break;
                    case 'In-flight Entertainment': iconClass = 'fas fa-tv'; break;
                    case 'Gym': iconClass = 'fas fa-dumbbell'; break;
                    case 'Pool': iconClass = 'fas fa-swimming-pool'; break;
                    case 'Restaurant': iconClass = 'fas fa-utensils'; break; 
                    case 'Spa': iconClass = 'fas fa-spa'; break;
                    case 'Free WiFi': iconClass = 'fas fa-wifi'; break;
                    case 'Beach Access': iconClass = 'fas fa-umbrella-beach'; break;
                    case 'Dining Car': iconClass = 'fas fa-utensils'; break;
                    case 'Cafetaria': iconClass = 'fas fa-coffee'; break;
                    default: iconClass = 'fas fa-info-circle';
                }
                return `<i class="${iconClass}" title="${f}"></i>`;
            }).join('');

            resultCard.innerHTML = `
                <div class="result-details">
                    <h4 class="operator-name">${result.operator}</h4>
                    <div class="operator-info">
                        <span class="rating-stars">${'★'.repeat(Math.floor(result.rating))}</span>
                        <span class="rating-value">${result.rating}/5</span>
                        <span class="review-count">(${result.reviews} ulasan)</span>
                        <div class="rating-tooltip">Rating: ${result.rating}/5 (${result.reviews} ulasan) - Fasilitas: ${result.facilities.join(', ')}</div>
                    </div>
                    <p>${type === 'hotel' ? result.destination : (`${result.from} - ${result.to} | ${result.time} - ${result.arrivalTime}`)} ${result.duration ? `(${result.duration})` : ''}</p>
                    <p>Tipe: ${type === 'hotel' ? result.roomType : result.fleet}</p>
                    <div class="facilities-summary" style="font-size:0.85em; color: #888;">
                        ${facilityIcons}
                    </div>
                </div>
                <div class="result-price">
                    ${result.price}
                    <button class="btn book-btn" style="background-color: #007bff; margin-bottom: 0.5rem;" onclick="showTripDetail('${result.id}', '${type}')">Lihat Detail</button>
                    <button class="btn book-btn" onclick="redirectToBookingConfirmation('${result.id}', '${type}', '${passengerInfo}')">Booking</button>
                </div>
            `;
            resultsList.appendChild(resultCard);
        });
    }
}

// Service selection (on index.html)
function selectService(service) {
    switchTab(service);
    document.querySelector(".hero").scrollIntoView({ behavior: "smooth" });
    showNotification(`Layanan ${service.charAt(0).toUpperCase() + service.slice(1)} dipilih. Silakan isi detail perjalanan Anda.`, "info");
}

// Loading functions
function showLoading() {
    const loadingDiv = document.getElementById("loading");
    if (loadingDiv) {
        loadingDiv.style.display = "block";
        // Hide active tab content only if on index.html
        if (document.location.pathname.endsWith('index.html') || document.location.pathname === '/') {
            const activeTabContent = document.querySelector('.tab-content.active');
            if (activeTabContent) {
                activeTabContent.style.display = 'none';
            }
        }
    }
}

function hideLoading() {
    const loadingDiv = document.getElementById("loading");
    if (loadingDiv) {
        loadingDiv.style.display = "none";
        // Show active tab content only if on index.html
        if (document.location.pathname.endsWith('index.html') || document.location.pathname === '/') {
            const activeTabContent = document.querySelector('.tab-content.active');
            if (activeTabContent) {
                activeTabContent.style.display = 'block';
            }
        }
    }
}

// Notification system
function showNotification(message, type = "info") {
    const notification = document.getElementById("notification");
    const notificationText = document.getElementById("notificationText");

    if (!notification || !notificationText) {
        console.warn("Notification elements not found.");
        return;
    }

    notificationText.textContent = message;

    switch (type) {
        case "success":
            notification.style.background = "#4CAF50";
            break;
        case "error":
            notification.style.background = "#f44336";
            break;
        case "warning":
            notification.style.background = "#ff9800";
            break;
        default:
            notification.style.background = "#2196F3";
    }

    notification.classList.add("show");

    setTimeout(() => {
        notification.classList.remove("show");
    }, 3000);
}

// Tutorial functions (on index.html)
let currentStep = 1;
const totalSteps = 4;

function startTutorial() {
    const tutorialOverlay = document.getElementById("tutorialOverlay");
    if (tutorialOverlay) {
        tutorialOverlay.style.display = "flex";
        currentStep = 1;
        showStep(currentStep);
    }
}

function nextStep() {
    if (currentStep < totalSteps) {
        currentStep++;
        showStep(currentStep);
    }
}

function prevStep() {
    if (currentStep > 1) {
        currentStep--;
        showStep(currentStep);
    }
}

function showStep(step) {
    document.querySelectorAll(".tutorial-step").forEach((s) => s.classList.remove("active"));
    const targetStep = document.getElementById(`step${step}`);
    if (targetStep) {
        targetStep.classList.add("active");
    }

    const prevBtn = document.getElementById("prevBtn");
    const nextBtn = document.getElementById("nextBtn");
    const finishBtn = document.getElementById("finishBtn");

    if (prevBtn) prevBtn.style.display = step > 1 ? "inline-block" : "none";
    if (nextBtn) nextBtn.style.display = step < totalSteps ? "inline-block" : "none";
    if (finishBtn) finishBtn.style.display = step === totalSteps ? "inline-block" : "none";
}

function closeTutorial() {
    const tutorialOverlay = document.getElementById("tutorialOverlay");
    if (tutorialOverlay) {
        tutorialOverlay.style.display = "none";
        showNotification("Selamat datang di EasyBook! Mulai booking perjalanan Anda sekarang.", "success");
    }
}

// Detail Trip Modal (on search_results.html)
function showTripDetail(tripId, tripType) {
    let trip;
    // Find trip across all simulated data arrays
    switch(tripType) {
        case 'bus': trip = simulatedBusResults.find(r => r.id === tripId); break;
        case 'train': trip = simulatedTrains.find(r => r.id === tripId); break;
        case 'flight': trip = simulatedFlights.find(r => r.id === tripId); break;
        case 'hotel': trip = simulatedHotels.find(r => r.id === tripId); break;
        case 'ferry': trip = simulatedFerries.find(r => r.id === tripId); break;
        default: break;
    }

    if (!trip) {
        showNotification("Detail trip tidak ditemukan.", "error");
        return;
    }

    document.getElementById('modal-trip-title').textContent = `${trip.operator} - ${trip.route || trip.destination || `${trip.from} - ${trip.to}`}`;
    document.getElementById('modal-fleet-image').src = trip.image;
    document.getElementById('modal-operator-name').textContent = trip.operator;
    document.getElementById('modal-operator-rating').textContent = `${trip.rating}/5 (${trip.reviews} ulasan)`;
    document.getElementById('modal-seat-layout').textContent = trip.seatLayout || (trip.roomType ? `Tipe Kamar: ${trip.roomType}` : '-');
    document.getElementById('modal-seat-capacity').textContent = trip.capacity || (trip.roomType ? `Kapasitas: ${trip.capacity || 'N/A'}` : '-');

    const facilitiesList = document.getElementById('modal-facilities-list');
    facilitiesList.innerHTML = '';
    trip.facilities.forEach(facility => {
        const li = document.createElement('li');
        let iconClass = '';
        switch (facility) {
            case 'AC': iconClass = 'fas fa-snowflake'; break;
            case 'Reclining Seat': iconClass = 'fas fa-chair'; break;
            case 'Toilet': iconClass = 'fas fa-restroom'; break;
            case 'USB Plug': iconClass = 'fas fa-usb'; break;
            case 'Snacks': iconClass = 'fas fa-cookie-bite'; break;
            case 'WiFi': iconClass = 'fas fa-wifi'; break;
            case 'Meal': iconClass = 'fas fa-utensils'; break;
            case 'In-flight Entertainment': iconClass = 'fas fa-tv'; break;
            case 'Gym': iconClass = 'fas fa-dumbbell'; break;
            case 'Pool': iconClass = 'fas fa-swimming-pool'; break;
            case 'Restaurant': iconClass = 'fas fa-utensils'; break; 
            case 'Spa': iconClass = 'fas fa-spa'; break;
            case 'Free WiFi': iconClass = 'fas fa-wifi'; break;
            case 'Beach Access': iconClass = 'fas fa-umbrella-beach'; break;
            case 'Dining Car': iconClass = 'fas fa-utensils'; break;
            case 'Cafetaria': iconClass = 'fas fa-coffee'; break;
            default: iconClass = 'fas fa-info-circle';
        }
        li.innerHTML = `<i class="${iconClass} facility-icon"></i> ${facility}`;
        facilitiesList.appendChild(li);
    });

    const policyReschedule = document.getElementById('policy-reschedule');
    const policyRefund = document.getElementById('policy-refund');

    policyReschedule.innerHTML = trip.reschedule ? '<i class="fas fa-check-circle available"></i> Dapat Di-reschedule' : '<i class="fas fa-times-circle"></i> Reschedule Tidak Tersedia';
    policyRefund.innerHTML = trip.refund ? '<i class="fas fa-check-circle available"></i> Dapat Di-refund' : '<i class="fas fa-times-circle"></i> Tidak Dapat Di-refund';

    document.getElementById('detailModal').classList.add('active'); // Show the modal
}

function closeDetailModal() {
    document.getElementById('detailModal').classList.remove('active'); // Hide the modal
}


// Render Personalized Recommendations (on search_results.html)
function renderRecommendations() {
    const recommendationList = document.getElementById('recommendation-list');
    if (!recommendationList) return;

    recommendationList.innerHTML = '';

    const relevantRecommendations = simulatedRecommendations.filter(rec => {
        return searchHistory.some(historyItem => historyItem.type === rec.type);
    });

    const recommendationsToDisplay = relevantRecommendations.length > 0 ? relevantRecommendations : simulatedRecommendations;

    recommendationsToDisplay.forEach(rec => {
        const recCard = document.createElement('div');
        recCard.classList.add('recommendation-card');
        recCard.innerHTML = `
            <img src="${rec.image}" alt="${rec.title}">
            <div class="recommendation-card-content">
                <h4>${rec.title}</h4>
                <p>${rec.description}</p>
                <p style="font-weight: bold; color: #2a5298;">${rec.price}</p>
                <button class="btn btn-primary" onclick="showNotification('Melihat detail ${rec.title}')">Lihat Detail</button>
            </div>
        `;
        recommendationList.appendChild(recCard);
    });
}

// --- Booking Confirmation Functions (on booking_confirmation.html) ---
function redirectToBookingConfirmation(tripId, tripType, passengerInfo) {
    let trip;
    // Find trip across all simulated data arrays
    switch(tripType) {
        case 'bus': trip = simulatedBusResults.find(r => r.id === tripId); break;
        case 'train': trip = simulatedTrains.find(r => r.id === tripId); break;
        case 'flight': trip = simulatedFlights.find(r => r.id === tripId); break;
        case 'hotel': trip = simulatedHotels.find(r => r.id === tripId); break;
        case 'ferry': trip = simulatedFerries.find(r => r.id === tripId); break;
        default: break;
    }

    if (!trip) {
        showNotification("Trip detail tidak ditemukan.", "error");
        return;
    }
    // selectedTrip is now used directly in booking_confirmation.html's script block via URL params
    const tripWithPassengers = { ...trip, passengers: passengerInfo };

    const params = new URLSearchParams({
        selectedTrip: JSON.stringify(tripWithPassengers),
        searchHistory: JSON.stringify(searchHistory) // Pass search history
    }).toString();
    window.location.href = `booking_confirmation.html?${params}`;
}


function renderBookingConfirmation() {
    // selectedTrip is now loaded from URL in booking_confirmation.html script block
    if (!selectedTrip) {
        showNotification("Data perjalanan tidak ditemukan untuk konfirmasi booking.", "error");
        return;
    }

    // Populate Trip Summary
    const summaryTripDetails = document.getElementById('summary-trip-details');
    let summaryHtml = '';
    const passengersCount = parseInt(selectedTrip.passengers.split(' ')[0]) || 1;

    if (selectedTrip.type === 'hotel') {
        const roomsGuests = selectedTrip.passengers.split(',').map(s => s.trim());
        const lastHotelSearch = searchHistory.find(item => item.type === 'hotel'); // Find hotel search data from history
        const checkinDate = lastHotelSearch ? lastHotelSearch.checkin : 'N/A';
        const checkoutDate = lastHotelSearch ? lastHotelSearch.checkout : 'N/A';
        
        summaryHtml = `
            <p><strong>Destinasi:</strong> ${selectedTrip.destination}</p>
            <p><strong>Hotel:</strong> ${selectedTrip.operator}</p>
            <p><strong>Tipe Kamar:</strong> ${selectedTrip.roomType}</p>
            <p><strong>Tamu:</strong> ${roomsGuests[1]}</p>
            <p><strong>Check-in:</strong> ${checkinDate}</p>
            <p><strong>Check-out:</strong> ${checkoutDate}</p>
        `;
        document.getElementById('summary-trip-title').textContent = `Ringkasan Hotel`;

    } else if (selectedTrip.type === 'flight') {
         summaryHtml = `
            <p><strong>Maskapai:</strong> ${selectedTrip.operator}</p>
            <p><strong>Rute:</strong> ${selectedTrip.from} - ${selectedTrip.to}</p>
            <p><strong>Waktu:</strong> ${selectedTrip.time} - ${selectedTrip.arrivalTime}</p>
            <p><strong>Durasi:</strong> ${selectedTrip.duration}</p>
            <p><strong>Penumpang:</strong> ${passengersCount} ${passengersCount > 1 ? 'Dewasa' : 'Dewasa'}</p>
        `;
        document.getElementById('summary-trip-title').textContent = `Ringkasan Penerbangan`;
    }
    else { // Bus, Train, Ferry
        summaryHtml = `
            <p><strong>Operator:</strong> ${selectedTrip.operator}</p>
            <p><strong>Rute:</strong> ${selectedTrip.from} - ${selectedTrip.to}</p>
            <p><strong>Waktu:</strong> ${selectedTrip.time} - ${selectedTrip.arrivalTime}</p>
            <p><strong>Durasi:</strong> ${selectedTrip.duration}</p>
            <p><strong>Penumpang:</strong> ${passengersCount} ${passengersCount > 1 ? 'Orang' : 'Orang'}</p>
        `;
        document.getElementById('summary-trip-title').textContent = `Ringkasan ${selectedTrip.type.charAt(0).toUpperCase() + selectedTrip.type.slice(1)}`;
    }
    summaryTripDetails.innerHTML = summaryHtml;

    // Populate Traveler Details Forms based on passengers selected in search
    const travelerFormsContainer = document.getElementById('traveler-forms-container');
    travelerFormsContainer.innerHTML = '';
    
    // For hotels, guests might be different from passengers count (e.g., "1 Kamar, 2 Tamu")
    // Let's assume for hotels, the passenger count refers to the 'guests' part.
    const actualTravelerCount = (selectedTrip.type === 'hotel') 
        ? parseInt(selectedTrip.passengers.split(',')[1].trim().split(' ')[0]) // e.g., "2 Tamu" -> 2
        : passengersCount; // For others, use the main passenger count

    for (let i = 1; i <= actualTravelerCount; i++) {
        const travelerGroup = document.createElement('div');
        travelerGroup.classList.add('traveler-input-group');
        travelerGroup.innerHTML = `
            <h4>Penumpang ${i}</h4>
            <div class="form-row">
                <div class="form-group" style="flex: 1 1 20%;">
                    <label>Gelar</label>
                    <select id="traveler-${i}-title">
                        <option value="Mr">Mr.</option>
                        <option value="Ms">Ms.</option>
                        <option value="Mrs">Mrs.</option>
                    </select>
                </div>
                <div class="form-group" style="flex: 1 1 70%;">
                    <label>Nama Lengkap</label>
                    <input type="text" id="traveler-${i}-full-name" placeholder="Tanpa gelar dan tanda baca" required>
                </div>
                <div class="form-group" style="flex: 1 1 48%;">
                    <label>Tipe ID</label>
                    <select id="traveler-${i}-id-type">
                        <option value="KTP">KTP</option>
                        <option value="Passport">Passport</option>
                    </select>
                </div>
                <div class="form-group" style="flex: 1 1 48%;">
                    <label>Nomor ID</label>
                    <input type="text" id="traveler-${i}-id-number" required>
                </div>
            </div>
        `;
        travelerFormsContainer.appendChild(travelerGroup);
    }

    // Calculate and populate Price Breakdown
    updatePriceDetails(); // Initial calculation

    // Add event listeners for extra facilities checkboxes to update price
    document.getElementById('add-travel-insurance').addEventListener('change', updatePriceDetails);
    document.getElementById('add-refund-guarantee').addEventListener('change', updatePriceDetails);
}


function updatePriceDetails() {
    if (!selectedTrip) return;

    const priceBreakdownDiv = document.getElementById('price-breakdown');
    let basePrice = parseFloat(selectedTrip.price.replace('Rp ', '').replace('.', '').replace('/malam', ''));
    let totalQuantity = 1; // Default for hotels (per night) or single trip

    if (selectedTrip.type === 'hotel') {
        const lastHotelSearch = searchHistory.find(item => item.type === 'hotel');
        if (lastHotelSearch) {
             const checkinDate = new Date(lastHotelSearch.checkin);
             const checkoutDate = new Date(lastHotelSearch.checkout);
             const diffTime = Math.abs(checkoutDate - checkinDate);
             totalQuantity = Math.ceil(diffTime / (1000 * 60 * 60 * 24)); // Number of nights
             if (totalQuantity === 0) totalQuantity = 1; // At least 1 night for stay
        } else {
            totalQuantity = 1; // Fallback if search history not found or not specific to current trip
        }
       
    } else {
        totalQuantity = parseInt(selectedTrip.passengers.split(' ')[0]) || 1; // Number of passengers
    }

    let convenienceFee = selectedTrip.convenienceFee * totalQuantity || 0;
    let travelInsurance = 0;
    let refundGuarantee = 0;

    const addTravelInsuranceCheckbox = document.getElementById('add-travel-insurance');
    const addRefundGuaranteeCheckbox = document.getElementById('add-refund-guarantee');

    if (addTravelInsuranceCheckbox && addTravelInsuranceCheckbox.checked) {
        travelInsurance = parseFloat(addTravelInsuranceCheckbox.value) * totalQuantity;
    }
    if (addRefundGuaranteeCheckbox && addRefundGuaranteeCheckbox.checked) {
        refundGuarantee = parseFloat(addRefundGuaranteeCheckbox.value) * totalQuantity;
    }

    let finalTotalPrice = (basePrice * totalQuantity) + convenienceFee + travelInsurance + refundGuarantee;

    priceBreakdownDiv.innerHTML = `
        <div class="price-details-summary"><span>${selectedTrip.operator} (${selectedTrip.type}) x${totalQuantity}</span><span>Rp ${basePrice.toLocaleString('id-ID')}</span></div>
        <div class="price-details-summary"><span>Convenience Fee</span><span>Rp ${convenienceFee.toLocaleString('id-ID')}</span></div>
        ${travelInsurance > 0 ? `<div class="price-details-summary"><span>+ Asuransi Perjalanan</span><span>Rp ${travelInsurance.toLocaleString('id-ID')}</span></div>` : ''}
        ${refundGuarantee > 0 ? `<div class="price-details-summary"><span>+ Jaminan Refund</span><span>Rp ${refundGuarantee.toLocaleString('id-ID')}</span></div>` : ''}
    `;
    document.getElementById('final-total-price').textContent = `Rp ${finalTotalPrice.toLocaleString('id-ID')}`;
}


// Autocomplete Setup Function
// Modified to accept optional relatedInputId for filtering "To" based on "From"
function setupAutocomplete(inputId, suggestionsContainerId, dataList, relatedInputId = null) {
    const inputElement = document.getElementById(inputId);
    const suggestionsContainer = document.getElementById(suggestionsContainerId);

    if (!inputElement || !suggestionsContainer) {
        console.warn(`Autocomplete setup failed: Input ID ${inputId} or Container ID ${suggestionsContainerId} not found.`);
        return;
    }

    const renderAutocompleteSuggestions = (container, dataToDisplay, input, filterText, isFilteredByRelated = false) => {
        container.innerHTML = '';
        container.classList.remove('active');

        if (filterText.length > 0 || (filterText.length === 0 && !isFilteredByRelated && relatedInputId === null)) { // Show popular if filter empty AND it's a 'from' field or hotel
            const filteredData = dataToDisplay.filter(item =>
                item.name.toLowerCase().includes(filterText.toLowerCase()) ||
                (item.code && item.code.toLowerCase().includes(filterText.toLowerCase())) ||
                (item.city && item.city.toLowerCase().includes(filterText.toLowerCase()))
            );

            if (filteredData.length > 0) {
                container.classList.add('active');
                if (filterText.length === 0 && relatedInputId === null) { // Only show "Destinasi Populer" for 'from' fields when empty
                    const header = document.createElement('div');
                    header.style.padding = '8px 15px';
                    header.style.fontWeight = 'bold';
                    header.style.color = '#555';
                    header.style.borderBottom = '1px solid #eee';
                    header.textContent = 'Destinasi Populer';
                    container.appendChild(header);
                }
                filteredData.slice(0, 8).forEach(item => {
                    const suggestionItem = document.createElement('div');
                    suggestionItem.classList.add('suggestion-item');
                    let itemIcon = '';
                    if (item.icon === 'plane') itemIcon = '<i class="fas fa-plane"></i>';
                    else if (item.icon === 'city') itemIcon = '<i class="fas fa-city"></i>';
                    else if (item.icon === 'train') itemIcon = '<i class="fas fa-train"></i>';
                    else if (item.icon === 'bus') itemIcon = '<i class="fas fa-bus"></i>';
                    else if (item.icon === 'ship') itemIcon = '<i class="fas fa-ship"></i>';
                    else if (item.icon === 'umbrella-beach') itemIcon = '<i class="fas fa-umbrella-beach"></i>';

                    suggestionItem.innerHTML = `
                        ${itemIcon}
                        <span>${item.name} <span class="item-type">${item.city || item.region || ''}</span></span>
                        ${item.code ? `<span class="item-code">${item.code}</span>` : ''}
                    `;
                    suggestionItem.addEventListener('click', () => {
                        input.value = item.name;
                        container.classList.remove('active');
                        // Trigger input event to update other fields if needed (e.g., filtering 'to' options)
                        const event = new Event('input', { bubbles: true });
                        input.dispatchEvent(event);
                    });
                    container.appendChild(suggestionItem);
                });
            }
        } else if (filterText.length === 0 && relatedInputId) { // Only show filtered "To" options if "From" is selected and 'to' input is empty
            const relatedInput = document.getElementById(relatedInputId);
            if (relatedInput && relatedInput.value) {
                const fromValue = relatedInput.value;
                const filteredList = dataToDisplay.filter(item => {
                    const itemNameLower = item.name.toLowerCase();
                    const itemCodeLower = item.code ? item.code.toLowerCase() : '';
                    const itemCityLower = item.city ? item.city.toLowerCase() : '';

                    const isSelfMatch = (itemNameLower === fromValue.toLowerCase()) ||
                                        (itemCodeLower === fromValue.toLowerCase()) ||
                                        (itemCityLower === fromValue.toLowerCase());
                    return !isSelfMatch;
                });
                if (filteredList.length > 0) {
                    container.classList.add('active');
                    const header = document.createElement('div');
                    header.style.padding = '8px 15px';
                    header.style.fontWeight = 'bold';
                    header.style.color = '#555';
                    header.style.borderBottom = '1px solid #eee';
                    header.textContent = `Destinasi dari ${fromValue}`;
                    container.appendChild(header);

                    filteredList.slice(0, 8).forEach(item => {
                        const suggestionItem = document.createElement('div');
                        suggestionItem.classList.add('suggestion-item');
                        let itemIcon = '';
                        if (item.icon === 'plane') itemIcon = '<i class="fas fa-plane"></i>';
                        else if (item.icon === 'city') itemIcon = '<i class="fas fa-city"></i>';
                        else if (item.icon === 'train') itemIcon = '<i class="fas fa-train"></i>';
                        else if (item.icon === 'bus') itemIcon = '<i class="fas fa-bus"></i>';
                        else if (item.icon === 'ship') itemIcon = '<i class="fas fa-ship"></i>';
                        else if (item.icon === 'umbrella-beach') itemIcon = '<i class="fas fa-umbrella-beach"></i>';

                        suggestionItem.innerHTML = `
                            ${itemIcon}
                            <span>${item.name} <span class="item-type">${item.city || item.region || ''}</span></span>
                            ${item.code ? `<span class="item-code">${item.code}</span>` : ''}
                        `;
                        suggestionItem.addEventListener('click', () => {
                            input.value = item.name;
                            container.classList.remove('active');
                        });
                        container.appendChild(suggestionItem);
                    });
                }
            }
        }
    };

    inputElement.addEventListener('input', (event) => {
        renderAutocompleteSuggestions(suggestionsContainer, dataList, inputElement, event.target.value);
    });

    inputElement.addEventListener('focus', (event) => {
        // If it's a 'to' field and the 'from' field has a value, filter suggestions
        if (relatedInputId) {
            const relatedInput = document.getElementById(relatedInputId);
            if (relatedInput && relatedInput.value) {
                // Pass current input value (empty or typed) and indicate it's filtered by related input
                filterToSuggestions(inputId, suggestionsContainerId, dataList, relatedInput.value);
            } else { // If 'from' is empty, show all popular options for 'to' field
                 renderAutocompleteSuggestions(suggestionsContainer, dataList, inputElement, event.target.value);
            }
        } else { // For 'from' fields or hotel destination, show regular suggestions
            renderAutocompleteSuggestions(suggestionsContainer, dataList, inputElement, event.target.value);
        }
    });

    inputElement.addEventListener('blur', () => {
        setTimeout(() => {
            suggestionsContainer.classList.remove('active');
        }, 150);
    });

    document.addEventListener('click', (event) => {
        if (!inputElement.contains(event.target) && !suggestionsContainer.contains(event.target)) {
            suggestionsContainer.classList.remove('active');
        }
    });
}


// User action functions
function showLogin() {
    showNotification("Fitur login akan segera tersedia!", "info");
}

function showRegister() {
    showNotification("Fitur registrasi akan segera tersedia!", "info");
}

function showContact() {
    showNotification("Hubungi kami di +62 21 1234 5678 atau info@easybook.com", "info");
}

function showFAQ() {
    showNotification("Halaman FAQ akan segera tersedia!", "info");
}

function showTerms() {
    showNotification("Halaman Syarat & Ketentuan akan segera tersedia!", "info");
}

function showPrivacy() {
    showNotification("Halaman Kebijakan Privasi akan segera tersedia!", "info");
}
function redirectToEticketPage(currentBookingData, currentSearchHistory) {
    if (!currentBookingData || !currentBookingData.selectedTrip) {
        showNotification("Tidak ada data booking untuk e-ticket.", "error");
        return;
    }

    const contactName = currentBookingData.contactDetails.fullName;
    const contactEmail = currentBookingData.contactDetails.email;
    const selectedTrip = currentBookingData.selectedTrip;
    const finalTotalPrice = currentBookingData.finalTotalPrice;
    const travelerDetails = currentBookingData.travelerDetails;

    const travelerNames = travelerDetails.map(t => `${t.title} ${t.fullName}`).join(', ');

    // Generate a full Booking ID
    const bookingId = 'EB' + Math.random().toString(36).substr(2, 12).toUpperCase();

    const lastSearchEntry = currentSearchHistory.find(item => item.type === selectedTrip.type);
    
    let routeOrDestination = '';
    let ticketDate = '';
    let ticketTime = '';
    let hotelName = '';
    let roomType = '';

    if (selectedTrip.type === 'hotel') {
        routeOrDestination = selectedTrip.destination;
        hotelName = selectedTrip.operator;
        roomType = selectedTrip.roomType;
        ticketDate = lastSearchEntry ? `${lastSearchEntry.checkin} - ${lastSearchEntry.checkout}` : 'N/A';
        ticketTime = `Check-in: ${selectedTrip.checkinPolicy}, Check-out: ${selectedTrip.checkoutPolicy}`;
    } else {
        routeOrDestination = `${selectedTrip.from} - ${selectedTrip.to}`;
        ticketDate = lastSearchEntry ? lastSearchEntry.date : 'N/A';
        ticketTime = `${selectedTrip.time} - ${selectedTrip.arrivalTime}`;
    }

    const params = new URLSearchParams({
        bookingId: bookingId,
        contactName: contactName,
        contactEmail: contactEmail,
        operator: selectedTrip.operator,
        tripType: selectedTrip.type,
        route: routeOrDestination,
        destination: routeOrDestination,
        hotelName: hotelName,
        roomType: roomType,
        date: ticketDate,
        time: ticketTime,
        passengers: travelerNames,
        totalPrice: finalTotalPrice
    }).toString();

    window.location.href = `e_ticket.html?${params}`;
}