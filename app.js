/**
 * =====================================================================
 * SOLO POOL — DRIVER APP (app.js)
 * Plain ES Module JavaScript (no React, no build tools required).
 * Works directly in the browser or wrapped in Capacitor for Android.
 *
 * CONTENTS:
 *   1. Firebase Config Block (paste your project keys here)
 *   2. Telugu / English Translation Dictionary
 *   3. Seeded Demo Data (matches exact Firestore schema)
 *   4. App State & Helper Functions
 *   5. Firebase Setup & Real-Time Listeners (onSnapshot)
 *   6. Screen Rendering Functions (Home, Requests, Active, Earnings)
 *   7. User Actions (Login, Duty Toggle, Accept, Decline, Call, Complete)
 *   8. Event Listeners & Initialization
 * =====================================================================
 */

// =====================================================================
// 1. FIREBASE CONFIGURATION BLOCK
// Replace the placeholder values below with your Firebase project config
// from: Firebase Console -> Project Settings -> Your Apps -> Web App.
// If left as placeholders, the app automatically runs in DEMO MODE
// using seeded in-memory sample data so judges can test right away.
// =====================================================================
const FIREBASE_CONFIG = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_PROJECT_ID.appspot.com",
  messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
  appId: "YOUR_APP_ID",
};

// Firebase v10 modular SDK CDN base URL
const FIREBASE_CDN = "https://www.gstatic.com/firebasejs/10.12.2";

// Demo OTP accepted when Firebase is not configured
const DEMO_OTP = "123456";

// Detect whether real Firebase credentials have been filled in
const IS_DEMO_MODE =
  !FIREBASE_CONFIG.apiKey ||
  FIREBASE_CONFIG.apiKey.startsWith("YOUR_") ||
  !FIREBASE_CONFIG.projectId ||
  FIREBASE_CONFIG.projectId.startsWith("YOUR_");

