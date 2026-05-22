const layerConfigs = {
    "Commercial & Retail": { icon: "fa-cart-shopping", color: "#ef4444", file: "QGIS Files/Commercial & Retail.geojson" },
    "Education": { icon: "fa-graduation-cap", color: "#3b82f6", file: "QGIS Files/Education.geojson" },
    "Food & Dining": { icon: "fa-utensils", color: "#f97316", file: "QGIS Files/Food & Dining.geojson" },
    "Medical & Healthcare": { icon: "fa-heart-pulse", color: "#22c55e", file: "QGIS Files/Medical & Healthcare.geojson" },
    "Public Infrastructure": { icon: "fa-building-flag", color: "#64748b", file: "QGIS Files/Public Infrastructure.geojson" },
    "Other Landmarks": { icon: "fa-landmark", color: "#a855f7", file: "QGIS Files/Other Landmarks.geojson" }
};

const customIcons = {
    "Most Holy Trinity Parish": { icon: "fa-church", color: "#64748b" },
    "Tennis Court": { icon: "fa-table-tennis-paddle-ball", color: "#f59e0b" },
    "Public Park": { icon: "fa-tree", color: "#10b981" },
    "Police Office": { icon: "fa-shield-halved", color: "#3b82f6" },
    "Auditorium": { icon: "fa-microphone-lines", color: "#ec4899" },
    "Municipal Hall": { icon: "fa-building-columns", color: "#8b5cf6" },
    "Library": { icon: "fa-book", color: "#6366f1" },
    "Public Market 1": { icon: "fa-store", color: "#f43f5e" },
    "Public Market 2": { icon: "fa-store", color: "#d946ef" },
    "Cemetery": { icon: "fa-cross", color: "#475569" },
    "New Cemetery": { icon: "fa-archway", color: "#475569" },
    "Health Center": { icon: "fa-kit-medical", color: "#ef4444" },
    "Rural Health Unit": { icon: "fa-stethoscope", color: "#059669" },
    "Jaya's Medical Center": { icon: "fa-hospital", color: "#be123c" }
};

const strictImageMapping = {
    "Puregold": "puregold.png",
    "Jnf Mall": "jnf.png",
    "Metro Supermarket": "metro.png",
    "Mr. DIY": "mr diy.png",
    "Alangalang National High School": "alangalang national.png",
    "Alangalang 1 Central School": "alangalang central.png",
    "M. Casaus Elementary School": "m casaus.png",
    "Alangalang Night High School": "alangalang night.png",
    "Alangalang Daycare Center": "day care.png",
    "Holy Trinity College": "most holy trinity college.png",
    "Jollibee": "jollibee.png",
    "7-11": "7-11.png",
    "Andok's": "andoks.png",
    "Mcdonalds": "mcdo.png",
    "McDonald's": "mcdo.png",
    "Reggie's Cuisine": "cuisine.png",
    "Agarun": "agarun.png",
    "Mauro Cafe": "mauro.png",
    "K.ape Cafe & Bistro": "k.ape.png",
    "EYV Medical Infirmary": "eyv.png",
    "NFA Rice Reserve": "nfa.png",
    "Clean Energy Gasoline Station": "clean energy.png",
    "Carlosta Inn": "carlosta inn.png",
    "Most Holy Trinity Parish": "mhtp.png",
};

// All facilities temporarily mapped to use their logo images inside the 4:3 box
const facilityImageMapping = {
    "Puregold": "puregold.png",
    "Jnf Mall": "jnf.png",
    "Metro Supermarket": "metrosu.png",
    "Mr. DIY": "mr diy.png",
    "Alangalang National High School": "alangalang national.png",
    "Alangalang 1 Central School": "alangalang central.png",
    "M. Casaus Elementary School": "m casaus.png",
    "Alangalang Night High School": "alangalang night.png",
    "Alangalang Daycare Center": "day care.png",
    "Holy Trinity College": "most holy trinity college.png",
    "High School": "alangalang national.png",
    "Jollibee": "jb.png",
    "7-11": "7-11.png",
    "Andok's": "andoks.png",
    "Mcdonalds": "mcdo.png",
    "McDonald's": "mcdo.png",
    "Reggie's Cuisine": "cuisine.png",
    "Agarun": "agarun.png",
    "K.ape Cafe & Bistro": "bistro.png",
    "Mauro Cafe": "mauro.png",
    "Rural Health Unit": "059669", 
    "EYV Medical Infirmary": "eyv.png",
    "Jaya's Medical Center": "be123c", 
    "Tennis Court": "f59e0b",
    "Public Park": "10b981",
    "Police Office": "3b82f6",
    "Auditorium": "civic.png",
    "Municipal Hall": "municipal.png",
    "Library": "6366f1",
    "Public Market 1": "f43f5e",
    "Public Market 2": "d946ef",
    "Cemetery": "475569",
    "New Cemetery": "475569",
    "Health Center": "ef4444",
    "Most Holy Trinity Parish": "church.png",
    "NFA Rice Reserve": "nfa.png",
    "Clean Energy Gasoline Station": "clean energy.png",
    "Carlosta Inn": "inn.png"
};

