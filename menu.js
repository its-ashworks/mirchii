
// ==============================
// MIRCHI RESTAURANT MENU DATA
// ==============================

// v = Vegetarian
// n = Non-Vegetarian
// u = Unconfirmed
// Two prices = Half and Full

const menu = [

    // 01 — STARTERS

    [
        "Starters",
        "स्टार्टर",
        [
            [
                "Vegetarian",
                `Kaju Fry|v|299;
                Veg Pakora|v|130;
                Paneer Pakora|v|220;
                Mushroom Chilli Dry|v|130|249;
                Veg Manchurian Dry|v|100|180;
                Paneer Chilli Dry|v|130|249;
                Finger Chips|v|160;
                French Fries|v|135;
                Peri-Peri Fries|v|155`
            ],
            [
                "Non-vegetarian",
                `Chicken Pakora (Bone)|n|220;
                Chicken Pakora (Boneless)|n|250;
                Egg Pakora (4 Eggs)|n|149;
                Omelette with Bread|n|99`
            ]
        ]
    ],


    // 02 — TANDOOR & KEBABS

    [
        "Tandoor & Kebabs",
        "तंदूर और कबाब",
        [
            [
                "Vegetarian",
                `Veg Seekh Kebab|v|299;
                Goli Kebab|v|269;
                Malai Tikka|v|299;
                Paneer Tikka|v|299`
            ],
            [
                "Non-vegetarian",
                `Tandoori Chicken|n|399;
                Chicken Leg Kebab|n|289;
                Chicken Reshmi Kebab|n|299;
                Chicken Seekh Kebab|n|299;
                Ajwain Chicken Tikka|n|299;
                Chicken Tikka|n|350`
            ]
        ]
    ],


    // 03 — INDO-CHINESE

    [
        "Indo-Chinese",
        "इंडो-चाइनीज़",
        [
            [
                "Vegetarian",
                `Paneer Lollipop|v|249;
                Veg Manchurian|v|180;
                Paneer Manchurian|v|249;
                Paneer 65|v|250;
                Paneer Mongolian|v|250;
                Veg Mongolian|v|199;
                Mushroom Chilli|v|249;
                Baby Corn Chilli|v|249;
                Paneer Chilli|v|249`
            ],
            [
                "Non-vegetarian",
                `Chicken Lollipop|n|299;
                Chicken Chilli (Bone, 12 pcs)|n|250;
                Chicken Chilli (Boneless, 12 pcs)|n|269;
                Chicken Manchurian|n|269;
                Chicken Mongolian|n|299;
                Chicken 65|n|299;
                Chicken Singapuri|n|299`
            ],
            [
                "Noodles & Chopsuey",
                `Veg Chowmein|v|70|130;
                Paneer Chowmein|v|110|200;
                Paneer Hakka Noodles|v|220;
                Veg Hakka Noodles|v|179;
                Veg Chopsuey|v|149;
                Paneer Chopsuey|v|189;
                Chicken Chowmein|n|110|200;
                Chicken Hakka Noodles|n|249;
                Egg Chowmein|n|100|180;
                Chicken Chopsuey|n|199`
            ]
        ]
    ],


    // 04 — SOUPS

    [
        "Soups",
        "सूप",
        [
            [
                "Vegetarian",
                `Veg Soup|v|80;
                Veg Hot & Sour Soup|v|99;
                Paneer Soup|v|120;
                Paneer Hot & Sour Soup|v|120;
                Baby Corn Soup|v|140;
                Veg Manchow Soup|v|140;
                Tomato Soup|v|70;
                Mushroom Hot & Sour Soup|v|130`
            ],
            [
                "Non-vegetarian",
                `Chicken Soup|n|99;
                Chicken Hot & Sour Soup|n|120;
                Chicken Manchow Soup|n|140;
                Chicken Geas Soup|n|140`
            ]
        ]
    ],


    // 05 — NORTH INDIAN MAINS

    [
        "North Indian Mains",
        "उत्तर भारतीय",
        [
            [
                "Paneer Specialities",
                `Paneer Tikka Masala|v|380;
                Kadhai Paneer|v|180|350;
                Paneer Masala|v|180|350;
                Paneer Butter Masala|v|170|330;
                Paneer Do Pyaza|v|180|350;
                Paneer Handi|v|350;
                Paneer Dehati|v|310;
                Paneer Kaleji|v|349;
                Shahi Paneer|v|399;
                Paneer Punjabi|v|180|350;
                Paneer Lababdar|v|299;
                Paneer Rajila|v|349;
                Matar Paneer|v|150|280;
                Paneer Mushroom|v|180|350`
            ],
            [
                "Seasonal Vegetables",
                `Aloo Matar|v|140;
                Aloo Gobhi|v|150;
                Aloo Dum Banarasi|v|190;
                Aloo Bhujia|v|99;
                Aloo Jeera|v|120;
                Aloo Parwal|v|140;
                Mix Veg|v|130|249`
            ],
            [
                "Mushroom Specialities",
                `Mushroom Butter Masala|v|330;
                Mushroom Masala|v|350;
                Mushroom Pyaza|v|350;
                Mushroom Chatpata|v|350;
                Mushroom Handi|v|350;
                Mushroom Kadhai|v|350`
            ],
            [
                "Dal",
                `Dal Fry|v|70|130;
                Dal Tadka|v|70|130;
                Dal Punjabi|v|99|199;
                Dal Makhani|v|250;
                Dal Mughlai|v|170;
                Plain Dal|v|90`
            ],
            [
                "Chicken Specialities",
                `Chicken Curry|n|160|300;
                Chicken Masala|n|180|350;
                Chicken Do Pyaza|n|180|350;
                Chicken Punjabi|n|349;
                Chicken Dehati|n|300|600;
                Murgh Mussallam|n|699;
                Chicken Garam Masala|n|330;
                Chicken Kadhai|n|330;
                Chicken Handi|n|330;
                Chicken Chatpata (Mirchi Special)|n|180|350`
            ],
            [
                "Mutton Specialities",
                `Mutton Handi (4 pcs)|n|400;
                Mutton Kadhai (4 pcs)|n|420;
                Mutton Do Pyaza (4 pcs)|n|420;
                Mutton Rogan (4 pcs)|n|469;
                Mutton Butter Masala (4 pcs)|n|449`
            ],
            [
                "Egg Specialities",
                `Boiled Egg (4 pcs)|n|80;
                Egg Curry (2 pcs)|n|100;
                Egg Curry (4 pcs)|n|180;
                Egg Masala (2 pcs)|n|110;
                Egg Masala (4 pcs)|n|200;
                Omelette Curry (2 eggs)|n|140;
                Omelette|n|60;
                Egg Do Pyaza (4 pcs)|n|220`
            ]
        ]
    ],


    // 06 — INDIAN BREADS

    [
        "Indian Breads",
        "रोटी और नान",
        [
            [
                "",
                `Tandoori Roti|v|15;
                Tandoori Butter Roti|v|20;
                Plain Naan|v|35;
                Lachha Paratha|v|45;
                Paneer Stuffed Bread|v|80;
                Garlic Naan|v|70;
                Veg Stuffed Bread|v|70;
                Veg Kulcha|v|69;
                Kashmiri Naan|v|99;
                Missi Roti|v|69;
                Butter Naan|v|40`
            ]
        ]
    ],


    // 07 — RICE & BIRYANI

    [
        "Rice & Biryani",
        "चावल और बिरयानी",
        [
            [
                "Rice & Pulao",
                `Plain Rice|v|90;
                Jeera Rice|v|130;
                Veg Fried Rice|v|179;
                Paneer Fried Rice|v|199;
                Veg Pulao|v|170;
                Kaju Pulao|v|249;
                Pea Pulao|v|180;
                Chicken Fried Rice|n|220`
            ],
            [
                "Vegetarian Biryani",
                `Veg Biryani|v|180;
                Paneer Biryani|v|190;
                Veg Hyderabadi Biryani|v|200`
            ],
            [
                "Non-vegetarian Biryani",
                `Chicken Biryani|n|230;
                Egg Biryani|n|180;
                Chicken Hyderabadi Biryani|n|260;
                Leg Biryani|n|300;
                Chicken Mushroom Biryani|n|350;
                Chicken Dum Biryani|n|250;
                Chicken Mirchi Special Biryani|n|300`
            ]
        ]
    ],


    // 08 — ROLLS

    [
        "Rolls",
        "रोल्स",
        [
            [
                "",
                `Veg Roll|v|50;
                Paneer Roll|v|99;
                Mushroom Roll|v|99;
                Double Egg Roll|n|60;
                Chicken Egg Roll|n|130`
            ]
        ]
    ],


    // 09 — BREAKFAST & PARATHAS

    [
        "Breakfast & Parathas",
        "नाश्ता और पराठे",
        [
            [
                "",
                `Aloo Paratha|v|50;
                Sattu Paratha|v|50;
                Paneer Paratha|v|90;
                Lachha Paratha|v|45;
                Chicken Paratha|n|90;
                Egg Paratha|n|60;
                Mughlai Paratha|u|150`
            ]
        ]
    ],


    // 10 — SIDES & ACCOMPANIMENTS

    [
        "Sides & Accompaniments",
        "साथ में",
        [
            [
                "Raita",
                `Mix Veg Raita|v|80;
                Fruit Raita|v|120;
                Boondi Raita|v|90`
            ],
            [
                "Salads",
                `Onion Salad|v|40;
                Green Salad|v|70;
                Family Green Salad|v|140`
            ],
            [
                "Papad",
                `Dry Papad|v|20;
                Fried Papad|v|25;
                Masala Papad|v|59`
            ]
        ]
    ],


    // 11 — BEVERAGES

    [
        "Beverages",
        "पेय पदार्थ",
        [
            [
                "",
                `Tea|v|25;
                Masala Tea|v|35;
                Coffee|v|40;
                Masala Cold Drink|v|50;
                Mineral Water|v|MRP;
                Bhujia or Chocolate|u|MRP`
            ]
        ]
    ]

];


