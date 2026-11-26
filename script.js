
// Prototype classroom database.
// Room references and approximate coordinates
// must be verified before official publication.

const classrooms = [
    {
        name: "Room B22",
        room: "B22",
        building: "Main Building",
        zone: "Blue Zone",
        floor: "Ground Floor",
        x: 26,
        y: 75
    },
    {
        name: "Room B20",
        room: "B20",
        building: "Main Building",
        zone: "Blue Zone",
        floor: "Ground Floor",
        x: 23,
        y: 66
    },
    {
        name: "Room G12",
        room: "G12",
        building: "Main Building",
        zone: "Green Zone",
        floor: "Ground Floor",
        x: 24,
        y: 37
    },
    {
        name: "Room R03",
        room: "R03",
        building: "Main Building",
        zone: "Red Zone",
        floor: "Ground Floor",
        x: 59,
        y: 72
    }
];

// Starting locations with approximate map coordinates.

const startingLocations = {
    "main-entrance": {
        name: "Main Entrance",
        x: 84,
        y: 69
    },
    "reception": {
        name: "Reception",
        x: 82,
        y: 60
    },
    "library": {
        name: "Elaine Thomas Library"
    },
    "refectory": {
        name: "Refectory",
        x: 73,
        y: 75
    }
};

// Existing B22 demonstration route.
// This is not a verified walking route.

const demoRoutes = {
    "main-entrance-B22":
        "84,69 84,62 75,62 65,62 55,62 45,62 35,62 26,62 26,75"
};

let selectedClassroom = null;
let currentDirections = "";

// Search for a classroom.

function searchClass() {

    clearNavigation();

    const searchInput = document
        .getElementById("classSearch")
        .value.trim().toLowerCase();

    const start = document
        .getElementById("startLocation").value;

    const results = document
        .getElementById("results");

    if (!searchInput) {
        results.textContent =
            "Please enter a classroom or room number.";
        return;
    }

    if (!start) {
        results.textContent =
            "Please select your starting location.";
        return;
    }

    const match = classrooms.find(item =>
        item.room.toLowerCase() === searchInput ||
        item.name.toLowerCase() === searchInput
    );

    if (!match) {
        results.textContent =
            "Classroom not found. Please try B22, B20, G12 or R03.";
        return;
    }

    selectedClassroom = match;

    results.innerHTML = `
        <h3>${match.name}</h3>
        <p><strong>Room:</strong> ${match.room}</p>
        <p><strong>Building:</strong> ${match.building}</p>
        <p><strong>Zone:</strong> ${match.zone}</p>
        <p><strong>Floor:</strong> ${match.floor}</p>
        <p><em>Prototype map reference — not an official room listing.</em></p>
    `;

    showNavigation(match, start);
    updateMapRoute(match, start);
}

// Display navigation information.

function showNavigation(classroom, start) {

    const location = startingLocations[start];

    const routeAvailable =
        Boolean(demoRoutes[start + "-" + classroom.room]);

    let instructions;

    if (routeAvailable) {
        instructions =
            "A demonstration route is displayed on the map. " +
            "Exact turns and walking time require campus verification.";
    } else {
        instructions =
            "The classroom location is shown on the map. " +
            "Detailed walking directions are not available yet.";
    }

    document.getElementById("navigation").innerHTML = `
        <h2>Campus Navigation</h2>

        <p>
            <strong>Starting Location:</strong>
            ${location.name}
        </p>

        <p>
            <strong>Destination:</strong>
            ${classroom.room}
        </p>

        <p>
            <strong>Building:</strong>
            ${classroom.building}
        </p>

        <p>
            <strong>Zone:</strong>
            ${classroom.zone}
        </p>

        <p>${instructions}</p>
    `;

    currentDirections =
        "Prototype classroom navigation. " +
        "Starting location: " + location.name + ". " +
        "Your destination is room " + classroom.room + ". " +
        "The room is in the " + classroom.building + ", " +
        classroom.zone + ", on the " + classroom.floor + ". " +
        instructions;
}

// Update the campus map.

function updateMapRoute(classroom, start) {

    const destination = document
        .getElementById("destinationMarker");

    const startMarker = document
        .getElementById("startMarker");

    const path = document
        .getElementById("navigationPath");

    const status = document
        .getElementById("mapStatus");

    const location = startingLocations[start];

    destination.textContent = classroom.room;
    destination.style.left = classroom.x + "%";
    destination.style.top = classroom.y + "%";
    destination.style.display = "block";

    if (location.x !== undefined &&
        location.y !== undefined) {

        startMarker.textContent = location.name;
        startMarker.style.left = location.x + "%";
        startMarker.style.top = location.y + "%";
        startMarker.style.display = "block";

    } else {
        startMarker.style.display = "none";
    }

    const route = demoRoutes[start + "-" + classroom.room];

    if (route) {

        path.setAttribute("points", route);
        path.style.display = "block";

        status.textContent =
            "Unverified demonstration route to " +
            classroom.room + ".";

    } else {

        path.setAttribute("points", "");
        path.style.display = "none";

        status.textContent =
            "Approximate location of " +
            classroom.room +
            ". Walking route not yet available.";
    }
}

// English voice assistance.