// =====================================================================
// 2. TELUGU / ENGLISH TRANSLATIONS
// Every label on screen reads from this dictionary so switching
// between EN and తెలుగు updates the entire app immediately.
// =====================================================================
const TRANSLATIONS = {
  en: {
    loginRegion: "Andhra Pradesh & Telangana",
    loginTitle: "Driver App",
    loginSubtitle:
      "Accept shared rides across Guntur, Vijayawada, Hyderabad, and nearby towns with fair pooled fares.",
    highlightFee: "Platform cut in demo",
    highlightModes: "Vehicle types supported",
    highlightOtp: "Use OTP 123456 to enter",
    modeDemo: "Demo mode",
    modeLive: "Live Firebase",
    signInHeading: "Driver sign in",
    labelDriverName: "Full name",
    labelPhone: "Mobile number",
    labelVehicleType: "Choose vehicle type",
    labelVehicleTypeShort: "Type",
    vehicleAuto: "Auto",
    vehicleCab: "Cab",
    vehicleBike: "Bike",
    labelVehicleNumber: "Vehicle number",
    labelSeats: "Seats",
    labelBaseRate: "Base rate (₹/km)",
    labelArea: "Working area",
    labelEmergency: "Emergency contact",
    labelRating: "Avg. rating",
    labelOtp: "Enter 6-digit OTP",
    otpDemoHint: "Demo OTP: 123456",
    otpLiveHint: "Enter the SMS verification code sent to your mobile.",
    btnSendOtp: "Send OTP",
    btnVerifyOtp: "Verify & go to Home",
    navHome: "Home",
    navRequests: "Requests",
    navActive: "Active Ride",
    navActiveShort: "Active",
    navEarnings: "Earnings",
    greetingPrefix: "Hello",
    dutyStatusLabel: "Duty status",
    statusOnline: "ONLINE",
    statusOffline: "OFFLINE",
    onlineSub: "Accepting shared rides · Tap to pause",
    offlineSub: "Paused · Tap to go online",
    todayEarnings: "Today's earnings",
    openRequests: "Open requests",
    ridesCompletedWord: "rides completed",
    rideCompletedWord: "ride completed",
    tapToViewRequests: "Tap to view shared rides →",
    activeRideNow: "Active ride in progress",
    btnViewActive: "Open ride",
    yourVehicle: "Your vehicle",
    btnEdit: "Edit",
    nextRequest: "Next shared request",
    btnSeeAll: "See all",
    requestsTitle: "Shared ride requests",
    matchingPrefix: "Matching",
    ridesWord: "rides",
    liveUpdates: "Live updates",
    btnSimulateRequest: "+ Test ride",
    offlineNotice: "You are offline. Turn Online on Home to accept rides.",
    btnGoOnline: "Go online",
    pickupLabel: "Pickup",
    dropLabel: "Drop",
    travellersSharing: "Travellers",
    totalFare: "Total fare",
    farePerPerson: "Per person",
    btnAccept: "Accept",
    btnDecline: "Decline",
    activeTitle: "Active ride",
    noActiveMeta: "No active ride right now",
    activeEmptyTitle: "No active ride",
    activeEmptySub: "Accept a shared ride request to view traveller details and navigation info.",
    btnBrowseRequests: "View open requests",
    travellersTitle: "Travellers sharing this ride",
    btnCallTraveller: "Call traveller",
    btnCallEmergency: "Call emergency contact",
    btnCompleteRide: "Complete ride",
    verifiedText: "Verified",
    earningsTitle: "Earnings & reviews",
    earningsSubtitle: "Completed shared rides and traveller ratings",
    totalEarnings: "Total earnings",
    completedRidesLabel: "Completed rides",
    avgRatingLabel: "Average rating",
    tabCompleted: "Completed rides",
    tabReviews: "Traveller reviews",
    noCompletedTitle: "No completed rides yet",
    noCompletedSub: "Completed shared rides will show up here along with your fare total.",
    noReviewsTitle: "No reviews yet",
    noReviewsSub: "Traveller ratings and feedback will appear after rides are completed.",
    noRequestsTitle: "No open requests right now",
    noRequestsSub: "New shared rides matching your vehicle type will appear here automatically.",
    profileSettings: "Driver & vehicle settings",
    btnClose: "Close",
    btnSaveVehicle: "Save vehicle details",
    btnSignOut: "Sign out",
    btnCancel: "Cancel",
    btnConfirm: "Confirm",
    confirmCompleteTitle: "Complete this ride?",
    confirmCompleteMsg: "Make sure all travellers have reached the drop point and fare is settled.",
    toastDutyOnline: "You are now online and ready for rides.",
    toastDutyOffline: "You are now offline.",
    toastAccepted: "Ride accepted! View traveller details now.",
    toastDeclined: "Request declined and hidden from your list.",
    toastCompleted: "Ride completed! Added to today's earnings.",
    toastSaved: "Vehicle details updated.",
    toastNewTestRide: "New shared ride request arrived!",
    toastDialing: "Opening phone dialer for",
    toastAlreadyActive: "Finish your active ride before accepting another.",
    toastGoOnlineFirst: "Switch Online on Home before accepting a ride.",
    errNamePhone: "Please enter your name and a valid 10-digit mobile number.",
    errVehicle: "Please fill in your vehicle number, seats, and base rate.",
    errInvalidOtp: "Invalid OTP. In demo mode, enter 123456.",
    sharingOne: "1 traveller sharing",
    sharingMany: "travellers sharing",
    tripPrefix: "Trip to",
    perPersonShort: "/ person",
  },
  te: {
    loginRegion: "ఆంధ్రప్రదేశ్ & తెలంగాణ",
    loginTitle: "డ్రైవర్ యాప్",
    loginSubtitle:
      "గుంటూరు, విజయవాడ, హైదరాబాద్ మరియు సమీప పట్టణాలలో షేర్డ్ రైడ్‌లను అంగీకరించి న్యాయమైన ఛార్జీలు పొందండి.",
    highlightFee: "డెమోలో ప్లాట్‌ఫారమ్ ఫీజు",
    highlightModes: "వాహన రకాలు అందుబాటులో",
    highlightOtp: "ప్రవేశించడానికి OTP 123456 వాడండి",
    modeDemo: "డెమో మోడ్",
    modeLive: "లైవ్ ఫైర్‌బేస్",
    signInHeading: "డ్రైవర్ సైన్ ఇన్",
    labelDriverName: "పూర్తి పేరు",
    labelPhone: "మొబైల్ నంబర్",
    labelVehicleType: "వాహన రకాన్ని ఎంచుకోండి",
    labelVehicleTypeShort: "రకం",
    vehicleAuto: "ఆటో",
    vehicleCab: "క్యాబ్",
    vehicleBike: "బైక్",
    labelVehicleNumber: "వాహన నంబర్",
    labelSeats: "సీట్లు",
    labelBaseRate: "బేస్ రేటు (₹/కి.మీ)",
    labelArea: "పనిచేసే ప్రాంతం",
    labelEmergency: "అత్యవసర సంప్రదింపు నంబర్",
    labelRating: "సగటు రేటింగ్",
    labelOtp: "6-అంకెల OTP నమోదు చేయండి",
    otpDemoHint: "డెమో OTP: 123456",
    otpLiveHint: "మీ మొబైల్‌కు వచ్చిన SMS కోడ్ నమోదు చేయండి.",
    btnSendOtp: "OTP పంపండి",
    btnVerifyOtp: "ధృవీకరించి హోమ్‌కి వెళ్ళండి",
    navHome: "హోమ్",
    navRequests: "అభ్యర్థనలు",
    navActive: "ప్రస్తుత రైడ్",
    navActiveShort: "రైడ్",
    navEarnings: "సంపాదన",
    greetingPrefix: "నమస్కారం",
    dutyStatusLabel: "డ్యూటీ స్థితి",
    statusOnline: "ఆన్‌లైన్",
    statusOffline: "ఆఫ్‌లైన్",
    onlineSub: "రైడ్‌లు స్వీకరిస్తున్నారు · ఆపడానికి నొక్కండి",
    offlineSub: "ఆపబడింది · ఆన్‌లైన్ వెళ్ళడానికి నొక్కండి",
    todayEarnings: "ఈ రోజు సంపాదన",
    openRequests: "ఓపెన్ అభ్యర్థనలు",
    ridesCompletedWord: "రైడ్‌లు పూర్తయ్యాయి",
    rideCompletedWord: "రైడ్ పూర్తయింది",
    tapToViewRequests: "షేర్డ్ రైడ్‌లను చూడండి →",
    activeRideNow: "ప్రస్తుతం నడుస్తున్న రైడ్",
    btnViewActive: "రైడ్ తెరవండి",
    yourVehicle: "మీ వాహనం",
    btnEdit: "మార్చండి",
    nextRequest: "తదుపరి షేర్డ్ అభ్యర్థన",
    btnSeeAll: "అన్నీ చూడండి",
    requestsTitle: "షేర్డ్ రైడ్ అభ్యర్థనలు",
    matchingPrefix: "సరిపోలే",
    ridesWord: "రైడ్‌లు",
    liveUpdates: "లైవ్ అప్‌డేట్‌లు",
    btnSimulateRequest: "+ టెస్ట్ రైడ్",
    offlineNotice: "మీరు ఆఫ్‌లైన్‌లో ఉన్నారు. రైడ్‌ల కోసం హోమ్‌లో ఆన్‌లైన్ చేయండి.",
    btnGoOnline: "ఆన్‌లైన్ వెళ్ళండి",
    pickupLabel: "పికప్",
    dropLabel: "డ్రాప్",
    travellersSharing: "ప్రయాణికులు",
    totalFare: "మొత్తం ఛార్జీ",
    farePerPerson: "ఒక్కొక్కరికి",
    btnAccept: "అంగీకరించు",
    btnDecline: "తిరస్కరించు",
    activeTitle: "ప్రస్తుత రైడ్",
    noActiveMeta: "ప్రస్తుతం ఎలాంటి రైడ్ లేదు",
    activeEmptyTitle: "ప్రస్తుత రైడ్ లేదు",
    activeEmptySub: "ప్రయాణికుల వివరాలు చూడటానికి ఒక షేర్డ్ రైడ్ అభ్యర్థనను అంగీకరించండి.",
    btnBrowseRequests: "అభ్యర్థనలు చూడండి",
    travellersTitle: "ఈ రైడ్‌లో ప్రయాణిస్తున్నవారు",
    btnCallTraveller: "ప్రయాణికుడికి కాల్ చేయండి",
    btnCallEmergency: "అత్యవసర కాల్",
    btnCompleteRide: "ప్రయాణం పూర్తి చేయండి",
    verifiedText: "ధృవీకరించబడింది",
    earningsTitle: "సంపాదన & సమీక్షలు",
    earningsSubtitle: "పూర్తయిన రైడ్‌లు మరియు ప్రయాణికుల రేటింగ్‌లు",
    totalEarnings: "మొత్తం సంపాదన",
    completedRidesLabel: "పూర్తయిన రైడ్‌లు",
    avgRatingLabel: "సగటు రేటింగ్",
    tabCompleted: "పూర్తయిన రైడ్‌లు",
    tabReviews: "సమీక్షలు",
    noCompletedTitle: "ఇంకా పూర్తయిన రైడ్‌లు లేవు",
    noCompletedSub: "పూర్తయిన షేర్డ్ రైడ్‌లు మరియు సంపాదన వివరాలు ఇక్కడ కనిపిస్తాయి.",
    noReviewsTitle: "ఇంకా సమీక్షలు లేవు",
    noReviewsSub: "రైడ్‌లు పూర్తయిన తర్వాత ప్రయాణికుల రేటింగ్‌లు ఇక్కడ కనిపిస్తాయి.",
    noRequestsTitle: "ప్రస్తుతం ఓపెన్ అభ్యర్థనలు లేవు",
    noRequestsSub: "మీ వాహన రకానికి సరిపోయే కొత్త అభ్యర్థనలు ఇక్కడ కనిపిస్తాయి.",
    profileSettings: "డ్రైవర్ & వాహన సెట్టింగ్‌లు",
    btnClose: "మూసివేయండి",
    btnSaveVehicle: "వివరాలు సేవ్ చేయండి",
    btnSignOut: "సైన్ అవుట్",
    btnCancel: "రద్దు చేయండి",
    btnConfirm: "నిర్ధారించండి",
    confirmCompleteTitle: "ఈ రైడ్ పూర్తి చేయాలా?",
    confirmCompleteMsg: "ప్రయాణికులందరూ గమ్యస్థానానికి చేరుకున్నారని నిర్ధారించుకోండి.",
    toastDutyOnline: "మీరు ఆన్‌లైన్‌లో ఉన్నారు. రైడ్‌లకు సిద్ధంగా ఉన్నారు.",
    toastDutyOffline: "మీరు ఆఫ్‌లైన్‌లోకి వెళ్ళారు.",
    toastAccepted: "రైడ్ అంగీకరించబడింది! ప్రయాణికుల వివరాలు చూడండి.",
    toastDeclined: "అభ్యర్థన తిరస్కరించబడింది.",
    toastCompleted: "రైడ్ పూర్తయింది! మీ సంపాదనకు జోడించబడింది.",
    toastSaved: "వాహన వివరాలు నవీకరించబడ్డాయి.",
    toastNewTestRide: "కొత్త షేర్డ్ రైడ్ అభ్యర్థన వచ్చింది!",
    toastDialing: "డయలర్ తెరవబడుతోంది:",
    toastAlreadyActive: "మరొక రైడ్ అంగీకరించే ముందు ప్రస్తుత రైడ్ పూర్తి చేయండి.",
    toastGoOnlineFirst: "రైడ్ అంగీకరించడానికి ముందు ఆన్‌లైన్ చేయండి.",
    errNamePhone: "దయచేసి మీ పేరు మరియు 10-అంకెల మొబైల్ నంబర్ నమోదు చేయండి.",
    errVehicle: "దయచేసి వాహన నంబర్, సీట్లు, బేస్ రేటు నమోదు చేయండి.",
    errInvalidOtp: "తప్పు OTP. డెమో మోడ్‌లో 123456 నమోదు చేయండి.",
    sharingOne: "1 ప్రయాణికుడు షేరింగ్",
    sharingMany: "మంది షేరింగ్",
    tripPrefix: "ప్రయాణం:",
    perPersonShort: "/ ఒకరికి",
  },
};

// Helper to get translated text for the active language
function t(key) {
  return TRANSLATIONS[state.lang]?.[key] ?? TRANSLATIONS.en[key] ?? key;
}

