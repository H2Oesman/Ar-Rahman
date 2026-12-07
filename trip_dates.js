/* =====================================================================
   ARRAHMAN TOURS · TRIP SETTINGS
   One file for the things that change from trip to trip.
   Upload it next to Arrahman_Umrah.html and index.html on GitHub.

   HOW TO EDIT
   • Dates are always written 'YYYY-MM-DD', e.g. '2027-03-18'.
   • Times are 24-hour 'HH:MM', e.g. '06:35' or '15:20'.
   • Use straight quotes ' ' (not curly ‘ ’) and keep the comma at the end of each line.
   • Anything you delete here falls back to the value built into the page.
   • Days such as 'returnFlight+1' mean "one day after returnFlight".
   • To try a different file without replacing this one, open the page with
     ?Dates=trip_2027  (loads trip_2027.js from the same folder).
   ===================================================================== */
window.TRIP = {

    /* ---------- Key dates ---------- */
    departure:       '2026-11-23',   // group leaves North America (Seattle TK 204); other dates count from this
    returnFlight:    '2026-12-03',   // TK 115 Jeddah → Istanbul
    zoomMeeting:     '2026-11-08',   // pre-trip Zoom meeting
    whatsappStart:   '2026-11-13',   // WhatsApp group opens
    scheduleChecked: '2026-11-10',   // "schedule last checked" date shown on the page
    hijriYear:       1448,           // shown in the footer

    /* ---------- Hotels ---------- */
    hotelMadinah: 'Millennium Al Aqeeq',
    hotelMakkah:  'Al Safwah Royale Orchid',

    /* ---------- Links ---------- */
    // Umrah Training (English) and Manasik Umrah (Bahasa Indonesia) PDFs
    training:     'https://drive.google.com/file/d/10Sfl3lc-ovJ5T1gvjswBiRtQTVVHx22r/view?usp=drive_link',  // English training
    trainingID:   'https://drive.google.com/file/d/1aQ6_JO7GO8A2rBfYxMsV6tLHZIESAd9l/view?usp=sharing',     // Bahasa Indonesia training
    // Donation link (top Donate button and the appeal pop-up)
    donate:       'https://fundraise.humanconcern.org/discover-volunteers-2026-usd-herman-oesman',
    feedbackForm: 'https://docs.google.com/forms/d/1QxTe83bw0vQX-jZGU2DuqFkPadcDLsqjtknbhFZgf3Y/viewform',
    instagram:    'https://www.instagram.com/arrahman_pnw/',
    website:      'https://www.arrahman-tours.com',

    /* ---------- Return: Jeddah → Istanbul (Information for tonight) ----------
       utcOffset: the hour offset from UTC at that airport (Jeddah and Istanbul +3).
       group: true marks the group flight; the Istanbul connection time is counted from its arrival. */
    jeddahFlights: [
        { flight: 'TK 97',  depart: '06:35', arrive: '10:45', departTerminal: 'Jeddah Terminal 1', arriveTerminal: 'Istanbul Airport', note: 'Early flight, some travellers only', noteID: 'Penerbangan pagi, sebagian jemaah', utcOffset: 3 },
        { flight: 'TK 115', depart: '08:15', arrive: '12:25', departTerminal: 'Jeddah Terminal 1', arriveTerminal: 'Istanbul Airport', note: 'Group flight', noteID: 'Penerbangan rombongan', utcOffset: 3, group: true },
    ],

    /* ---------- Return: Istanbul → home, one line per city ----------
       city must match a city in the Flight Itinerary menu.
       utcOffset is the home airport's offset in December (Seattle -8, New York -5, Jakarta +7 …). */
    homeFlights: [
        { city: "Seattle", flight: "TK 203", departDay: "returnFlight", depart: "15:20", arriveDay: "returnFlight", arrive: "17:05", utcOffset: -8, airport: "Seattle–Tacoma International Airport (SEA)" },
        { city: "Atlanta", flight: "TK 31", departDay: "returnFlight", depart: "15:25", arriveDay: "returnFlight", arrive: "19:45", utcOffset: -5, airport: "Hartsfield–Jackson Atlanta International Airport (ATL)" },
        { city: "Boston", flight: "TK 81", departDay: "returnFlight", depart: "15:40", arriveDay: "returnFlight", arrive: "18:05", utcOffset: -5, airport: "Boston Logan International Airport (BOS)" },
        { city: "Chicago", flight: "TK 5", departDay: "returnFlight", depart: "15:35", arriveDay: "returnFlight", arrive: "18:20", utcOffset: -6, airport: "Chicago O’Hare International Airport (ORD)" },
        { city: "Dallas/Fort Worth", flight: "TK 191", departDay: "returnFlight", depart: "14:25", arriveDay: "returnFlight", arrive: "18:25", utcOffset: -6, airport: "Dallas Fort Worth International Airport (DFW)" },
        { city: "Denver", flight: "TK 201", departDay: "returnFlight+1", depart: "14:55", arriveDay: "returnFlight+1", arrive: "17:25", utcOffset: -7, airport: "Denver International Airport (DEN)" },
        { city: "Detroit", flight: "TK 205", departDay: "returnFlight", depart: "14:50", arriveDay: "returnFlight", arrive: "18:00", utcOffset: -5, airport: "Detroit Metropolitan Wayne County Airport (DTW)" },
        { city: "Houston", flight: "TK 33", departDay: "returnFlight", depart: "14:50", arriveDay: "returnFlight", arrive: "19:05", utcOffset: -6, airport: "George Bush Intercontinental Airport, Houston (IAH)" },
        { city: "Jakarta", flight: "TK 56", departDay: "returnFlight+1", depart: "02:20", arriveDay: "returnFlight+1", arrive: "18:00", utcOffset: 7, airport: "Soekarno–Hatta International Airport, Jakarta (CGK)" },
        { city: "Los Angeles", flight: "TK 9", departDay: "returnFlight", depart: "13:50", arriveDay: "returnFlight", arrive: "16:35", utcOffset: -8, airport: "Los Angeles International Airport (LAX)" },
        { city: "Miami", flight: "TK 77", departDay: "returnFlight", depart: "15:40", arriveDay: "returnFlight", arrive: "20:35", utcOffset: -5, airport: "Miami International Airport (MIA)" },
        { city: "Montreal", flight: "TK 35", departDay: "returnFlight", depart: "15:45", arriveDay: "returnFlight", arrive: "18:00", utcOffset: -5, airport: "Montréal–Trudeau International Airport (YUL)" },
        { city: "New York", flight: "TK 1", departDay: "returnFlight", depart: "15:20", arriveDay: "returnFlight", arrive: "18:20", utcOffset: -5, airport: "John F. Kennedy International Airport, New York (JFK)" },
        { city: "Newark", flight: "TK 29", departDay: "returnFlight", depart: "19:30", arriveDay: "returnFlight", arrive: "22:30", utcOffset: -5, airport: "Newark Liberty International Airport (EWR)" },
        { city: "San Francisco", flight: "TK 79", departDay: "returnFlight", depart: "13:50", arriveDay: "returnFlight", arrive: "16:30", utcOffset: -8, airport: "San Francisco International Airport (SFO)" },
        { city: "Toronto", flight: "TK 17", departDay: "returnFlight", depart: "15:25", arriveDay: "returnFlight", arrive: "18:20", utcOffset: -5, airport: "Toronto Pearson International Airport (YYZ)" },
        { city: "Vancouver", flight: "TK 75", departDay: "returnFlight+1", depart: "15:25", arriveDay: "returnFlight+1", arrive: "17:55", utcOffset: -8, airport: "Vancouver International Airport (YVR)" },
        { city: "Washington, D.C.", flight: "TK 7", departDay: "returnFlight", depart: "16:10", arriveDay: "returnFlight", arrive: "19:25", utcOffset: -5, airport: "Washington Dulles International Airport (IAD)" },
    ],
};