function speakDirections() {

    if (!("speechSynthesis" in window)) {
        alert("Voice navigation is not supported in this browser.");
        return;
    }

    if (!selectedClassroom || !currentDirections) {
        alert("Please search for a classroom first.");
        return;
    }

    window.speechSynthesis.cancel();

    const speech = new SpeechSynthesisUtterance(
        currentDirections
    );

    speech.lang = "en-GB";
    speech.rate = 0.9;
    speech.pitch = 1;

    window.speechSynthesis.speak(speech);
}

// Stop voice assistance.

function stopSpeaking() {
    if ("speechSynthesis" in window) {
        window.speechSynthesis.cancel();
    }
}

// Clear previous navigation.

function clearNavigation() {

    stopSpeaking();

    selectedClassroom = null;
    currentDirections = "";

    document.getElementById("destinationMarker")
        .style.display = "none";

    document.getElementById("startMarker")
        .style.display = "none";

    document.getElementById("navigationPath")
        .setAttribute("points", "");

    document.getElementById("mapStatus").textContent =
        "Search for a classroom to view its location.";

    document.getElementById("navigation").innerHTML = `
        <h2>Campus Navigation</h2>
        <p>Select your starting location and classroom to view directions.</p>
    `;
}

// Clear outdated results if the search changes.

document.getElementById("classSearch")
    .addEventListener("input", function () {
        clearNavigation();
        document.getElementById("results").textContent =
            "Press Search Classroom to find your room.";
    });

document.getElementById("startLocation")
    .addEventListener("change", function () {
        clearNavigation();
        document.getElementById("results").textContent =
            "Press Search Classroom to update your route.";
    });

// Allow searching using the Enter key.

document.getElementById("classSearch")
    .addEventListener("keydown", function(event) {

        if (event.key === "Enter") {
            searchClass();
        }

    });

// ADVANCED CAMPUS NAVIGATION

const campusMapPanel = document.getElementById("campusMap");
const campusMapImage = document.querySelector(".map-container");
const campusRoute = document.getElementById("navigationPath");

let mapZoom = 100;
let routeAnimation = null;
let gpsWatch = null;

// Create map controls

const mapControls = document.createElement("div");

mapControls.style.cssText = `
    display: flex;
    gap: 8px;
    flex-wrap: wrap;
    margin: 12px 0;
`;

mapControls.innerHTML = `
    <button id="zoomOut">− Zoom</button>
    <button id="zoomIn">+ Zoom</button>
    <button id="playRoute">▶ Play Route</button>
    <button id="stopRoute">■ Stop Route</button>
`;

campusMapImage.before(mapControls);

mapControls.querySelectorAll("button").forEach(button => {
    button.style.width = "auto";
    button.style.flex = "1";
});

// Scrollable map

const mapViewport = document.createElement("div");

mapViewport.style.cssText = `
    width: 100%;
    overflow: auto;
    max-height: 650px;
    border-radius: 10px;
`;

campusMapImage.before(mapViewport);
mapViewport.appendChild(campusMapImage);

// Zoom functions

document.getElementById("zoomIn").onclick = function () {
    mapZoom = Math.min(250, mapZoom + 25);
    campusMapImage.style.width = mapZoom + "%";
};

document.getElementById("zoomOut").onclick = function () {
    mapZoom = Math.max(100, mapZoom - 25);
    campusMapImage.style.width = mapZoom + "%";
};

// Moving blue location marker

const movingDot = document.createElement("div");

movingDot.style.cssText = `
    position: absolute;
    width: 18px;
    height: 18px;
    background: #2563eb;
    border: 3px solid white;
    border-radius: 50%;
    box-shadow: 0 0 0 7px rgba(37,99,235,0.25);
    transform: translate(-50%, -50%);
    z-index: 20;
    pointer-events: none;
    display: none;
`;

campusMapImage.appendChild(movingDot);

const previewStatus = document.createElement("p");

previewStatus.style.cssText = `
    color: #2563eb;
    font-weight: bold;
    font-size: 14px;
`;

mapControls.after(previewStatus);

// Stop route preview

function stopRoutePreview() {

    if (routeAnimation !== null) {
        cancelAnimationFrame(routeAnimation);
        routeAnimation = null;
    }

    movingDot.style.display = "none";
    previewStatus.textContent = "";
}

document.getElementById("stopRoute").onclick =
    stopRoutePreview;

// Play route animation

document.getElementById("playRoute").onclick = function () {

    stopRoutePreview();

    const points = campusRoute.getAttribute("points");

    if (!points || !points.trim()) {
        alert("Walking route is not available for this destination yet. Please try B22, B20, G12 or R03.");
        return;
    }

    const totalLength = campusRoute.getTotalLength();

    if (!totalLength) return;

    movingDot.style.display = "block";

    const duration = 15000;
    const startTime = performance.now();

    function animateRoute(now) {

        const progress = Math.min(
            (now - startTime) / duration, 1
        );

        const point = campusRoute.getPointAtLength(
            totalLength * progress
        );

        movingDot.style.left = point.x + "%";
        movingDot.style.top = point.y + "%";

        const remaining = Math.ceil(
            (1 - progress) * 15
        );

        previewStatus.textContent =
            "Route simulation: " +
            remaining + " seconds remaining";

        if (progress < 1) {

            routeAnimation =
                requestAnimationFrame(animateRoute);

        } else {

            routeAnimation = null;

            previewStatus.textContent =
                "Destination reached — route preview completed.";

            if ("speechSynthesis" in window) {

                const message = new SpeechSynthesisUtterance(
                    "You have reached your destination in the route preview."
                );

                message.lang = "en-GB";

                window.speechSynthesis.speak(message);
            }
        }
    }

    routeAnimation =
        requestAnimationFrame(animateRoute);
};