// =====================================================================
// 3. SEEDED DEMO DATA (IN MEMORY)
// Uses EXACT collection names and fields shared across Traveller,
// Driver, and Hotel apps on Solo Pool.
// =====================================================================
function createDemoSeed() {
  return {
    users: [
      {
        uid: "traveller-1",
        name: "Ravi Kumar",
        phone: "9848011122",
        role: "traveller",
        verified: true,
        emergencyContact: "9848011199",
      },
      {
        uid: "traveller-2",
        name: "Priya Reddy",
        phone: "9849022233",
        role: "traveller",
        verified: true,
        emergencyContact: "9849022299",
      },
      {
        uid: "traveller-3",
        name: "Suresh Naidu",
        phone: "9440033344",
        role: "traveller",
        verified: true,
        emergencyContact: "9440033399",
      },
      {
        uid: "traveller-4",
        name: "Lakshmi Devi",
        phone: "9963044455",
        role: "traveller",
        verified: true,
        emergencyContact: "9963044499",
      },
      {
        uid: "traveller-5",
        name: "Karthik Varma",
        phone: "9701055566",
        role: "traveller",
        verified: false,
        emergencyContact: "9701055599",
      },
      {
        uid: "traveller-6",
        name: "Anitha Rao",
        phone: "9000066677",
        role: "traveller",
        verified: true,
        emergencyContact: "9000066699",
      },
      {
        uid: "hotel-1",
        name: "Krishna River Stay",
        phone: "8662400111",
        role: "hotel",
        verified: true,
        emergencyContact: "8662400112",
      },
    ],

    trips: [
      {
        id: "trip-101",
        destination: "Vijayawada Kanaka Durga Temple",
        date: "2026-12-19",
        budget: 1800,
        travellerIds: ["traveller-1", "traveller-2", "traveller-3"],
        status: "confirmed",
      },
      {
        id: "trip-102",
        destination: "Amaravati Stupa",
        date: "2026-12-19",
        budget: 1400,
        travellerIds: ["traveller-4", "traveller-5"],
        status: "confirmed",
      },
      {
        id: "trip-103",
        destination: "Hyderabad Charminar",
        date: "2026-12-20",
        budget: 3500,
        travellerIds: ["traveller-1", "traveller-4", "traveller-6"],
        status: "confirmed",
      },
      {
        id: "trip-104",
        destination: "Guntur Bus Stand",
        date: "2026-12-19",
        budget: 900,
        travellerIds: ["traveller-2"],
        status: "ongoing",
      },
      {
        id: "trip-105",
        destination: "Warangal Thousand Pillar Temple",
        date: "2026-12-20",
        budget: 2800,
        travellerIds: ["traveller-3", "traveller-5", "traveller-6"],
        status: "confirmed",
      },
      {
        id: "trip-106",
        destination: "Vijayawada Railway Station",
        date: "2026-12-18",
        budget: 1200,
        travellerIds: ["traveller-1", "traveller-2"],
        status: "done",
      },
      {
        id: "trip-107",
        destination: "Mangalagiri Panakala Temple",
        date: "2026-12-18",
        budget: 1100,
        travellerIds: ["traveller-3", "traveller-4", "traveller-6"],
        status: "done",
      },
    ],

    // Open requests cover auto, cab, and bike so judges can test any vehicle type
    rideRequests: [
      {
        id: "ride-201",
        tripId: "trip-101",
        pickup: "Guntur Railway Station",
        drop: "Mangalagiri Bypass Junction",
        vehicleType: "auto",
        seatsNeeded: 3,
        totalFare: 300,
        farePerPerson: 100,
        status: "open",
        driverId: null,
      },
      {
        id: "ride-202",
        tripId: "trip-102",
        pickup: "Lodge Center, Guntur",
        drop: "Nagarjuna University Gate",
        vehicleType: "auto",
        seatsNeeded: 2,
        totalFare: 220,
        farePerPerson: 110,
        status: "open",
        driverId: null,
      },
      {
        id: "ride-203",
        tripId: "trip-101",
        pickup: "Tenali Bus Complex",
        drop: "Vijayawada Benz Circle",
        vehicleType: "auto",
        seatsNeeded: 3,
        totalFare: 420,
        farePerPerson: 140,
        status: "open",
        driverId: null,
      },
      {
        id: "ride-204",
        tripId: "trip-103",
        pickup: "Guntur Bus Stand",
        drop: "Vijayawada Airport (Gannavaram)",
        vehicleType: "cab",
        seatsNeeded: 3,
        totalFare: 1200,
        farePerPerson: 400,
        status: "open",
        driverId: null,
      },
      {
        id: "ride-205",
        tripId: "trip-105",
        pickup: "Secunderabad Railway Station",
        drop: "Hitech City Metro Station",
        vehicleType: "cab",
        seatsNeeded: 3,
        totalFare: 540,
        farePerPerson: 180,
        status: "open",
        driverId: null,
      },
      {
        id: "ride-206",
        tripId: "trip-104",
        pickup: "Brodipet 4th Line, Guntur",
        drop: "Guntur Railway Station",
        vehicleType: "bike",
        seatsNeeded: 1,
        totalFare: 70,
        farePerPerson: 70,
        status: "open",
        driverId: null,
      },
      {
        id: "ride-207",
        tripId: "trip-104",
        pickup: "Ameerpet Metro, Hyderabad",
        drop: "Gachibowli Circle",
        vehicleType: "bike",
        seatsNeeded: 1,
        totalFare: 130,
        farePerPerson: 130,
        status: "open",
        driverId: null,
      },
      // Completed demo rides belonging to the demo driver
      {
        id: "ride-190",
        tripId: "trip-106",
        pickup: "Pattabhipuram, Guntur",
        drop: "Vijayawada Railway Station",
        vehicleType: "auto",
        seatsNeeded: 2,
        totalFare: 460,
        farePerPerson: 230,
        status: "completed",
        driverId: "demo-driver-1",
      },
      {
        id: "ride-191",
        tripId: "trip-107",
        pickup: "Arundelpet, Guntur",
        drop: "Mangalagiri Panakala Temple",
        vehicleType: "auto",
        seatsNeeded: 3,
        totalFare: 330,
        farePerPerson: 110,
        status: "completed",
        driverId: "demo-driver-1",
      },
    ],

    vehicles: [],

    // Shared Hotel collections (kept aligned with the platform schema)
    rooms: [
      {
        id: "room-1",
        hotelId: "hotel-1",
        hotelName: "Krishna River Stay",
        city: "Vijayawada",
        type: "shared",
        bedsAvailable: 4,
        pricePerBed: 550,
        photoUrl: "",
        amenities: ["AC", "Wi-Fi", "Hot Water"],
      },
    ],

    bookings: [
      {
        id: "booking-1",
        tripId: "trip-101",
        roomId: "room-1",
        travellerIds: ["traveller-1", "traveller-2", "traveller-3"],
        nights: 1,
        totalPrice: 1650,
        pricePerPerson: 550,
        status: "confirmed",
      },
    ],

    reviews: [
      {
        id: "rev-1",
        fromUid: "traveller-1",
        toUid: "demo-driver-1",
        tripId: "trip-106",
        rating: 5,
        comment: "Very punctual pickup at Pattabhipuram and fair shared fare for both of us.",
      },
      {
        id: "rev-2",
        fromUid: "traveller-4",
        toUid: "demo-driver-1",
        tripId: "trip-107",
        rating: 5,
        comment: "Smooth, safe driving to Mangalagiri temple. Highly recommended for solo travellers.",
      },
      {
        id: "rev-3",
        fromUid: "traveller-2",
        toUid: "demo-driver-1",
        tripId: "trip-106",
        rating: 4,
        comment: "Polite driver and clean vehicle. Helped us drop near platform 1 entrance.",
      },
    ],
  };
}