const customDescriptions = {
    "Puregold": "A popular grocery and retail store where residents can buy daily essentials, food products, and household items at affordable prices.",
    "Jnf Mall": "A local shopping center that offers various stores, services, and products convenient for the community.",
    "Metro Supermarket": "A supermarket that provides groceries, fresh goods, and other necessities for families and nearby communities.",
    "Mr. DIY": "A retail store known for affordable tools, school supplies, home essentials, and DIY products.",
    "Alangalang National High School": "A public secondary school that provides quality education and learning opportunities for students in Alangalang.",
    "Alangalang 1 Central School": "An elementary school focused on building foundational knowledge and skills for young learners.",
    "M. Casaus Elementary School": "A local elementary school dedicated to educating children and promoting academic growth in the community.",
    "Alangalang Night High School": "A secondary school offering evening classes for working students and learners needing flexible schedules.",
    "Alangalang Daycare Center": "A childcare and early learning center that supports the development of young children through basic education and activities.",
    "Holy Trinity College": "A private educational institution offering academic programs that help students prepare for future careers.",
    "High School": "A public secondary school that provides quality education and learning opportunities for students in Alangalang.",
    "Jollibee": "A well-known fast-food restaurant serving burgers, fried chicken, and Filipino favorite meals for families and travelers.",
    "7-11": "A well-known convenience store chain offering snacks, drinks, and everyday essentials for customers.",
    "Andok's": "A popular food establishment famous for roasted chicken and affordable ready-to-eat meals.",
    "Mcdonalds": "An international fast-food chain offering burgers, fries, coffee, and quick meals for customers of all ages.",
    "McDonald's": "An international fast-food chain offering burgers, fries, coffee, and quick meals for customers of all ages.",
    "Reggie's Cuisine": "A local dining place serving delicious meals and dishes suited for gatherings and everyday dining.",
    "Agarun": "A local food establishment where residents and visitors can enjoy affordable meals and refreshments.",
    "K.ape Cafe & Bistro": "A cozy café and bistro offering coffee, snacks, and meals in a relaxing atmosphere for students and visitors.",
    "Mauro Cafe": "A café where customers can enjoy coffee, beverages, and light meals while spending time with friends or family.",
    "Rural Health Unit": "A government health facility providing basic medical services, consultations, and healthcare programs for residents.",
    "EYV Medical Infirmary": "A medical facility that offers healthcare assistance, consultations, and basic treatment services.",
    "Jaya's Medical Center": "A healthcare center providing medical services and patient care for the local community.",
    "Tennis Court": "A recreational sports facility where residents can play tennis and hold sports-related activities.",
    "Public Park": "A community space where families and visitors can relax, exercise, and enjoy outdoor activities.",
    "Police Office": "A government office responsible for maintaining peace, safety, and law enforcement in the municipality.",
    "Auditorium": "A public venue used for programs, community gatherings, events, and celebrations.",
    "Municipal Hall": "The main government office where public services, local administration, and municipal operations are managed.",
    "Library": "A learning facility that provides books, educational resources, and a quiet place for studying and research.",
    "Public Market 1": "A local marketplace where residents buy fresh produce, meat, seafood, and other daily necessities.",
    "Public Market 2": "An additional market area that supports local vendors and provides accessible goods for the community.",
    "Cemetery": "A memorial site where loved ones are laid to rest and families visit to honor the deceased.",
    "New Cemetery": "An extended burial area developed to serve the growing needs of the municipality.",
    "Health Center": "A local healthcare facility providing medical checkups, vaccinations, and community health services.",
    "Most Holy Trinity Parish": "A Catholic church serving as a center for worship, spiritual activities, and religious celebrations in Alangalang.",
    "NFA Rice Reserve": "A government rice storage facility that helps maintain rice supply and food security for the community.",
    "Clean Energy Gasoline Station": "A fuel station that provides gasoline, diesel, and basic services for motorists and travelers.",
    "Carlosta Inn": "An accommodation facility offering lodging and comfortable stay options for visitors and travelers in Alangalang."
};