// ==============================
// MENU ELEMENTS
// ==============================

let diet = "all";

const search = document.querySelector("#search");
const nav = document.querySelector("#categories");
const list = document.querySelector("#dishes");
const controls = document.querySelector(".controls");


// ==============================
// PRICE FORMATTING
// ==============================

function money(price) {

    return price === "MRP"
        ? price
        : "₹" + price;

}


// ==============================
// GENERATE THE MENU
// ==============================

function render() {

    const query = search.value.trim().toLowerCase();

    nav.innerHTML = "";
    list.innerHTML = "";

    menu.forEach(([name, hindi, groups], index) => {

        const filtered = groups.map(([title, rows]) => {

            const dishes = rows
                .split(";")
                .map(row => row.trim().split("|"))
                .filter(row => {

                    const matchesSearch =
                        row[0].toLowerCase().includes(query);

                    const matchesDiet =
                        diet === "all" ||
                        row[1] === (diet === "veg" ? "v" : "n");

                    return matchesSearch && matchesDiet;

                });

            return [title, dishes];

        }).filter(group => group[1].length);


        if (!filtered.length) return;


        // Create Category Navigation Button

        const tab = document.createElement("button");

        tab.textContent = name;
        tab.dataset.index = index;

        tab.onclick = () => {

            const target = document.getElementById(
                "category-" + index
            );

            window.scrollTo({

                top:
                    window.scrollY +
                    target.getBoundingClientRect().top -
                    controls.offsetHeight - 8,

                behavior: matchMedia(
                    "(prefers-reduced-motion: reduce)"
                ).matches ? "instant" : "smooth"

            });

        };

        nav.appendChild(tab);


        // Create Category Section

        const section = document.createElement("section");

        section.className = "category";
        section.id = "category-" + index;


        // Count Dishes

        const dishCount = filtered.reduce(
            (total, group) => total + group[1].length,
            0
        );


        // Category Heading

        section.innerHTML = `

            <div class="category-heading">

                <span class="number">
                    ${String(index + 1).padStart(2, "0")}
                </span>

                <div>

                    <h2>${name}</h2>

                    <div class="hindi" lang="hi">
                        ${hindi}
                    </div>

                </div>

                <span class="count">
                    ${dishCount} DISHES
                </span>

            </div>

            <div class="double-rule"></div>

        `;


        // Generate Subcategories

        filtered.forEach(([title, rows]) => {

            const hasHalfPrice = rows.some(
                row => row.length === 4
            );


            if (title) {

                section.insertAdjacentHTML(
                    "beforeend",
                    `<h3>${title}</h3>`
                );

            }


            // Half and Full Price Headings

            if (hasHalfPrice) {

                section.insertAdjacentHTML(
                    "beforeend",
                    `
                    <div class="price-head">
                        <span></span>
                        <span>HALF</span>
                        <span>FULL</span>
                    </div>
                    `
                );

            }


            // Generate Individual Dishes

            rows.forEach(([name, type, price, full]) => {

                let symbol = "";

                if (type !== "u") {

                    symbol = `
                        <i class="mark ${type === "v" ? "veg" : "nonveg"}"
                           role="img"
                           aria-label="${type === "v" ? "Vegetarian" : "Non-vegetarian"}">
                        </i>
                    `;

                }

                section.insertAdjacentHTML(
                    "beforeend",
                    `
                    <div class="dish">

                        <div class="dish-name">

                            ${symbol}

                            <span>${name}</span>

                            <span class="leader"></span>

                        </div>

                        <span class="price">

                            ${full
                                ? money(price)
                                : hasHalfPrice ? "—" : ""}

                        </span>

                        <span class="price">

                            ${money(full || price)}

                        </span>

                    </div>
                    `
                );

            });

        });

        list.appendChild(section);

    });


    // No Search Results

    if (!list.children.length) {

        list.textContent = "No matching dishes.";

    }

    highlight();

}