// Sample pool routes for the Demo mode "+ Test ride" button
const SAMPLE_ROUTES = {
  auto: [
    { pickup: "Koretipadu, Guntur", drop: "Amaravati Road Bus Stop", seats: 2, fare: 180 },
    { pickup: "Vijayawada PNBS", drop: "Kanaka Durga Temple Ghat", seats: 3, fare: 240 },
    { pickup: "Old Guntur Market", drop: "AIIMS Mangalagiri", seats: 2, fare: 280 },
  ],
  cab: [
    { pickup: "Vijayawada Railway Station", drop: "Amaravati Secretariat", seats: 4, fare: 880 },
    { pickup: "LB Nagar, Hyderabad", drop: "Ramoji Film City", seats: 3, fare: 750 },
    { pickup: "Guntur Bus Stand", drop: "Ongole Bypass", seats: 4, fare: 1600 },
  ],
  bike: [
    { pickup: "Srinivasarao Thota, Guntur", drop: "Guntur Collectorate", seats: 1, fare: 60 },
    { pickup: "Madhapur Metro, Hyderabad", drop: "Kondapur Junction", seats: 1, fare: 85 },
    { pickup: "Benz Circle, Vijayawada", drop: "PVP Square Mall", seats: 1, fare: 55 },
  ],
};

// =====================================================================
// 4. APP STATE & SMALL HELPERS
// =====================================================================
const state = {
  lang: loadSavedLang(),
  activeTab: "home",
  earningsSubtab: "completed",
  selectedVehicleType: "auto",

  // Currently signed-in driver & vehicle record
  driver: null, // { uid, name, phone, role, verified, emergencyContact }
  vehicle: null, // { id, driverId, type, number, seats, baseRatePerKm, area, available }

  // Live mirrors of all 7 shared Firestore collections
  collections: createDemoSeed(),

  // Requests this driver chose to decline locally (so they stay open for others)
  declinedIds: new Set(),

  // Pending OTP verification state
  otpSent: false,
  pendingLoginData: null,

  // Firebase SDK references (only populated in Live mode)
  fb: null,
  confirmationResult: null,
  unsubscribers: [],

  // Pending modal confirmation callback
  onConfirmAction: null,
  toastTimer: null,
  sampleCounter: 0,
};

function loadSavedLang() {
  try {
    const saved = window.localStorage.getItem("solopool_driver_lang");
    return saved === "te" ? "te" : "en";
  } catch {
    return "en";
  }
}

function saveLang(lang) {
  try {
    window.localStorage.setItem("solopool_driver_lang", lang);
  } catch {
    // Ignore storage errors in restricted webviews
  }
}

// Escape dynamic text before inserting into HTML to prevent XSS
function escapeHtml(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function formatINR(amount) {
  return `₹${Number(amount || 0).toLocaleString("en-IN")}`;
}

function getVehicleLabel(type) {
  if (type === "cab") return t("vehicleCab");
  if (type === "bike") return t("vehicleBike");
  return t("vehicleAuto");
}

function getInitials(name) {
  const parts = String(name || "T")
    .trim()
    .split(/\s+/)
    .slice(0, 2);
  return parts.map((p) => p[0]?.toUpperCase() || "").join("");
}

function getTripById(tripId) {
  return state.collections.trips.find((tr) => tr.id === tripId) || null;
}

function getUserById(uid) {
  return state.collections.users.find((u) => u.uid === uid) || null;
}

// Non-blocking toast message
function showToast(message) {
  const toastEl = document.getElementById("toast");
  toastEl.textContent = message;
  toastEl.classList.remove("hidden");
  clearTimeout(state.toastTimer);
  state.toastTimer = setTimeout(() => {
    toastEl.classList.add("hidden");
  }, 2800);
}

// Open custom confirmation modal (replaces window.confirm)
function openConfirmModal(title, message, onConfirm) {
  state.onConfirmAction = onConfirm;
  document.getElementById("confirm-title").textContent = title;
  document.getElementById("confirm-message").textContent = message;
  document.getElementById("confirm-modal").classList.remove("hidden");
}

function closeConfirmModal() {
  state.onConfirmAction = null;
  document.getElementById("confirm-modal").classList.add("hidden");
}

// =====================================================================
// 5. FIREBASE v10 MODULAR SDK INITIALIZATION & REAL-TIME LISTENERS
// Loaded dynamically from CDN only when real config values are provided.
// =====================================================================
async function initFirebase() {
  if (IS_DEMO_MODE) return null;
  if (state.fb) return state.fb;

  const [appMod, authMod, fsMod] = await Promise.all([
    import(/* @vite-ignore */ `${FIREBASE_CDN}/firebase-app.js`),
    import(/* @vite-ignore */ `${FIREBASE_CDN}/firebase-auth.js`),
    import(/* @vite-ignore */ `${FIREBASE_CDN}/firebase-firestore.js`),
  ]);

  const app = appMod.initializeApp(FIREBASE_CONFIG);
  const auth = authMod.getAuth(app);
  const db = fsMod.getFirestore(app);

  state.fb = { app, auth, db, authMod, fsMod };
  return state.fb;
}

// Subscribe to all 7 shared collections using Firestore onSnapshot
function startRealtimeListeners() {
  stopRealtimeListeners();
  if (IS_DEMO_MODE || !state.fb) return;

  const { db, fsMod } = state.fb;
  const collectionNames = [
    "users",
    "trips",
    "rideRequests",
    "vehicles",
    "rooms",
    "bookings",
    "reviews",
  ];

  collectionNames.forEach((name) => {
    const colRef = fsMod.collection(db, name);
    const unsub = fsMod.onSnapshot(
      colRef,
      (snapshot) => {
        state.collections[name] = snapshot.docs.map((d) => ({
          id: d.id,
          ...d.data(),
        }));

        // Keep local vehicle object synced with Firestore changes
        if (name === "vehicles" && state.driver) {
          const mine = state.collections.vehicles.find(
            (v) => v.driverId === state.driver.uid
          );
          if (mine) state.vehicle = mine;
        }

        renderAllScreens();
      },
      (err) => {
        console.error(`Firestore listener error (${name}):`, err);
        showToast("Sync issue. Check Firestore rules.");
      }
    );
    state.unsubscribers.push(unsub);
  });
}

function stopRealtimeListeners() {
  state.unsubscribers.forEach((unsub) => {
    try {
      unsub();
    } catch {
      // Ignore cleanup errors
    }
  });
  state.unsubscribers = [];
}

// =====================================================================
// 6. DERIVED DATA HELPERS
// Compute filtered lists directly from the shared collections
// =====================================================================
function getMatchingOpenRequests() {
  if (!state.vehicle) return [];
  return state.collections.rideRequests.filter(
    (req) =>
      req.status === "open" &&
      req.vehicleType === state.vehicle.type &&
      !state.declinedIds.has(req.id)
  );
}

function getActiveRide() {
  if (!state.driver) return null;
  return (
    state.collections.rideRequests.find(
      (req) => req.status === "accepted" && req.driverId === state.driver.uid
    ) || null
  );
}

function getCompletedRides() {
  if (!state.driver) return [];
  return state.collections.rideRequests.filter(
    (req) => req.status === "completed" && req.driverId === state.driver.uid
  );
}

function getDriverReviews() {
  if (!state.driver) return [];
  return state.collections.reviews.filter(
    (rev) => rev.toUid === state.driver.uid
  );
}

function getAverageRating(reviews) {
  if (!reviews.length) return null;
  const sum = reviews.reduce((acc, r) => acc + Number(r.rating || 0), 0);
  return (sum / reviews.length).toFixed(1);
}

// =====================================================================
// 7. LANGUAGE SWITCHING & SCREEN RENDERING
// =====================================================================
function applyLanguage() {
  document.documentElement.lang = state.lang;

  // Toggle active button state on both Login and Topbar switches
  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.lang === state.lang);
  });

  // Update all static text marked with data-i18n
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.dataset.i18n;
    el.textContent = t(key);
  });

  // Dynamic hints
  document.getElementById("login-mode-label").textContent = IS_DEMO_MODE
    ? t("modeDemo")
    : t("modeLive");
  document.getElementById("app-mode-text").textContent = IS_DEMO_MODE
    ? t("modeDemo")
    : t("modeLive");
  document.getElementById("otp-hint-text").textContent = IS_DEMO_MODE
    ? t("otpDemoHint")
    : t("otpLiveHint");

  if (state.driver) {
    renderAllScreens();
  }
}