// Stop animation when search changes

document.getElementById("classSearch")
    .addEventListener("input", stopRoutePreview);

document.getElementById("startLocation")
    .addEventListener("change", stopRoutePreview);

// LIVE LOCATION FEATURE

const gpsPanel = document.createElement("div");

gpsPanel.style.cssText = `
    margin-top: 18px;
    padding: 15px;
    background: #eef4ff;
    border-radius: 12px;
`;

gpsPanel.innerHTML = `
    <h3>Live Location</h3>

    <button id="gpsButton">
        📍 Use My Current Location
    </button>

    <button id="stopGPS">
        Stop Location Tracking
    </button>

    <p id="gpsStatus">
        Location tracking is off.
    </p>

    <a id="gpsMapLink"
       target="_blank"
       rel="noopener noreferrer"
       hidden>
       View My Location on Google Maps
    </a>
`;

document.getElementById("results").after(gpsPanel);

const gpsStatus = document.getElementById("gpsStatus");
const gpsLink = document.getElementById("gpsMapLink");

document.getElementById("gpsButton").onclick = function () {

    if (!navigator.geolocation) {

        gpsStatus.textContent =
            "Location is not supported by this browser.";

        return;
    }

    if (gpsWatch !== null) {
        navigator.geolocation.clearWatch(gpsWatch);
    }

    gpsStatus.textContent =
        "Requesting your location permission...";

    gpsWatch = navigator.geolocation.watchPosition(

        function (position) {

            const latitude = position.coords.latitude;
            const longitude = position.coords.longitude;
            const accuracy = position.coords.accuracy;

            gpsStatus.textContent =
                "Location detected. Latitude: " +
                latitude.toFixed(5) +
                " | Longitude: " +
                longitude.toFixed(5) +
                " | Accuracy: approximately " +
                Math.round(accuracy) + " metres.";

            gpsLink.href =
                "https://www.google.com/maps?q=" +
                latitude + "," + longitude;

            gpsLink.hidden = false;
            gpsLink.style.display = "block";
        },

        function (error) {

            gpsStatus.textContent =
                "Location unavailable: " + error.message;

            gpsLink.hidden = true;
            gpsLink.style.display = "none";
        },

        {
            enableHighAccuracy: true,
            timeout: 15000,
            maximumAge: 0
        }
    );
};

document.getElementById("stopGPS").onclick = function () {

    if (gpsWatch !== null) {

        navigator.geolocation.clearWatch(gpsWatch);

        gpsWatch = null;
    }

    gpsStatus.textContent =
        "Location tracking stopped.";

    gpsLink.hidden = true;
    gpsLink.style.display = "none";
};

window.addEventListener("pagehide", function () {

    if (gpsWatch !== null) {
        navigator.geolocation.clearWatch(gpsWatch);
    }
});
// WALKING TIME ESTIMATION

const walkingTimeBox = document.createElement("div");

walkingTimeBox.style.cssText = `
    background: #e8f2ff;
    padding: 15px;
    border-radius: 12px;
    margin-top: 15px;
`;

walkingTimeBox.innerHTML = `
    <h3>Estimated Walking Time</h3>
    <p>Select your destination.</p>
`;

document.getElementById("results")
    .after(walkingTimeBox);

function updateWalkingTime() {

    const room = document.getElementById("classSearch")
        .value.trim().toUpperCase();

    const start = document.getElementById("startLocation")
        .value;

    if (room === "B22" && start === "main-entrance") {

        walkingTimeBox.innerHTML = `
            <h3>🚶 Approximately 2 minutes</h3>
            <p>Main Entrance → B22</p>
            <small>Illustrative prototype estimate.
            Actual walking time not verified.</small>
        `;

    } else {

        walkingTimeBox.innerHTML = `
            <h3>Estimated Walking Time</h3>
            <p>Walking time not available for this route.</p>
        `;
    }
}

document.querySelector('button[onclick="searchClass()"]')
    .addEventListener("click", updateWalkingTime);

document.getElementById("classSearch")
    .addEventListener("input", updateWalkingTime);

document.getElementById("startLocation")
    .addEventListener("change", updateWalkingTime);

// MULTIPLE CLASSROOM ROUTE PREVIEWS

const demoWalkingTimes = {};

// Generate illustrative routes for existing rooms

Object.entries(startingLocations).forEach(([key, start]) => {

    if (!Number.isFinite(start.x) ||
        !Number.isFinite(start.y)) {
        return;
    }

    classrooms.forEach(room => {

        if (!Number.isFinite(room.x) ||
            !Number.isFinite(room.y)) {
            return;
        }

        const routeKey = key + "-" + room.room;

        if (!demoRoutes[routeKey]) {

            demoRoutes[routeKey] =
                `${start.x},${start.y} ` +
                `${start.x},62 ` +
                `${room.x},62 ` +
                `${room.x},${room.y}`;
        }

        const points = demoRoutes[routeKey]
            .trim()
            .split(/\s+/)
            .map(point => point.split(",").map(Number));

        let distance = 0;

        for (let i = 1; i < points.length; i++) {

            distance += Math.hypot(
                points[i][0] - points[i - 1][0],
                points[i][1] - points[i - 1][1]
            );
        }

        demoWalkingTimes[routeKey] =
            Math.max(1, Math.round(distance / 39));
    });
});