// ==============================
// ACTIVE CATEGORY ON SCROLL
// ==============================

function highlight() {

    let current = list.firstElementChild;

    for (const section of list.children) {

        if (
            section.getBoundingClientRect().top <=
            controls.getBoundingClientRect().bottom + 30
        ) {

            current = section;

        } else {

            break;

        }

    }

    if (!current) return;


    nav.querySelectorAll("button").forEach(button => {

        const active =
            "category-" + button.dataset.index === current.id;

        if (
            active &&
            !button.classList.contains("active")
        ) {

            nav.scrollLeft =
                button.offsetLeft -
                nav.offsetLeft -
                nav.clientWidth / 2 +
                button.offsetWidth / 2;

        }

        button.classList.toggle("active", active);

    });

}

window.addEventListener("scroll", highlight, {
    passive: true
});


// ==============================
// VEG / NON-VEG FILTERS
// ==============================

document.querySelectorAll("[data-diet]").forEach(button => {

    button.onclick = () => {

        diet = button.dataset.diet;

        document.querySelectorAll("[data-diet]")
            .forEach(item => {

                item.setAttribute(
                    "aria-pressed",
                    String(item === button)
                );

            });

        render();

    };

});


// ==============================
// SEARCH FUNCTIONALITY
// ==============================

search.oninput = render;