function switchTab(tabName) {
  state.activeTab = tabName;

  document.querySelectorAll(".screen-panel").forEach((panel) => {
    panel.classList.toggle("active", panel.id === `tab-${tabName}`);
  });

  document.querySelectorAll(".bottom-tab, .desktop-nav-link").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.tab === tabName);
  });

  window.scrollTo({ top: 0, behavior: "smooth" });
}

function renderAllScreens() {
  if (!state.driver || !state.vehicle) return;
  renderHomeScreen();
  renderRequestsScreen();
  renderActiveRideScreen();
  renderEarningsScreen();
}

// Build reusable card markup for an open shared ride request
function buildRequestCardHtml(req) {
  const trip = getTripById(req.tripId);
  const count = Number(req.seatsNeeded || (trip ? trip.travellerIds.length : 1));
  const sharingText =
    count === 1 ? t("sharingOne") : `${count} ${t("sharingMany")}`;
  const tripInfo = trip ? `${t("tripPrefix")} ${escapeHtml(trip.destination)} · ${escapeHtml(trip.date)}` : "";

  return `
    <article class="card ride-card" data-request-id="${escapeHtml(req.id)}">
      <div class="card-top-row">
        <span class="ride-card-meta">${escapeHtml(getVehicleLabel(req.vehicleType))} · ${escapeHtml(sharingText)}</span>
        <span class="ride-card-meta tabular">${trip ? escapeHtml(trip.date) : ""}</span>
      </div>

      <div class="route-block">
        <div class="route-point">
          <span class="route-marker route-marker-pickup" aria-hidden="true"></span>
          <div>
            <span class="route-role">${escapeHtml(t("pickupLabel"))}</span>
            <span class="route-place">${escapeHtml(req.pickup)}</span>
          </div>
        </div>
        <div class="route-point">
          <span class="route-marker route-marker-drop" aria-hidden="true"></span>
          <div>
            <span class="route-role">${escapeHtml(t("dropLabel"))}</span>
            <span class="route-place">${escapeHtml(req.drop)}</span>
          </div>
        </div>
      </div>

      ${tripInfo ? `<p class="ride-card-meta">${tripInfo}</p>` : ""}

      <div class="fare-strip">
        <div class="fare-item">
          <span class="fare-label">${escapeHtml(t("travellersSharing"))}</span>
          <span class="fare-value tabular">${count}</span>
        </div>
        <div class="fare-item">
          <span class="fare-label">${escapeHtml(t("totalFare"))}</span>
          <span class="fare-value tabular">${escapeHtml(formatINR(req.totalFare))}</span>
        </div>
        <div class="fare-item">
          <span class="fare-label">${escapeHtml(t("farePerPerson"))}</span>
          <span class="fare-value fare-value-accent tabular">${escapeHtml(formatINR(req.farePerPerson))}</span>
        </div>
      </div>

      <div class="ride-actions">
        <button type="button" class="btn btn-outline-navy js-decline-ride" data-id="${escapeHtml(req.id)}">
          ${escapeHtml(t("btnDecline"))}
        </button>
        <button type="button" class="btn btn-teal js-accept-ride" data-id="${escapeHtml(req.id)}">
          ${escapeHtml(t("btnAccept"))}
        </button>
      </div>
    </article>
  `;
}

// SCREEN 2: HOME
function renderHomeScreen() {
  const openRequests = getMatchingOpenRequests();
  const completedRides = getCompletedRides();
  const activeRide = getActiveRide();
  const reviews = getDriverReviews();
  const avgRating = getAverageRating(reviews);
  const todayEarnings = completedRides.reduce(
    (sum, ride) => sum + Number(ride.totalFare || 0),
    0
  );

  document.getElementById("home-greeting").textContent = `${t("greetingPrefix")}, ${state.driver.name}`;
  document.getElementById("home-vehicle-meta").textContent =
    `${getVehicleLabel(state.vehicle.type)} · ${state.vehicle.number} · ${state.vehicle.area}`;

  // Big Online/Offline toggle visual state
  const dutyBtn = document.getElementById("duty-toggle-btn");
  const isOnline = Boolean(state.vehicle.available);
  dutyBtn.classList.toggle("is-online", isOnline);
  dutyBtn.classList.toggle("is-offline", !isOnline);
  dutyBtn.setAttribute("aria-pressed", String(isOnline));
  document.getElementById("duty-state-text").textContent = isOnline
    ? t("statusOnline")
    : t("statusOffline");
  document.getElementById("duty-sub-text").textContent = isOnline
    ? t("onlineSub")
    : t("offlineSub");

  // Earnings & open requests cards
  document.getElementById("home-earnings-value").textContent = formatINR(todayEarnings);
  const rideWord = completedRides.length === 1 ? t("rideCompletedWord") : t("ridesCompletedWord");
  document.getElementById("home-earnings-meta").textContent = `${completedRides.length} ${rideWord}`;

  document.getElementById("home-open-count").textContent = String(openRequests.length);
  document.getElementById("home-open-meta").textContent = t("tapToViewRequests");

  // Small count indicator on the mobile Requests tab icon
  const badgeEl = document.getElementById("nav-requests-count");
  badgeEl.textContent = String(openRequests.length);
  badgeEl.classList.toggle("hidden", openRequests.length === 0);

  // Active ride quick banner
  const previewEl = document.getElementById("home-active-preview");
  if (activeRide) {
    previewEl.classList.remove("hidden");
    document.getElementById("home-active-route").textContent =
      `${activeRide.pickup} → ${activeRide.drop}`;
    document.getElementById("home-active-meta").textContent =
      `${activeRide.seatsNeeded} ${t("travellersSharing").toLowerCase()} · ${formatINR(activeRide.totalFare)} ${t("totalFare").toLowerCase()}`;
  } else {
    previewEl.classList.add("hidden");
  }

  // Vehicle summary specs
  document.getElementById("spec-type").textContent = getVehicleLabel(state.vehicle.type);
  document.getElementById("spec-number").textContent = state.vehicle.number;
  document.getElementById("spec-seats").textContent = String(state.vehicle.seats);
  document.getElementById("spec-rate").textContent = `₹${state.vehicle.baseRatePerKm}/km`;
  document.getElementById("spec-area").textContent = state.vehicle.area;
  document.getElementById("spec-rating").textContent = avgRating ? `${avgRating} ★` : "–";

  // Next open request quick card on Home
  const nextSection = document.getElementById("home-next-request-section");
  const nextSlot = document.getElementById("home-next-request-slot");
  if (!activeRide && openRequests.length > 0) {
    nextSection.classList.remove("hidden");
    nextSlot.innerHTML = buildRequestCardHtml(openRequests[0]);
  } else {
    nextSection.classList.add("hidden");
    nextSlot.innerHTML = "";
  }
}

// SCREEN 3: SHARED RIDE REQUESTS
function renderRequestsScreen() {
  const openRequests = getMatchingOpenRequests();
  const listEl = document.getElementById("requests-list");
  const simBtn = document.getElementById("simulate-request-btn");
  const offlineBanner = document.getElementById("offline-banner");

  document.getElementById("requests-filter-meta").textContent =
    `${t("matchingPrefix")} ${getVehicleLabel(state.vehicle.type)} ${t("ridesWord")} · ${openRequests.length} · ${t("liveUpdates")}`;

  // Show "+ Test ride" only in Demo mode for easy live testing
  simBtn.classList.toggle("hidden", !IS_DEMO_MODE);
  offlineBanner.classList.toggle("hidden", Boolean(state.vehicle.available));

  if (openRequests.length === 0) {
    listEl.innerHTML = `
      <div class="card empty-state">
        <h2 class="empty-title">${escapeHtml(t("noRequestsTitle"))}</h2>
        <p class="empty-sub">${escapeHtml(t("noRequestsSub"))}</p>
        ${
          IS_DEMO_MODE
            ? `<button type="button" class="btn btn-outline-teal btn-md js-simulate-inline">${escapeHtml(t("btnSimulateRequest"))}</button>`
            : ""
        }
      </div>
    `;
    return;
  }

  listEl.innerHTML = openRequests.map(buildRequestCardHtml).join("");
}