// Updated walking time for available rooms

function updateWalkingTime() {

    const start =
        document.getElementById("startLocation").value;

    if (!selectedClassroom) {

        walkingTimeBox.innerHTML = `
            <h3>Estimated Walking Time</h3>
            <p>Search for your destination.</p>
        `;

        return;
    }

    const routeKey =
        start + "-" + selectedClassroom.room;

    const minutes = routeKey === "main-entrance-B125"
    ? 3
    : demoWalkingTimes[routeKey];

    if (minutes) {

        walkingTimeBox.innerHTML = `
            <h3>🚶 Approximately ${minutes}
            ${minutes === 1 ? "minute" : "minutes"}</h3>

            <p>${startingLocations[start].name}
            → ${selectedClassroom.room}</p>

            <small>Simulated walking estimate.
            Actual route and time are not verified.</small>
        `;

    } else {

        walkingTimeBox.innerHTML = `
            <h3>Estimated Walking Time</h3>
            <p>Route not available for this location.</p>
        `;
    }
}

// Refresh walking time after every search

const previousSearchClass = searchClass;

searchClass = function () {

    stopRoutePreview();

    previousSearchClass();

    updateWalkingTime();
};

document.getElementById("classSearch")
    .addEventListener("input", updateWalkingTime);

document.getElementById("startLocation")
    .addEventListener("change", updateWalkingTime);

document.getElementById("playRoute")
    .addEventListener("click", function () {

        if (selectedClassroom &&
            campusRoute.getAttribute("points")) {

            document.getElementById("mapStatus")
                .textContent =
                "Simulated route to " +
                selectedClassroom.room +
                ". Not verified for real walking.";
        }
    });

updateWalkingTime();

 // EXTENDED CAMPUS DIRECTORY