const map = L.map('map', { 
    zoomControl: false,
    minZoom: 15
}).setView([11.2065, 124.8475], 15);

L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19,
    attribution: '&copy; OpenStreetMap contributors'
}).addTo(map);

const mapLayers = {};

function getImagePath(locationName) {
    if (strictImageMapping[locationName]) {
        return `assets/img/${strictImageMapping[locationName]}`;
    }
    const safeName = locationName.toLowerCase()
        .replace(/[.'’]/g, '')
        .replace(/[^a-z0-9 ]/g, ' ')
        .trim();
    return `assets/img/${safeName}.png`;
}

function getFacilityPicturePath(locationName) {
    if (facilityImageMapping[locationName]) {
        // If it points directly to an image asset format string
        if (facilityImageMapping[locationName].includes('.')) {
            return `assets/img/${facilityImageMapping[locationName]}`;
        }
    }
    return getImagePath(locationName);
}

function createDynamicMarker(locationName, defaultColor) {
    const iconClass = customIcons[locationName] ? customIcons[locationName].icon : 'fa-location-dot';
    const iconColor = customIcons[locationName] ? customIcons[locationName].color : defaultColor;
    const imagePath = getImagePath(locationName);

    return L.divIcon({
        html: `<div class="marker-wrapper-ring" style="border: 2px solid ${iconColor};">
                <img class="marker-img" src="${imagePath}" alt="${locationName}" onerror="this.style.display='none'; this.parentNode.querySelector('.fallback-marker-icon').style.display='flex';">
                <div class="fallback-marker-icon">
                    <i class="fa-solid ${iconClass}" style="color: ${iconColor}; font-size: 16px;"></i>
                </div>
               </div>`,
        className: 'custom-icon-marker',
        iconSize: [36, 36],
        iconAnchor: [18, 36]
    });
}

function appendMapLegend(targetContainer) {
    const legendBlock = document.createElement('div');
    legendBlock.className = 'map-legend-block';
    legendBlock.id = 'map-ui-legend';
    
    let rowsHTML = '';
    for (const [name, config] of Object.entries(layerConfigs)) {
        rowsHTML += `
            <div class="legend-row">
                <input type="checkbox" class="item-checkbox legend-master-toggle" data-target-cat="${name}" checked>
                <div class="legend-icon-wrap">
                    <i class="fa-solid ${config.icon}" style="color: ${config.color};"></i>
                </div>
                <span>${name}</span>
            </div>
        `;
    }

    legendBlock.innerHTML = `
        <div class="legend-header">
            <h4><i class="fa-solid fa-location-dot legend-action-icon"></i>MAP LEGEND</h4>
            <button id="close-legend" class="legend-close" aria-label="Close legend panel">
                <i class="fa-solid fa-xmark"></i>
            </button>
        </div>
        <div class="legend-items-grid">${rowsHTML}</div>
    `;
    legendBlock.classList.add('hidden');
    targetContainer.appendChild(legendBlock);

    const closeLegendButton = legendBlock.querySelector('#close-legend');
    if (closeLegendButton) {
        closeLegendButton.addEventListener('click', () => {
            legendBlock.classList.add('hidden');
        });
    }

    legendBlock.querySelectorAll('.legend-master-toggle').forEach(masterCheckbox => {
        masterCheckbox.addEventListener('change', (e) => {
            const targetCategory = e.target.getAttribute('data-target-cat');
            const isChecked = e.target.checked;
            const individualCheckboxes = document.querySelectorAll(`.item-checkbox[data-cat="${targetCategory}"]`);
            
            individualCheckboxes.forEach(cb => {
                if (cb.checked !== isChecked) {
                    cb.checked = isChecked;
                    cb.dispatchEvent(new Event('change'));
                }
            });
        });
    });
}

function updateMasterCheckboxState(categoryName) {
    const masterToggle = document.querySelector(`.legend-master-toggle[data-target-cat="${categoryName}"]`);
    if (!masterToggle) return;

    const individualCheckboxes = document.querySelectorAll(`.item-checkbox[data-cat="${categoryName}"]`);
    if (individualCheckboxes.length === 0) return;

    let checkedCount = 0;
    individualCheckboxes.forEach(cb => {
        if (cb.checked) checkedCount++;
    });

    if (checkedCount === 0) {
        masterToggle.checked = false;
        masterToggle.indeterminate = false;
    } else if (checkedCount === individualCheckboxes.length) {
        masterToggle.checked = true;
        masterToggle.indeterminate = false;
    } else {
        masterToggle.checked = false;
        masterToggle.indeterminate = true;
    }
}

async function initializeAppSystem() {
    const controlPanel = document.getElementById('layer-control-panel');
    const mapContainer = document.getElementById('map-container');
    if (!controlPanel || !mapContainer) return;

    const homeBtn = document.getElementById('nav-home');
    const mapBtn = document.getElementById('nav-map');
    const sidebarElement = document.getElementById('app-sidebar');

    if (homeBtn) {
        homeBtn.addEventListener('click', (e) => {
            e.preventDefault();
            location.reload();
        });
    }

    const legendBtn = document.getElementById('nav-legend');
    const aboutBtn = document.getElementById('nav-about');
    const aboutPanel = document.getElementById('about-panel');
    const aboutClose = document.getElementById('close-about');
    const mapActionsToggle = document.getElementById('map-actions-toggle');
    const mapActionsList = document.getElementById('map-actions-list');

    if (mapActionsToggle && mapActionsList) {
        mapActionsToggle.addEventListener('click', (e) => {
            e.preventDefault();
            mapActionsList.classList.toggle('hidden');
        });
    }

    if (mapBtn && sidebarElement) {
        mapBtn.addEventListener('click', (e) => {
            e.preventDefault();
            sidebarElement.classList.toggle('hidden'); 

            setTimeout(() => {
                map.invalidateSize({ animate: true });
            }, 300);
        });
    }

    if (aboutBtn && aboutPanel) {
        aboutBtn.addEventListener('click', (e) => {
            e.preventDefault();
            aboutPanel.classList.toggle('hidden');
        });
    }

    if (aboutClose && aboutPanel) {
        aboutClose.addEventListener('click', () => {
            aboutPanel.classList.add('hidden');
        });
    }

    for (const [categoryName, config] of Object.entries(layerConfigs)) {
        try {
            const response = await fetch(config.file);
            const geojsonData = await response.json();
            
            let features = geojsonData.features.filter(f => {
                if (!f.properties) return false;
                if (f.properties.Type === "Wet and Wild Resort") return false;
                if (categoryName === "Other Landmarks" && f.properties.Type === "Most Holy Trinity Parish") return false;
                return true;
            });

            mapLayers[categoryName] = L.layerGroup().addTo(map);

            const catBlock = document.createElement('div');
            catBlock.className = 'layer-category-block';
            catBlock.innerHTML = `
                <div class="category-trigger">
                    <i class="fa-solid ${config.icon} category-icon" style="color: ${config.color}"></i>
                    <span>${categoryName}</span>
                </div>
                <ul class="nested-item-list" id="list-${categoryName.replace(/\s+/g, '')}"></ul>
            `;
            controlPanel.appendChild(catBlock);

            const itemListElement = catBlock.querySelector('.nested-item-list');

            features.forEach(feature => {
                const facilityType = feature.properties.Type || "Facility";
                const locationName = feature.properties.Name || feature.properties.name || facilityType;
                const coords = [feature.geometry.coordinates[1], feature.geometry.coordinates[0]];
                
                const markerInstance = L.marker(coords, { icon: createDynamicMarker(locationName, config.color) });
                mapLayers[categoryName].addLayer(markerInstance);

                const itemImagePath = getImagePath(locationName);
                const facilityPicturePath = getFacilityPicturePath(locationName);
                const facilityDescription = customDescriptions[locationName] || 
                                           feature.properties.Description || 
                                           feature.properties.description || 
                                           `The ${locationName} provides specialized services and structural resources for the community.`;

                const categoryIconClass = config.icon;
                const categoryColor = config.color;

                const popupContent = `
                    <div class="popup-body">
                        <div class="popup-main-content">
                            <img class="popup-img" src="${itemImagePath}" alt="${locationName}" loading="lazy" onerror="this.src='assets/img/lgu_alangalang.png';">
                            <div class="popup-text">
                                <h4 class="popup-title">${locationName}</h4>
                                <div class="popup-meta-category" style="color: ${categoryColor};">
                                    <i class="fa-solid ${categoryIconClass} popup-category-icon"></i>
                                    <span>${categoryName}</span>
                                </div>
                                <p class="popup-description">${facilityDescription}</p>
                            </div>
                        </div>
                        <div class="popup-facility-banner">
                            <img src="${facilityPicturePath}" alt="${locationName} Facility View" loading="lazy" onerror="this.src='assets/img/lgu_alangalang.png';">
                        </div>
                    </div>
                `;

                markerInstance.bindPopup(popupContent, {
                    className: 'custom-popup',
                    maxWidth: 290,
                    minWidth: 270,
                    closeButton: true,
                    offset: L.point(0, -38) 
                });

                const li = document.createElement('li');
                li.className = 'nested-item';
                
                let iconOrImg;
                if (customIcons[locationName]) {
                    const info = customIcons[locationName];
                    iconOrImg = `<div class="nested-icon-container">
                                    <i class="fa-solid ${info.icon}" style="color: ${info.color}; font-size: 15px;"></i>
                                 </div>`;
                } else {
                    iconOrImg = `<div class="nested-icon-container">
                                    <img src="${itemImagePath}" alt="Logo" class="item-feature-logo" onerror="this.src='assets/img/lgu_alangalang.png';">
                                 </div>`;
                }

                li.innerHTML = `<input type="checkbox" class="item-checkbox" data-cat="${categoryName}" checked> ${iconOrImg} <span>${locationName}</span>`;
                
                const itemCheckbox = li.querySelector('.item-checkbox');
                const textSpan = li.querySelector('span');
                
                textSpan.addEventListener('click', () => {
                    if (!itemCheckbox.checked) return; 

                    map.flyTo(coords, 18, { animate: true, duration: 1.25, easeLinearity: 0.25 });
                    setTimeout(() => markerInstance.openPopup(), 1200);
                });
                
                itemCheckbox.addEventListener('change', (e) => {
                    if (e.target.checked) {
                        mapLayers[categoryName].addLayer(markerInstance);
                    } else {
                        mapLayers[categoryName].removeLayer(markerInstance);
                    }
                    updateMasterCheckboxState(categoryName);
                });

                itemListElement.appendChild(li);
            });
        } catch (e) { console.error(e); }
    }

    appendMapLegend(mapContainer);

    const legendPanel = document.getElementById('map-ui-legend');
    if (legendBtn && legendPanel) {
        legendBtn.addEventListener('click', (e) => {
            e.preventDefault();
            legendPanel.classList.toggle('hidden');
        });
    }

    const searchInput = document.getElementById('facility-search');
    const clearSearchBtn = document.getElementById('clear-search');

    function resetSearchFilter() {
        searchInput.value = "";
        clearSearchBtn.classList.add('hidden');
        
        const items = document.querySelectorAll('.nested-item');
        items.forEach(item => {
            item.style.display = 'flex';
            const parentBlock = item.closest('.layer-category-block');
            if (parentBlock) parentBlock.style.display = 'block';
        });
    }

    searchInput.addEventListener('input', (e) => {
        const term = e.target.value.toLowerCase().trim();
        const items = document.querySelectorAll('.nested-item');

        if (term.length > 0) {
            clearSearchBtn.classList.remove('hidden');
        } else {
            clearSearchBtn.classList.add('hidden');
        }

        items.forEach(item => {
            const text = item.querySelector('span').innerText.toLowerCase();
            item.style.display = text.includes(term) ? 'flex' : 'none';
            
            const parentBlock = item.closest('.layer-category-block');
            if (parentBlock) {
                const visibleChildren = parentBlock.querySelectorAll('.nested-item[style="display: flex;"]');
                parentBlock.style.display = (visibleChildren.length > 0 || term === "") ? 'block' : 'none';
            }
        });
    });

    if (clearSearchBtn) {
        clearSearchBtn.addEventListener('click', resetSearchFilter);
    }

    const btnZoomIn = document.getElementById('btn-zoom-in');
    const btnZoomOut = document.getElementById('btn-zoom-out');
    if (btnZoomIn && btnZoomOut) {
        btnZoomIn.addEventListener('click', () => map.zoomIn());
        btnZoomOut.addEventListener('click', () => map.zoomOut());
    }
}

document.addEventListener('DOMContentLoaded', initializeAppSystem);