// SCREEN 4: ACTIVE RIDE
function renderActiveRideScreen() {
  const activeRide = getActiveRide();
  const container = document.getElementById("active-ride-container");
  const metaEl = document.getElementById("active-trip-meta");

  if (!activeRide) {
    metaEl.textContent = t("noActiveMeta");
    container.innerHTML = `
      <div class="card empty-state">
        <h2 class="empty-title">${escapeHtml(t("activeEmptyTitle"))}</h2>
        <p class="empty-sub">${escapeHtml(t("activeEmptySub"))}</p>
        <button type="button" class="btn btn-teal btn-md js-go-requests">
          ${escapeHtml(t("btnBrowseRequests"))}
        </button>
      </div>
    `;
    return;
  }

  const trip = getTripById(activeRide.tripId);
  const travellerIds = trip?.travellerIds || [];
  const travellers = travellerIds
    .map((id) => getUserById(id))
    .filter(Boolean);

  metaEl.textContent = trip
    ? `${t("tripPrefix")} ${trip.destination} · ${trip.date}`
    : `${getVehicleLabel(activeRide.vehicleType)} · ${activeRide.seatsNeeded} ${t("travellersSharing").toLowerCase()}`;

  const primaryTraveller = travellers[0] || {
    name: "Traveller",
    phone: "9848011122",
    emergencyContact: "",
  };

  const travellerRowsHtml = travellers.length
    ? travellers
        .map(
          (u) => `
      <div class="traveller-row">
        <div class="traveller-info">
          <span class="traveller-avatar" aria-hidden="true">${escapeHtml(getInitials(u.name))}</span>
          <div>
            <p class="traveller-name">${escapeHtml(u.name)}</p>
            <p class="traveller-meta tabular">+91 ${escapeHtml(u.phone)}${u.verified ? ` · ${escapeHtml(t("verifiedText"))}` : ""}</p>
          </div>
        </div>
        <a
          href="tel:+91${escapeHtml(u.phone)}"
          class="btn btn-outline-teal btn-sm js-call-link"
          data-phone="${escapeHtml(u.phone)}"
          data-name="${escapeHtml(u.name)}"
        >
          Call
        </a>
      </div>
    `
        )
        .join("")
    : `<p class="traveller-meta">${escapeHtml(activeRide.seatsNeeded)} ${escapeHtml(t("sharingMany"))}</p>`;

  const emergencyPhone =
    state.driver.emergencyContact || primaryTraveller.emergencyContact || "";

  container.innerHTML = `
    <div class="active-layout">
      <section class="card active-hero">
        <div class="route-block">
          <div class="route-point">
            <span class="route-marker route-marker-pickup" aria-hidden="true"></span>
            <div>
              <span class="route-role">${escapeHtml(t("pickupLabel"))}</span>
              <span class="route-place">${escapeHtml(activeRide.pickup)}</span>
            </div>
          </div>
          <div class="route-point">
            <span class="route-marker route-marker-drop" aria-hidden="true"></span>
            <div>
              <span class="route-role">${escapeHtml(t("dropLabel"))}</span>
              <span class="route-place">${escapeHtml(activeRide.drop)}</span>
            </div>
          </div>
        </div>

        <div class="fare-strip" style="margin-top:16px;">
          <div class="fare-item">
            <span class="fare-label">${escapeHtml(t("travellersSharing"))}</span>
            <span class="fare-value tabular">${escapeHtml(activeRide.seatsNeeded)}</span>
          </div>
          <div class="fare-item">
            <span class="fare-label">${escapeHtml(t("totalFare"))}</span>
            <span class="fare-value tabular">${escapeHtml(formatINR(activeRide.totalFare))}</span>
          </div>
          <div class="fare-item">
            <span class="fare-label">${escapeHtml(t("farePerPerson"))}</span>
            <span class="fare-value fare-value-accent tabular">${escapeHtml(formatINR(activeRide.farePerPerson))}</span>
          </div>
        </div>

        <div class="active-cta-stack" style="margin-top:18px;">
          <a
            href="tel:+91${escapeHtml(primaryTraveller.phone)}"
            class="btn btn-orange btn-lg js-call-link"
            data-phone="${escapeHtml(primaryTraveller.phone)}"
            data-name="${escapeHtml(primaryTraveller.name)}"
          >
            ${escapeHtml(t("btnCallTraveller"))}
          </a>
          <button
            type="button"
            class="btn btn-teal btn-lg js-complete-ride"
            data-id="${escapeHtml(activeRide.id)}"
          >
            ${escapeHtml(t("btnCompleteRide"))}
          </button>
        </div>
      </section>

      <section class="card">
        <h2 class="section-heading">${escapeHtml(t("travellersTitle"))}</h2>
        <div class="traveller-list">${travellerRowsHtml}</div>
        ${
          emergencyPhone
            ? `
          <div style="margin-top:16px;">
            <a
              href="tel:+91${escapeHtml(emergencyPhone)}"
              class="btn btn-outline-navy btn-md js-call-link"
              style="width:100%;"
              data-phone="${escapeHtml(emergencyPhone)}"
              data-name="${escapeHtml(t("labelEmergency"))}"
            >
              ${escapeHtml(t("btnCallEmergency"))} · +91 ${escapeHtml(emergencyPhone)}
            </a>
          </div>
        `
            : ""
        }
      </section>
    </div>
  `;
}

// SCREEN 5: EARNINGS & REVIEWS
function renderEarningsScreen() {
  const completedRides = getCompletedRides();
  const reviews = getDriverReviews();
  const totalEarnings = completedRides.reduce(
    (sum, ride) => sum + Number(ride.totalFare || 0),
    0
  );
  const avgRating = getAverageRating(reviews);

  document.getElementById("earnings-total").textContent = formatINR(totalEarnings);
  document.getElementById("earnings-count").textContent = String(completedRides.length);
  document.getElementById("earnings-rating").textContent = avgRating ? `${avgRating} ★` : "–";

  const completedList = document.getElementById("completed-rides-list");
  const reviewsList = document.getElementById("reviews-list");

  // Toggle subtab visibility
  document.querySelectorAll(".seg-btn").forEach((btn) => {
    const isActive = btn.dataset.subtab === state.earningsSubtab;
    btn.classList.toggle("active", isActive);
    btn.setAttribute("aria-selected", String(isActive));
  });
  completedList.classList.toggle("hidden", state.earningsSubtab !== "completed");
  reviewsList.classList.toggle("hidden", state.earningsSubtab !== "reviews");

  // Completed rides list
  if (completedRides.length === 0) {
    completedList.innerHTML = `
      <div class="card empty-state">
        <h2 class="empty-title">${escapeHtml(t("noCompletedTitle"))}</h2>
        <p class="empty-sub">${escapeHtml(t("noCompletedSub"))}</p>
      </div>
    `;
  } else {
    completedList.innerHTML = completedRides
      .slice()
      .reverse()
      .map((ride) => {
        const trip = getTripById(ride.tripId);
        return `
          <article class="card">
            <div class="history-card-top">
              <h3 class="history-route">${escapeHtml(ride.pickup)} → ${escapeHtml(ride.drop)}</h3>
              <span class="history-fare tabular">${escapeHtml(formatINR(ride.totalFare))}</span>
            </div>
            <p class="history-meta tabular">
              ${escapeHtml(getVehicleLabel(ride.vehicleType))} · ${escapeHtml(ride.seatsNeeded)} ${escapeHtml(t("travellersSharing").toLowerCase())} · ${escapeHtml(formatINR(ride.farePerPerson))} ${escapeHtml(t("perPersonShort"))}
            </p>
            ${trip ? `<p class="history-meta">${escapeHtml(trip.destination)} · ${escapeHtml(trip.date)}</p>` : ""}
          </article>
        `;
      })
      .join("");
  }

  // Reviews list
  if (reviews.length === 0) {
    reviewsList.innerHTML = `
      <div class="card empty-state">
        <h2 class="empty-title">${escapeHtml(t("noReviewsTitle"))}</h2>
        <p class="empty-sub">${escapeHtml(t("noReviewsSub"))}</p>
      </div>
    `;
  } else {
    reviewsList.innerHTML = reviews
      .map((rev) => {
        const reviewer = getUserById(rev.fromUid);
        const trip = getTripById(rev.tripId);
        const stars = "★".repeat(Math.max(1, Math.min(5, Number(rev.rating || 5))));
        const emptyStars = "☆".repeat(5 - stars.length);
        return `
          <article class="card">
            <div class="history-card-top">
              <div>
                <h3 class="traveller-name">${escapeHtml(reviewer ? reviewer.name : "Traveller")}</h3>
                ${trip ? `<p class="traveller-meta">${escapeHtml(trip.destination)} · ${escapeHtml(trip.date)}</p>` : ""}
              </div>
              <span class="review-stars tabular" aria-label="${escapeHtml(rev.rating)} out of 5">${stars}${emptyStars}</span>
            </div>
            <p class="review-comment">${escapeHtml(rev.comment)}</p>
          </article>
        `;
      })
      .join("");
  }
}