(() => {

    const groups = [
        ["Main Building", "Ground Floor", "Blue Zone",
        "B32 B30 B29 B34 B20 B22 B22A B28 B33 B27A B27 B24 B25 B26 B21 B08 B07 B09 B11 B13 B02 B01 B03 B09A B04 B05 B06"],

        ["Main Building", "Ground Floor", "Green Zone",
        "G32 G31 G30 G27 G28 G12 G03 G02 G01 G05 G06 G09 G29 G38 G10 G11 G15 G14 G13 G20 G21 G22 G23 G17"],

        ["Main Building", "Ground Floor", "Yellow Zone",
        "Y24 Y21C Y23 Y22 Y21A Y13 Y12 Y11 Y01 Y29 Y31 Y25 Y26 Y27 Y28 Y32 Y12A Y01A Y04 Y05 Y06 Y15 Y14 Y20 Y02 Y03 Y21B"],

        ["Main Building", "Ground Floor", "Red Zone",
        "R31B R31A R31C R33 R36 R35 R34 R32 R38 R39 R37 R27 R19 R18 R18E R18B R18C R18A R14 R16 R13 R12 R10 R08 R07 R06 R05B R05A R04 R03 R01A R01B R01C R50"],

        ["Main Building", "Ground Floor", "White Zone",
        "W48 W44 W45 W50 W43A W42 W41 W40 W38 W39 W30 W49 W52 W53 W35 W36 W33 W31 W32 W34 W25 W25A W24 W23 W22 W21 W20 W19 W17 W26 W15 W16 W10 W09 W08 W06C W06B W06A W05 W04 W02 W01 W07 W612 W63"],

        ["Main Building", "First Floor", "Blue Zone",
        "B125 B124 B123 B127 B126 B191 B192 B120 B121 B122 B190 B110 B109 B108 B111 B112 B113 B114 B115 B106 B103 B102 B101 B104 B105 B132 B131 B130 B129 B128"],

        ["Main Building", "First Floor", "Green Zone",
        "G140 G141 G142 G143 G144 G145 G146 G147 G160D G160C G160B G160 G161 G193 G162 G150 G149 G148 G151 G152 G173 G172 G171 G174 G175 G181 G178 G180 G179"],

        ["Main Building", "First Floor", "White Zone",
        "W125 W123 W121 W120 W119 W117 W118 W116 W115 W104 W103 W108 W109 W110 W111 W132 W136 W101 W102 W130 W131 W137 W138 W139 W107 W106 W105A W105B W105C W105D"],

        ["Main Building", "First Floor", "Red Zone", "R128"],

        ["Main Building", "Second Floor Mezzanine", "Red Zone", "R130"],

        ["Main Building", "First Floor", "Not specified", "VC1 VC4"],

        ["Elaine Thomas Library", "Ground Floor", "Library",
        "LL023 LL024 LL020 LL029 LL016 LL017 LL011"],

        ["John Luard Building", "Ground Floor", "Games Technology",
        "JL01B JL01A JL01C JL08 JL07 JL01D JL04"],

        ["John Luard Building", "First Floor", "Games Technology",
        "JL11E JL11D JL11C JL11B JL11A JL16 JL17 JL17A"],

        ["John Luard Building", "Second Floor", "Games Technology",
        "JL21A JL21B JL21C JL23 JL24"],

        ["Film & Media Centre", "Ground Floor", "Media",
        "RG03 RG10 RG09 RG05 RG06 RG07 RG21"],

        ["Film & Media Centre", "First Floor", "Media",
        "RF08 RF07 RF03 RF09"]
    ];

    groups.forEach(([building, floor, zone, rooms]) => {

        rooms.split(" ").forEach(room => {

            if (!classrooms.some(item => item.room === room)) {

                classrooms.push({
                    name: "Room " + room,
                    room,
                    building,
                    floor,
                    zone
                });
            }
        });
    });

    const facilities = [
        "Main Entrance",
        "Reception",
        "Refectory",
        "Accommodation Office",
        "Students' Union",
        "Art Shop",
        "Campus Registry",
        "Equipment Hire",
        "Print Bureau",
        "Hopfield House",
        "John Luard Building",
        "Elaine Thomas Library",
        "Film & Media Centre",
        "Main Building",
        "Craft Study Centre",
        "Post Room / Portacabin",
        "Student Village",
        "University Walk",
        "James Hockey Gallery"
    ];

    facilities.forEach(name => {

        classrooms.push({
            name: name,
            room: name,
            building: [
                "Main Entrance",
                "Reception",
                "Refectory",
                "Accommodation Office",
                "Students' Union",
                "Art Shop",
                "Campus Registry",
                "Equipment Hire",
                "Print Bureau",
                "James Hockey Gallery"
            ].includes(name) ? "Main Building" : name,

            floor: "See campus map",
            zone: "Campus facility"
        });
    });

    // Search suggestions

    const input = document.getElementById("classSearch");

    const suggestions = document.createElement("datalist");

    suggestions.id = "campusSuggestions";

    classrooms.forEach(room => {

        const option = document.createElement("option");

        option.value = room.room;
        option.label = room.building + " - " + room.floor;

        suggestions.appendChild(option);
    });

    document.body.appendChild(suggestions);

    input.setAttribute("list", "campusSuggestions");

    input.placeholder = "Search room or building";

    // Protect map from unverified coordinates

    const originalMapUpdate = updateMapRoute;

    updateMapRoute = function(room, start) {

        if (!Number.isFinite(room.x) ||
            !Number.isFinite(room.y)) {

            document.getElementById("destinationMarker")
                .style.display = "none";

            document.getElementById("navigationPath")
                .setAttribute("points", "");

            document.getElementById("mapStatus")
                .textContent =
                room.name +
                " found in campus directory. Map route pending verification.";

            return;
        }

        originalMapUpdate(room, start);
    };

    const originalNavigation = showNavigation;

    showNavigation = function(room, start) {

        originalNavigation(room, start);

        if (!Number.isFinite(room.x) ||
            !Number.isFinite(room.y)) {

            const message =
                "Destination found: " + room.name +
                ". Building: " + room.building +
                ". Floor: " + room.floor +
                ". Exact walking directions are not yet available.";

            document.getElementById("navigation")
                .lastElementChild.textContent = message;

            currentDirections = message;
        }
    };

    // Improved search

    const oldSearch = searchClass;

    searchClass = function() {

        const query = input.value.trim().toLowerCase();

        const match = classrooms.find(room =>
            room.room.toLowerCase() === query ||
            room.name.toLowerCase() === query
        );

        if (match) {
            input.value = match.room;
        }

        oldSearch();

        if (query && !match) {

            document.getElementById("results")
                .textContent =
                "Location not found. Please select a room or building from the search suggestions.";
        }
    };

    const count = document.createElement("p");

    count.textContent =
        classrooms.length + " campus directory entries available";

    count.style.cssText =
        "color:#2563eb;font-size:13px;font-weight:bold;";

    input.after(count);

})();


// AUTOMATIC FLOOR MAP SWITCHING

(() => {

    const mapImage = document.querySelector(".campus-image");

    const floorLabel = document.createElement("h3");

    floorLabel.textContent = "Ground Floor Map";

    mapControls.before(floorLabel);

    const oldMapFunction = updateMapRoute;

    updateMapRoute = function(room, start) {

        const firstFloor =
            room.building === "Main Building" &&
            room.floor === "First Floor";

        mapImage.src = firstFloor
            ? "first-floor-map.png"
            : "ground-floor-map.png";

        floorLabel.textContent = firstFloor
            ? "First Floor Map"
            : "Ground Floor Map";

        oldMapFunction(room, start);

        if (firstFloor) {

            document.getElementById("mapStatus")
                .textContent =
                room.name + " - First Floor, " +
                room.zone +
                ". Exact walking route pending verification.";
        }
    };

})();

// SMART ROUTE BUTTON

(() => {

    const playButton =
        document.getElementById("playRoute");

    function refreshRouteButton() {

        const route =
            campusRoute.getAttribute("points");

        const available = Boolean(
            selectedClassroom && route && route.trim()
        );

        playButton.disabled = !available;

        playButton.textContent = available
            ? "▶ Play Route"
            : "Route Not Available";

        playButton.style.opacity =
            available ? "1" : "0.5";

        playButton.style.cursor =
            available ? "pointer" : "not-allowed";
    }

    const oldSearch = searchClass;

    searchClass = function() {
        oldSearch();
        refreshRouteButton();
    };

    document.getElementById("classSearch")
        .addEventListener("input", refreshRouteButton);

    document.getElementById("startLocation")
        .addEventListener("change", refreshRouteButton);

    refreshRouteButton();

})();

