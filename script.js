
        let hiddenmenu = document.getElementById('hiddenmenu')
        let openmenu = document.getElementById('openmenu')
        let closemenu = document.getElementById('closemenu')

        openmenu.onclick = function () {
            hiddenmenu.style.right = '0'
        }
        closemenu.onclick = function () {
            hiddenmenu.style.right = '-100%'
        }


        let cards = document.getElementById('cards')
        const gameData = [
            {
                id: 1,
                name: "Assassin's Creed",
                category: "Action",
                oldPrice: 28,
                newPrice: 20,
                image: "https://cdn1.epicgames.com/salesEvent/salesEvent/AC2_GameName_Store_Landscape_2560x1440_2560x1440-402749b1769174ecf0cd3d7a5014d9d4"
            },
            {
                id: 2,
                name: "God of War Ragnarök",
                category: "Action",
                oldPrice: 60,
                newPrice: 45,
                image: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/2322010/capsule_616x353.jpg?t=1750909504"
            },
            {
                id: 3,
                name: "Cyberpunk 2077",
                category: "RPG",
                oldPrice: 50,
                newPrice: 30,
                image: "https://cdn1.epicgames.com/offer/77f2b98e2cef40c8a7437518bf420e47/EGS_Cyberpunk2077UltimateEdition_CDPROJEKTRED_Editions_S1_2560x1440-b8bfbed19257188c717a26ee5bf79b41"
            },
            {
                id: 4,
                name: "Grand Theft Auto V",
                category: "Open World",
                oldPrice: 30,
                newPrice: 15,
                image: "https://i.ytimg.com/vi_webp/WozHvdDLQyQ/maxresdefault.webp"
            },
            
            // {
            //     id: 9,
            //     name: "Spider-Man 2",
            //     category: "Action",
            //     oldPrice: 70,
            //     newPrice: 60,
            //     image: "https://sm.ign.com/ign_tr/review/m/marvels-sp/marvels-spider-man-2-review_banh.jpg"
            // },
            // {
            //     id: 10,
            //     name: "FIFA 24 (FC 24)",
            //     category: "Sport",
            //     oldPrice: 60,
            //     newPrice: 30,
            //     image: "https://gaming-cdn.com/images/products/13588/orig/ea-sports-fc-24-pc-game-ea-app-cover.jpg?v=1696842619"
            // }
        ];

        gameData.forEach(item => {
            cards.innerHTML += `
             <div class="card">
                <div class="price-card">
                    <span class="old-price">${item.oldPrice}$</span>
                    <span class="new-price">${item.newPrice}$</span>
                </div>
                <img id="" class="img"
                    src="${item.image}"
                    alt="">
                <h5 class="action">${item.category}</h5>
                <div class="shop">
                    <h3 class="shop_h3">${item.name}</h3>
                    <button onclick="add(${item.id})" class="btn"><i class="fa-solid fa-bag-shopping"></i></button>
                </div>
            </div>
            `
        })


        let basket = [];

        function add(id) {
            let secilenOyun = gameData.find(item => item.id === id);
            basket.push(secilenOyun);
            console.log(basket);
            show();
        }

        function show() {
            let cart_items = document.getElementById('cart_items')
            let total_price_span = document.getElementById('total-price');
            cart_items.innerHTML = ""
            let total = 0
            basket.map(item => {
                cart_items.innerHTML += `
            <div class="cart-item">
                        <img src="${item.image}"
                            alt="Oyun">
                        <div class="item-info">
                            <h4>${item.name}</h4>
                            <p>${item.newPrice}$</p>

                        </div>
                        <i onclick="sil(${item.id})"  class="fa-solid fa-trash remove-icon"></i>
                    </div>
            `;

                total = total + item.newPrice
            });
            total_price_span.innerHTML = "$" + total
        }

        function sil(id) {
            let index = basket.findIndex(item => item.id === id)
            if (index > -1) {
                basket.splice(index, 1)
            }
            show()
        }


        let cards1 = document.getElementById('cards1')

        const gameData1 = [
            {
                id: 5,
                name: "The Witcher 3",
                category: "RPG",
                oldPrice: 40,
                newPrice: 10,
                image: "https://cdn1.epicgames.com/offer/14ee004dadc142faaaece5a6270fb628/EGS_TheWitcher3WildHuntCompleteEdition_CDPROJEKTRED_S1_2560x1440-82eb5cf8f725e329d3194920c0c0b64f"
            },
            {
                id: 6,
                name: "Elden Ring",
                category: "Souls-like",
                oldPrice: 60,
                newPrice: 50,
                image: "https://p325k7wa.twic.pics/high/elden-ring/elden-ring/08-shadow-of-the-erdtree/elden-ring-expansion-SOTE/00-page-content/ER_SOTEEdition_EditionKeyArtnew.jpg?twic=v1/resize=760/step=10/quality=80"
            },
            {
                id: 7,
                name: "Call of Duty: MW3",
                category: "Shooter",
                oldPrice: 70,
                newPrice: 55,
                image: "https://www.callofduty.com/content/dam/atvi/callofduty/cod-touchui/blog/hero/mwiii/MWIII-REVEAL-FULL-TOUT.jpg"
            },
            {
                id: 8,
                name: "Red Dead Redemption 2",
                category: "Adventure",
                oldPrice: 60,
                newPrice: 25,
                image: "https://cdn1.epicgames.com/b30b6d1b4dfd4dcc93b5490be5e094e5/offer/RDR2476298253_Epic_Games_Wishlist_RDR2_2560x1440_V01-2560x1440-2a9ebe1f7ee202102555be202d5632ec.jpg"
            },
            // {
            //     id: 9,
            //     name: "Spider-Man 2",
            //     category: "Action",
            //     oldPrice: 70,
            //     newPrice: 60,
            //     image: "https://sm.ign.com/ign_tr/review/m/marvels-sp/marvels-spider-man-2-review_banh.jpg"
            // },
        ]


        gameData1.map(item => {
            cards1.innerHTML += `
            <div class="card">
                <div class="price-card">
                    <span class="old-price">${item.oldPrice}$</span>
                    <span class="new-price">${item.newPrice}$</span>
                </div>
                <img id="" class="img"
                    src="${item.image}"
                    alt="">
                <h5 class="action">${item.category}</h5>
                <div class="shop">
                    <h3 class="shop_h3">${item.name}</h3>
                    <button onclick="add(${item.id})" class="btn"><i class="fa-solid fa-bag-shopping"></i></button>
                </div>
            </div>
            `
        })