// =====================================================================
// 8. USER ACTIONS (Login, Duty Toggle, Accept/Decline/Complete, Settings)
// =====================================================================
function setLoginError(msg) {
  const errEl = document.getElementById("login-error");
  if (!msg) {
    errEl.textContent = "";
    errEl.classList.add("hidden");
    return;
  }
  errEl.textContent = msg;
  errEl.classList.remove("hidden");
}

function readLoginForm() {
  const name = document.getElementById("driver-name").value.trim();
  const phone = document.getElementById("driver-phone").value.replace(/\D/g, "");
  const vehicleType = state.selectedVehicleType;
  const vehicleNumber = document.getElementById("vehicle-number").value.trim().toUpperCase();
  const seats = Number(document.getElementById("vehicle-seats").value);
  const baseRatePerKm = Number(document.getElementById("base-rate").value);
  const area = document.getElementById("working-area").value;
  const emergencyContact = document.getElementById("emergency-contact").value.replace(/\D/g, "");

  return {
    name,
    phone,
    vehicleType,
    vehicleNumber,
    seats,
    baseRatePerKm,
    area,
    emergencyContact,
  };
}

async function handleSendOtp() {
  setLoginError("");
  const data = readLoginForm();

  if (!data.name || data.phone.length !== 10) {
    setLoginError(t("errNamePhone"));
    return;
  }
  if (!data.vehicleNumber || !data.seats || !data.baseRatePerKm) {
    setLoginError(t("errVehicle"));
    return;
  }

  state.pendingLoginData = data;
  const sendBtn = document.getElementById("send-otp-btn");

  if (IS_DEMO_MODE) {
    revealOtpBox();
    return;
  }

  // Live Firebase Phone Authentication
  try {
    sendBtn.disabled = true;
    const fb = await initFirebase();
    if (!window.recaptchaVerifier) {
      window.recaptchaVerifier = new fb.authMod.RecaptchaVerifier(
        fb.auth,
        "recaptcha-container",
        { size: "invisible" }
      );
    }
    state.confirmationResult = await fb.authMod.signInWithPhoneNumber(
      fb.auth,
      `+91${data.phone}`,
      window.recaptchaVerifier
    );
    revealOtpBox();
  } catch (err) {
    console.error("Phone Auth error:", err);
    setLoginError(err.message || "Could not send OTP. Check Firebase Phone Auth settings.");
  } finally {
    sendBtn.disabled = false;
  }
}

function revealOtpBox() {
  state.otpSent = true;
  document.getElementById("otp-section").classList.remove("hidden");
  document.getElementById("send-otp-btn").classList.add("hidden");
  document.getElementById("verify-otp-btn").classList.remove("hidden");
  const otpInput = document.getElementById("otp-input");
  otpInput.focus();
}

async function handleVerifyLogin(event) {
  event.preventDefault();
  setLoginError("");

  if (!state.otpSent) {
    await handleSendOtp();
    return;
  }

  const data = readLoginForm();
  const otpCode = document.getElementById("otp-input").value.trim();

  if (!data.name || data.phone.length !== 10) {
    setLoginError(t("errNamePhone"));
    return;
  }
  if (!data.vehicleNumber || !data.seats || !data.baseRatePerKm) {
    setLoginError(t("errVehicle"));
    return;
  }

  let uid = "demo-driver-1";

  if (IS_DEMO_MODE) {
    if (otpCode !== DEMO_OTP) {
      setLoginError(t("errInvalidOtp"));
      return;
    }
  } else {
    try {
      const cred = await state.confirmationResult.confirm(otpCode);
      uid = cred.user.uid;
    } catch (err) {
      console.error("OTP verification failed:", err);
      setLoginError(t("errInvalidOtp"));
      return;
    }
  }

  // Create/update the driver record (users collection)
  const driverUser = {
    uid,
    name: data.name,
    phone: data.phone,
    role: "driver",
    verified: true,
    emergencyContact: data.emergencyContact,
  };

  // Create/update the vehicle record (vehicles collection)
  const vehicleDoc = {
    id: `veh-${uid}`,
    driverId: uid,
    type: data.vehicleType,
    number: data.vehicleNumber,
    seats: data.seats,
    baseRatePerKm: data.baseRatePerKm,
    area: data.area,
    available: true,
  };

  if (IS_DEMO_MODE) {
    state.collections.users = state.collections.users.filter((u) => u.uid !== uid);
    state.collections.users.push(driverUser);
    state.collections.vehicles = [vehicleDoc];
  } else {
    const fb = await initFirebase();
    await fb.fsMod.setDoc(fb.fsMod.doc(fb.db, "users", uid), driverUser, { merge: true });
    await fb.fsMod.setDoc(fb.fsMod.doc(fb.db, "vehicles", vehicleDoc.id), vehicleDoc, {
      merge: true,
    });
    startRealtimeListeners();
  }

  state.driver = driverUser;
  state.vehicle = vehicleDoc;

  // Transition from Login Screen to Main App Shell
  document.getElementById("login-screen").classList.add("hidden");
  document.getElementById("app-shell").classList.remove("hidden");
  switchTab("home");
  renderAllScreens();
}

// Toggle Online / Offline -> updates vehicles.available
async function toggleDutyStatus() {
  if (!state.vehicle) return;
  const nextAvailable = !state.vehicle.available;
  state.vehicle.available = nextAvailable;

  if (!IS_DEMO_MODE && state.fb) {
    try {
      await state.fb.fsMod.updateDoc(
        state.fb.fsMod.doc(state.fb.db, "vehicles", state.vehicle.id),
        { available: nextAvailable }
      );
    } catch (err) {
      console.error("Failed to update availability:", err);
      state.vehicle.available = !nextAvailable;
      showToast("Could not update duty status.");
      return;
    }
  }

  showToast(nextAvailable ? t("toastDutyOnline") : t("toastDutyOffline"));
  renderAllScreens();
}

// Accept shared ride request -> updates status="accepted", driverId=driver.uid
async function acceptRideRequest(rideId) {
  if (!state.vehicle?.available) {
    showToast(t("toastGoOnlineFirst"));
    return;
  }
  if (getActiveRide()) {
    showToast(t("toastAlreadyActive"));
    switchTab("active");
    return;
  }

  const req = state.collections.rideRequests.find((r) => r.id === rideId);
  if (!req) return;

  if (IS_DEMO_MODE) {
    req.status = "accepted";
    req.driverId = state.driver.uid;
  } else if (state.fb) {
    try {
      await state.fb.fsMod.updateDoc(
        state.fb.fsMod.doc(state.fb.db, "rideRequests", rideId),
        { status: "accepted", driverId: state.driver.uid }
      );
    } catch (err) {
      console.error("Failed to accept ride:", err);
      showToast("Could not accept ride.");
      return;
    }
  }

  showToast(t("toastAccepted"));
  renderAllScreens();
  switchTab("active");
}

// Decline shared ride locally (keeps request open for other drivers)
function declineRideRequest(rideId) {
  state.declinedIds.add(rideId);
  showToast(t("toastDeclined"));
  renderAllScreens();
}

// Complete active ride -> updates status="completed"
async function completeActiveRide(rideId) {
  const req = state.collections.rideRequests.find((r) => r.id === rideId);
  if (!req) return;

  if (IS_DEMO_MODE) {
    req.status = "completed";
  } else if (state.fb) {
    try {
      await state.fb.fsMod.updateDoc(
        state.fb.fsMod.doc(state.fb.db, "rideRequests", rideId),
        { status: "completed" }
      );
    } catch (err) {
      console.error("Failed to complete ride:", err);
      showToast("Could not complete ride.");
      return;
    }
  }

  showToast(t("toastCompleted"));
  state.earningsSubtab = "completed";
  renderAllScreens();
  switchTab("earnings");
}