// FIRST FLOOR ROOM POSITIONS

(() => {

    const firstFloorPositions = {
        B101: [5.8, 49.5],
        B102: [5.8, 53.6],
        B103: [5.8, 56.7],
        B106: [5.3, 64.3],
        B120: [11, 69.9],
        B123: [15.4, 71.1],
        B124: [20.2, 71.1],
        B125: [25, 71.1],
        B126: [28.7, 71.1],
        B127: [30.9, 71.1],
        B190: [21.5, 49.2],
        B191: [20.6, 54.4],
        B192: [20.6, 60.7],

        G151: [12.2, 30.1],
        G152: [12.2, 34.4],
        G160: [5.8, 42.5],
        G161: [5.8, 37.6],
        G162: [5.8, 32.1],
        G174: [21.8, 29.7],
        G175: [21.8, 34],
        G193: [17.2, 41.4],

        W103: [44.6, 20.9],
        W104: [48.1, 21.8],
        W108: [52.2, 16],
        W109: [48.1, 16],
        W110: [44, 16],
        W111: [40.6, 17.2],
        W123: [60.4, 49.8],
        W125: [53.5, 50],
        W132: [36.4, 17.1],
        W136: [36.4, 20.5],

        R128: [42.7, 71.4],
        VC1: [48.2, 50.2]
    };

    const previousMapUpdate = updateMapRoute;

    updateMapRoute = function(room, start) {

        previousMapUpdate(room, start);

        const position =
            firstFloorPositions[room.room];

        if (position &&
            room.floor === "First Floor") {

            const marker =
                document.getElementById(
                    "destinationMarker"
                );

            marker.textContent = room.room;

            marker.style.left = position[0] + "%";
            marker.style.top = position[1] + "%";

            marker.style.display = "block";

            document.getElementById("mapStatus")
                .textContent =
                room.room +
                " located on the First Floor map.";

        }
    };

})();

// B125 MULTI-FLOOR NAVIGATION PREVIEW

(() => {

    const mapImage =
        document.querySelector(".campus-image");

    const playButton =
        document.getElementById("playRoute");

    const originalSearch = searchClass;
    const originalPlay = playButton.onclick;

    let multiFloorActive = false;

    const groundRoute =
        "82,74 81,60 65,59 61,59 40,59 37,65 37,85 41,85 41,95";

    const firstRoute =
        "30.5,76.5 30.5,74 25,74 25,71.1";

    function isB125Route() {

        return selectedClassroom &&
            selectedClassroom.room === "B125" &&
            document.getElementById("startLocation")
            .value === "main-entrance";
    }

    function announce(message) {

        if ("speechSynthesis" in window) {

            const speech =
                new SpeechSynthesisUtterance(message);

            speech.lang = "en-GB";

            window.speechSynthesis.speak(speech);
        }
    }

    searchClass = function() {

        multiFloorActive = false;

        originalSearch();

        if (!isB125Route()) return;

        walkingTimeBox.innerHTML = `
            <h3>🚶 Approximately 3 minutes</h3>
            <p>Main Entrance → Stairwell 2 → B125</p>
            <small>Illustrative multi-floor route.
            Actual walking time not verified.</small>
        `;

        playButton.disabled = false;
        playButton.style.opacity = "1";
        playButton.style.cursor = "pointer";
        playButton.textContent = "▶ Play Route";

        currentDirections =
            "Demonstration route to room B125. " +
            "Proceed towards Stairwell 2. " +
            "Go upstairs to the first floor. " +
            "Continue towards room B125 in the Blue Zone. " +
            "This route requires campus verification.";
    };

    function animateSegment(points, duration, callback) {

        campusRoute.setAttribute("points", points);
        campusRoute.style.display = "block";

        movingDot.style.display = "block";

        const length = campusRoute.getTotalLength();
        const beginning = performance.now();

        function frame(now) {

            if (!multiFloorActive) return;

            const progress = Math.min(
                (now - beginning) / duration, 1
            );

            const point =
                campusRoute.getPointAtLength(
                    length * progress
                );

            movingDot.style.left = point.x + "%";
            movingDot.style.top = point.y + "%";

            if (progress < 1) {

                routeAnimation =
                    requestAnimationFrame(frame);

            } else {

                routeAnimation = null;

                callback();
            }
        }

        routeAnimation =
            requestAnimationFrame(frame);
    }

    playButton.onclick = function() {

        if (!isB125Route()) {

            originalPlay.call(this);

            return;
        }

        stopRoutePreview();
        stopSpeaking();

        multiFloorActive = true;

        const label =
            mapControls.previousElementSibling;

        mapImage.src = "ground-floor-map.png";

        label.textContent = "Ground Floor Map";

        document.getElementById("destinationMarker")
            .style.display = "none";

        document.getElementById("mapStatus")
            .textContent =
            "Simulated route towards Stairwell 2";

        announce(
            "Route preview started. " +
            "Proceed towards Stairwell 2."
        );

        animateSegment(groundRoute, 10000, () => {

            if (!multiFloorActive) return;

            mapImage.src = "first-floor-map.png";

            label.textContent = "First Floor Map";

            document.getElementById("mapStatus")
                .textContent =
                "First Floor - Route preview to B125";

            announce(
                "Go upstairs to the first floor. " +
                "Continue towards room B125."
            );

            animateSegment(firstRoute, 5000, () => {

                multiFloorActive = false;

                updateMapRoute(
                    selectedClassroom,
                    "main-entrance"
                );

                previewStatus.textContent =
                    "B125 reached - simulation completed.";

                announce(
                    "You have reached room B125 " +
                    "in the route preview."
                );
            });
        });
    };

    ["classSearch", "startLocation"].forEach(id => {

        document.getElementById(id)
            .addEventListener("change", () => {

                multiFloorActive = false;
                stopRoutePreview();
            });
    });

})();
// FIX B125 WALKING TIME