document.querySelector("#search-toggle").onclick = event => {

    search.hidden = !search.hidden;

    event.currentTarget.setAttribute(
        "aria-expanded",
        String(!search.hidden)
    );

    if (!search.hidden) {

        search.focus();

    } else {

        search.value = "";
        render();

    }

};


// ==============================
// CALL TO ORDER PANEL
// ==============================

const dialog = document.querySelector("#call-dialog");

document.querySelector("#call-open").onclick = () => {

    dialog.showModal();

};

document.querySelector("#call-close").onclick = () => {

    dialog.close();

};


// ==============================
// INITIALISE THE MENU
// ==============================

render();

/* FOOTER PIXEL MOSAIC */

(function () {

    const mosaic = document.getElementById("footer-pixels");

    if (!mosaic) return;

    const colours = [
        "var(--burgundy)",
        "var(--crimson)",
        "var(--bronze)",
        "var(--sand)",
        "var(--ivory)"
    ];

    function createMosaic() {

        mosaic.innerHTML = "";

        const desktop = window.innerWidth >= 1024;
        const step = desktop ? 11 : 9;

        const columns = Math.ceil(mosaic.clientWidth / step);
        const rows = Math.ceil(mosaic.clientHeight / step);

        const fragment = document.createDocumentFragment();

        for (let x = 0; x < columns; x++) {

            const height = Math.min(
                rows,
                Math.floor(
                    3 + Math.random() * 5 +
                    (Math.sin(x * 0.45) + 1) * 3
                )
            );

            for (let y = 0; y < height; y++) {

                if (y > 2 && Math.random() < 0.28) {
                    continue;
                }

                const pixel = document.createElement("span");

                pixel.className = "footer-pixel";

                pixel.style.left = `${x * step}px`;
                pixel.style.bottom = `${y * step}px`;

                pixel.style.setProperty(
                    "--pixel-color",
                    colours[Math.floor(Math.random() * colours.length)]
                );

                pixel.style.setProperty(
                    "--duration",
                    `${3 + Math.random() * 5}s`
                );

                pixel.style.setProperty(
                    "--delay",
                    `${-Math.random() * 5}s`
                );

                fragment.appendChild(pixel);

            }

        }

        mosaic.appendChild(fragment);

    }

    createMosaic();

    let resizeTimer;

    window.addEventListener("resize", () => {

        clearTimeout(resizeTimer);

        resizeTimer = setTimeout(createMosaic, 200);

    });

})();