// Demo helper: inject a realistic shared ride matching the driver's vehicle type
function simulateIncomingRequest() {
  if (!IS_DEMO_MODE || !state.vehicle) return;
  const pool = SAMPLE_ROUTES[state.vehicle.type] || SAMPLE_ROUTES.auto;
  const sample = pool[state.sampleCounter % pool.length];
  state.sampleCounter += 1;

  const newRide = {
    id: `ride-sim-${Date.now()}`,
    tripId: "trip-101",
    pickup: sample.pickup,
    drop: sample.drop,
    vehicleType: state.vehicle.type,
    seatsNeeded: sample.seats,
    totalFare: sample.fare,
    farePerPerson: Math.round(sample.fare / sample.seats),
    status: "open",
    driverId: null,
  };

  state.collections.rideRequests.unshift(newRide);
  showToast(t("toastNewTestRide"));
  renderAllScreens();
}

// Vehicle settings sheet
function openProfileSheet() {
  if (!state.vehicle) return;
  document.getElementById("edit-vehicle-type").value = state.vehicle.type;
  document.getElementById("edit-vehicle-number").value = state.vehicle.number;
  document.getElementById("edit-vehicle-seats").value = state.vehicle.seats;
  document.getElementById("edit-base-rate").value = state.vehicle.baseRatePerKm;
  document.getElementById("edit-area").value = state.vehicle.area;
  document.getElementById("profile-sheet").classList.remove("hidden");
}

function closeProfileSheet() {
  document.getElementById("profile-sheet").classList.add("hidden");
}

async function handleSaveVehicle(event) {
  event.preventDefault();
  if (!state.vehicle) return;

  const updated = {
    ...state.vehicle,
    type: document.getElementById("edit-vehicle-type").value,
    number: document.getElementById("edit-vehicle-number").value.trim().toUpperCase(),
    seats: Number(document.getElementById("edit-vehicle-seats").value),
    baseRatePerKm: Number(document.getElementById("edit-base-rate").value),
    area: document.getElementById("edit-area").value,
  };

  if (IS_DEMO_MODE) {
    state.vehicle = updated;
    state.collections.vehicles = [updated];
  } else if (state.fb) {
    await state.fb.fsMod.setDoc(
      state.fb.fsMod.doc(state.fb.db, "vehicles", updated.id),
      updated,
      { merge: true }
    );
    state.vehicle = updated;
  }

  closeProfileSheet();
  showToast(t("toastSaved"));
  renderAllScreens();
}

async function handleSignOut() {
  stopRealtimeListeners();
  if (!IS_DEMO_MODE && state.fb) {
    try {
      await state.fb.authMod.signOut(state.fb.auth);
    } catch {
      // Ignore sign-out errors
    }
  }

  closeProfileSheet();
  state.driver = null;
  state.vehicle = null;
  state.otpSent = false;
  state.declinedIds.clear();
  if (IS_DEMO_MODE) {
    state.collections = createDemoSeed();
  }

  // Reset login button visibility
  document.getElementById("otp-input").value = "";
  document.getElementById("otp-section").classList.add("hidden");
  document.getElementById("send-otp-btn").classList.remove("hidden");
  document.getElementById("verify-otp-btn").classList.add("hidden");
  setLoginError("");

  document.getElementById("app-shell").classList.add("hidden");
  document.getElementById("login-screen").classList.remove("hidden");
}

// Suggest sensible seats & base rate defaults when driver picks Auto/Cab/Bike
function selectLoginVehicleType(type) {
  state.selectedVehicleType = type;
  document.querySelectorAll(".vehicle-option").forEach((btn) => {
    const active = btn.dataset.vehicle === type;
    btn.classList.toggle("active", active);
    btn.setAttribute("aria-checked", String(active));
  });

  const seatsInput = document.getElementById("vehicle-seats");
  const rateInput = document.getElementById("base-rate");
  if (type === "auto") {
    seatsInput.value = 3;
    rateInput.value = 14;
  } else if (type === "cab") {
    seatsInput.value = 4;
    rateInput.value = 18;
  } else {
    seatsInput.value = 1;
    rateInput.value = 8;
  }
}

// =====================================================================
// 9. EVENT LISTENERS & APP STARTUP
// =====================================================================
function wireEventListeners() {
  // Language toggle buttons (EN / తెలుగు)
  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.lang = btn.dataset.lang;
      saveLang(state.lang);
      applyLanguage();
    });
  });

  // Login vehicle type cards
  document.querySelectorAll(".vehicle-option").forEach((btn) => {
    btn.addEventListener("click", () => selectLoginVehicleType(btn.dataset.vehicle));
  });

  // Login OTP send & submit
  document.getElementById("send-otp-btn").addEventListener("click", handleSendOtp);
  document.getElementById("login-form").addEventListener("submit", handleVerifyLogin);

  // Navigation tabs (mobile bottom bar + desktop top bar)
  document.querySelectorAll(".bottom-tab, .desktop-nav-link").forEach((btn) => {
    btn.addEventListener("click", () => switchTab(btn.dataset.tab));
  });

  // Home interactions
  document.getElementById("duty-toggle-btn").addEventListener("click", toggleDutyStatus);
  document.getElementById("home-open-card").addEventListener("click", () => switchTab("requests"));
  document.getElementById("home-see-all-btn").addEventListener("click", () => switchTab("requests"));
  document.getElementById("home-open-active-btn").addEventListener("click", () => switchTab("active"));
  document.getElementById("home-edit-vehicle-btn").addEventListener("click", openProfileSheet);

  // Requests header actions
  document.getElementById("simulate-request-btn").addEventListener("click", simulateIncomingRequest);
  document.getElementById("quick-online-btn").addEventListener("click", () => {
    if (!state.vehicle?.available) toggleDutyStatus();
  });

  // Earnings subtab toggle (Completed rides / Traveller reviews)
  document.querySelectorAll(".seg-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.earningsSubtab = btn.dataset.subtab;
      renderEarningsScreen();
    });
  });

  // Profile / Vehicle settings sheet
  document.getElementById("open-profile-btn").addEventListener("click", openProfileSheet);
  document.getElementById("close-profile-btn").addEventListener("click", closeProfileSheet);
  document.getElementById("profile-sheet").addEventListener("click", (e) => {
    if (e.target.id === "profile-sheet") closeProfileSheet();
  });
  document.getElementById("profile-form").addEventListener("submit", handleSaveVehicle);
  document.getElementById("sign-out-btn").addEventListener("click", handleSignOut);

  // Confirmation modal buttons
  document.getElementById("confirm-cancel-btn").addEventListener("click", closeConfirmModal);
  document.getElementById("confirm-modal").addEventListener("click", (e) => {
    if (e.target.id === "confirm-modal") closeConfirmModal();
  });
  document.getElementById("confirm-ok-btn").addEventListener("click", () => {
    const fn = state.onConfirmAction;
    closeConfirmModal();
    if (typeof fn === "function") fn();
  });

  // Delegated click handler for dynamically rendered cards & CTAs
  document.getElementById("app-shell").addEventListener("click", (e) => {
    const acceptBtn = e.target.closest(".js-accept-ride");
    if (acceptBtn) {
      acceptRideRequest(acceptBtn.dataset.id);
      return;
    }

    const declineBtn = e.target.closest(".js-decline-ride");
    if (declineBtn) {
      declineRideRequest(declineBtn.dataset.id);
      return;
    }

    const completeBtn = e.target.closest(".js-complete-ride");
    if (completeBtn) {
      const rideId = completeBtn.dataset.id;
      openConfirmModal(t("confirmCompleteTitle"), t("confirmCompleteMsg"), () => {
        completeActiveRide(rideId);
      });
      return;
    }

    const goReqBtn = e.target.closest(".js-go-requests");
    if (goReqBtn) {
      switchTab("requests");
      return;
    }

    const simInlineBtn = e.target.closest(".js-simulate-inline");
    if (simInlineBtn) {
      simulateIncomingRequest();
      return;
    }

    const callLink = e.target.closest(".js-call-link");
    if (callLink) {
      showToast(`${t("toastDialing")} ${callLink.dataset.name} (+91 ${callLink.dataset.phone})`);
    }
  });
}

// Start the app on load
wireEventListeners();
applyLanguage();