(() => {

    const oldWalkingTime = updateWalkingTime;

    updateWalkingTime = function() {

        const start =
            document.getElementById("startLocation").value;

        if (selectedClassroom &&
            selectedClassroom.room === "B125" &&
            start === "main-entrance") {

            walkingTimeBox.innerHTML = `
                <h3>🚶 Approximately 3 minutes</h3>
                <p>Main Entrance → Stairwell 2 → B125</p>
                <small>Simulated walking estimate.
                Actual time not verified.</small>
            `;

        } else {

            oldWalkingTime();
        }
    };

    const oldSearch = searchClass;

    searchClass = function() {

        oldSearch();

        updateWalkingTime();
    };

})();
// COMMON GROUND FLOOR NAVIGATION

(() => {

    const positions = {

        B32: [14.73,67.92],
        B34: [15.48,72.50],
        B30: [14.73,76.92],
        B29: [14.84,83.96],
        B22A: [19.89,77.09],
        B28: [19.89,84.12],
        B24: [24.19,85.60],
        B25: [23.98,90.18],
        B06: [32.26,89.20],
        B07: [30.65,83.63],
        B08: [27.20,83.63],
        B09: [30.22,75.45],
        B11: [30.43,68.90],
        B03: [34.41,69.23],
        B09A: [34.41,73.00],
        B04: [34.41,77.74],
        B05: [34.41,82.82],

        G30: [13.76,39.93],
        G31: [13.76,45.83],
        G32: [13.76,53.52],
        G28: [21.61,38.13],
        G27: [21.61,43.70],
        G03: [26.45,52.70],
        G02: [30.75,52.70],
        G01: [31.18,56.46],
        G14: [31.72,39.12],
        G13: [31.72,44.68],
        G15: [31.29,35.02],
        G05: [21.40,57.28],

        Y24: [38.06,40.10],
        Y21C: [43.23,39.12],
        Y21B: [48.17,39.12],
        Y21A: [53.23,39.12],
        Y20: [58.17,39.12],
        Y23: [48.06,43.21],
        Y22: [51.29,43.21],
        Y13: [53.33,47.79],
        Y12: [52.58,53.85],
        Y11: [52.58,57.28],
        Y01: [58.60,53.19],
        Y02: [61.83,53.03],
        Y03: [63.44,53.03],

        R19: [47.10,63.83],
        R18: [51.18,73.98],
        R18A: [50.22,79.05],
        R14: [47.74,83.31],
        R16: [51.08,83.31],
        R06: [54.19,78.89],
        R07: [54.19,83.63],
        R04: [58.71,74.80],
        R05A: [58.60,78.89],
        R05B: [58.60,83.63],
        R08: [57.53,89.20],
        R10: [53.01,89.85],
        R12: [50.43,89.85],
        R13: [46.99,89.85],
        R31A: [39.89,68.74],
        R31B: [39.78,73.16],
        R32: [41.29,76.92],
        R33: [38.92,80.69],
        R34: [41.29,79.54],
        R35: [41.29,82.65],
        R36: [39.03,84.29],

        W48: [70.43,73.00],
        W30: [77.20,68.09],
        W39: [76.02,81.83],
        W38: [75.27,88.38],
        W17: [83.23,38.79],
        W26: [79.89,45.50],
        W02: [61.83,22.91],
        W04: [59.89,28.97],
        W05: [62.80,28.97],
        W08: [67.42,29.79],
        W09: [69.78,28.81],
        W10: [72.37,28.81]
    };

    for (const room of classrooms) {

        const position = positions[room.room];

        if (!position ||
            room.floor !== "Ground Floor" ||
            room.building !== "Main Building") {

            continue;
        }

        if (Number.isFinite(room.x)) continue;

        [room.x, room.y] = position;

        for (const [key, start] of
            Object.entries(startingLocations)) {

            if (!Number.isFinite(start.x) ||
                !Number.isFinite(start.y)) {

                continue;
            }

            const routeKey = key + "-" + room.room;

            const points = [
                [start.x, start.y],
                [start.x, 59.5],
                [room.x, 59.5],
                [room.x, room.y]
            ];

            demoRoutes[routeKey] = points
                .map(point => point.join(","))
                .join(" ");

            let distance = 0;

            for (let i = 1; i < points.length; i++) {

                distance += Math.hypot(
                    points[i][0] - points[i-1][0],
                    points[i][1] - points[i-1][1]
                );
            }

            demoWalkingTimes[routeKey] =
                Math.max(1, Math.round(distance / 39));
        }
    }

    const previousSearch = searchClass;

    searchClass = function() {

        previousSearch();

        if (!selectedClassroom ||
            !positions[selectedClassroom.room]) {

            return;
        }

        const start = document
            .getElementById("startLocation").value;

        const routeKey =
            start + "-" + selectedClassroom.room;

        if (!demoRoutes[routeKey]) return;

        const message =
            "Schematic route preview to " +
            selectedClassroom.room +
            ". The line may cross walls. " +
            "Do not use as real walking directions.";

        document.getElementById("mapStatus")
            .textContent = message;

        document.getElementById("navigation")
            .lastElementChild.textContent = message;

        currentDirections = message;
    };

})();

// COMMON FIRST FLOOR NAVIGATION

(() => {

    const positions = {
        B101: [5.8,49.5],
        B102: [5.8,53.6],
        B103: [5.8,56.7],
        B106: [5.3,64.3],
        B120: [11,69.9],
        B123: [15.4,71.1],
        B124: [20.2,71.1],
        B126: [28.7,71.1],
        B127: [30.9,71.1],
        B190: [21.5,49.2],
        B191: [20.6,54.4],
        B192: [20.6,60.7],

        G151: [12.2,30.1],
        G152: [12.2,34.4],
        G160: [5.8,42.5],
        G161: [5.8,37.6],
        G162: [5.8,32.1],
        G174: [21.8,29.7],
        G175: [21.8,34],
        G193: [17.2,41.4],

        W103: [44.6,20.9],
        W104: [48.1,21.8],
        W108: [52.2,16],
        W109: [48.1,16],
        W110: [44,16],
        W111: [40.6,17.2],
        W123: [60.4,49.8],
        W125: [53.5,50],
        W132: [36.4,17.1],
        W136: [36.4,20.5],

        R128: [42.7,71.4],
        VC1: [48.2,50.2]
    };

    const playButton =
        document.getElementById("playRoute");

    const mapImage =
        document.querySelector(".campus-image");

    const oldSearch = searchClass;
    const oldPlay = playButton.onclick;

    function available() {

        return selectedClassroom &&
            positions[selectedClassroom.room] &&
            document.getElementById("startLocation")
                .value === "main-entrance";
    }

    function getMinutes(room) {

        const [x,y] = positions[room];

        return 2 + Math.max(
            1,
            Math.round(
                Math.hypot(x-30.5,y-76.5)/25
            )
        );
    }

    Object.keys(positions).forEach(room => {

        demoWalkingTimes["main-entrance-" + room] =
            getMinutes(room);
    });

    function speak(message) {

        if ("speechSynthesis" in window) {

            const voice =
                new SpeechSynthesisUtterance(message);

            voice.lang = "en-GB";

            window.speechSynthesis.speak(voice);
        }
    }

    searchClass = function() {

        oldSearch();

        if (!available()) return;

        const room = selectedClassroom.room;

        playButton.disabled = false;
        playButton.style.opacity = "1";
        playButton.style.cursor = "pointer";
        playButton.textContent = "▶ Play Route";

        updateWalkingTime();

        currentDirections =
            "Simulated navigation preview for room " +
            room +
            " on the first floor. " +
            "The route is not verified for actual walking.";

        document.getElementById("navigation")
            .lastElementChild.textContent =
                currentDirections;
    };

    function animate(points, duration, callback) {

        campusRoute.setAttribute("points", points);
        campusRoute.style.display = "block";

        movingDot.style.display = "block";

        const length = campusRoute.getTotalLength();
        const startTime = performance.now();

        function frame(now) {

            const progress = Math.min(
                (now-startTime)/duration, 1
            );

            const point =
                campusRoute.getPointAtLength(
                    length*progress
                );

            movingDot.style.left = point.x + "%";
            movingDot.style.top = point.y + "%";

            if (progress < 1) {

                routeAnimation =
                    requestAnimationFrame(frame);

            } else {

                routeAnimation = null;
                callback();
            }
        }

        routeAnimation =
            requestAnimationFrame(frame);
    }

    playButton.onclick = function() {

        if (!available()) {

            oldPlay.call(this);
            return;
        }

        stopRoutePreview();
        stopSpeaking();

        const room = selectedClassroom.room;
        const [x,y] = positions[room];

        const label =
            mapControls.previousElementSibling;

        const marker =
            document.getElementById("destinationMarker");

        const status =
            document.getElementById("mapStatus");

        marker.style.display = "none";

        mapImage.src = "ground-floor-map.png";
        label.textContent = "Ground Floor Map";

        status.textContent =
            "Schematic staircase route preview.";

        speak("Starting simulated navigation preview.");

        animate(
            "82,74 81,60 65,59 61,59 40,59 37,65 37,85 41,85 41,95",
            10000,
            () => {

                mapImage.src = "first-floor-map.png";

                label.textContent = "First Floor Map";

                status.textContent =
                    "Simulated first floor route to " + room;

                document.getElementById("startMarker")
                    .style.display = "none";

                speak(
                    "First floor route preview for room " +
                    room
                );

                const route =
                    `30.5,76.5 30.5,74 ${x},74 ${x},${y}`;

                animate(route, 8000, () => {

                    marker.textContent = room;
                    marker.style.left = x + "%";
                    marker.style.top = y + "%";
                    marker.style.display = "block";

                    previewStatus.textContent =
                        room + " — route preview completed.";

                    speak(
                        "Route preview completed for room " +
                        room
                    );
                });
            }
        );
    };

})();
