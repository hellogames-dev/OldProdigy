/*
 * Shop stock. Prodigy kept this on its store server, which is gone.
 *
 * Shops 1-21 are the original stock and prices, from the store data shipped with 1-60-0.
 * The stylists (20 and 38) sell every look, including offline-looks.js.
 * Marbles, titan gear, houses, 35 (Academy) and 47 (Crystal Cafe) use prices from the 4-10-0 item data.
 * 23-25, 37 and 40-44 are a reconstruction: the items are real, but their stock lists and prices are not.
 *
 * Everything is free: offline-server.js sets the prices to 0. Remove its "everything becomes free" part to use these.
 *
 * Items are [type, ID, price in the shop's currency]. Avatars are [atlas, frame, x, y, scale].
 */
window.offlineShops = {
	1: {
		name: "COMPANION SHOP", currency: 1, avatar: ["atlas-104", "pet", 0, 0, 1],
		pages: [
			{ label: "Cats", icon: ["icon-follow", 2], items: [["follow", 2, 1100], ["follow", 3, 1100], ["follow", 6, 1100], ["follow", 7, 1100], ["follow", 8, 1100], ["follow", 9, 1100]] },
			{ label: "Dogs", icon: ["icon-follow", 4], items: [["follow", 4, 1100], ["follow", 5, 1100], ["follow", 10, 1100], ["follow", 11, 1100]] },
			{ label: "Birds", icon: ["icon-follow", 13], items: [["follow", 13, 1100], ["follow", 14, 1100], ["follow", 15, 1100], ["follow", 16, 1100], ["follow", 17, 1100], ["follow", 18, 1100]] },
			{ label: "Reptiles", icon: ["icon-follow", 19], items: [["follow", 19, 1100], ["follow", 20, 1100], ["follow", 21, 1100], ["follow", 22, 1100]] },
			{ label: "Hamsters", icon: ["icon-follow", 1], items: [["follow", 1, 550], ["follow", 12, 1100]] }
		]
	},
	2: {
		name: "ACADEMY WAND SHOP", currency: 1, avatar: ["atlas-104", "female", 0, 0, 1],
		pages: [
			{ label: "Wands", icon: ["icon-weapon", 26], items: [["weapon", 26, 350], ["weapon", 28, 350], ["weapon", 30, 350], ["weapon", 31, 350], ["weapon", 34, 350], ["weapon", 37, 350], ["weapon", 38, 350], ["weapon", 41, 350], ["weapon", 42, 350], ["weapon", 45, 350], ["weapon", 2, 450], ["weapon", 3, 450], ["weapon", 4, 450], ["weapon", 5, 450], ["weapon", 6, 450], ["weapon", 11, 450], ["weapon", 14, 450], ["weapon", 15, 450], ["weapon", 50, 450], ["weapon", 52, 450], ["weapon", 7, 450], ["weapon", 8, 450], ["weapon", 21, 450], ["weapon", 16, 450], ["weapon", 61, 450], ["weapon", 10, 550]] }
		]
	},
	3: {
		name: "ACADEMY CLOTHING SHOP", currency: 1, avatar: ["atlas-104", "male", 0, 0, 1],
		pages: [
			{ label: "Hats", icon: ["icon-hat", 14], items: [["hat", 14, 210], ["hat", 16, 210], ["hat", 17, 210], ["hat", 18, 210], ["hat", 19, 210], ["hat", 20, 210], ["hat", 1, 320], ["hat", 2, 320], ["hat", 3, 320], ["hat", 4, 320], ["hat", 5, 320], ["hat", 9, 430], ["hat", 72, 430]] },
			{ label: "Outfits", icon: ["icon-outfit", 9], items: [["outfit", 9, 260], ["outfit", 21, 260], ["outfit", 1, 370], ["outfit", 2, 370], ["outfit", 22, 370], ["outfit", 30, 370], ["outfit", 7, 480]] },
			{ label: "Decorations", icon: ["icon-dorm", 1], items: [["dorm", 1, 50], ["dorm", 11, 100], ["dorm", 18, 50], ["dorm", 41, 150], ["dorm", 20, 100], ["dorm", 13, 50], ["dorm", 16, 100], ["dorm", 19, 100], ["dorm", 24, 150]] }
		]
	},
	4: {
		name: "Potion Shop", currency: 1, avatar: ["atlas-135", "face_0", 80, 130, 1],
		pages: [
			{ label: "Potions", icon: ["icon-item", 96], items: [["item", 96, 100], ["item", 98, 100], ["item", 100, 100], ["item", 102, 100], ["item", 104, 100], ["item", 106, 100], ["item", 108, 100], ["item", 97, 200], ["item", 99, 200], ["item", 101, 200], ["item", 103, 200], ["item", 105, 200], ["item", 107, 200], ["item", 110, 300], ["item", 109, 500], ["item", 111, 500]] },
			{ label: "Marbles", icon: ["icon-item", 116], items: [["item", 116, 50], ["item", 117, 50], ["item", 118, 50], ["item", 119, 50], ["item", 120, 50], ["item", 121, 50], ["item", 122, 50], ["item", 123, 50], ["item", 124, 50], ["item", 125, 50], ["item", 126, 50], ["item", 127, 50], ["item", 128, 50], ["item", 129, 50], ["item", 132, 50], ["item", 155, 50], ["item", 156, 50], ["item", 157, 50], ["item", 159, 50]] }
		]
	},
	5: {
		name: "Sky-High Values", currency: 1, avatar: ["atlas-102", "male", 0, 0, 1],
		pages: [
			{ label: "Hats", icon: ["icon-hat", 41], items: [["hat", 41, 320], ["hat", 75, 430], ["hat", 85, 310], ["hat", 99, 1500], ["hat", 100, 1500]] },
			{ label: "Outfits", icon: ["icon-outfit", 37], items: [["outfit", 37, 370], ["outfit", 72, 1500], ["outfit", 73, 1500]] },
			{ label: "Boots", icon: ["icon-boots", 25], items: [["boots", 25, 220]] },
			{ label: "Wands", icon: ["icon-weapon", 16], items: [["weapon", 16, 450], ["weapon", 67, 550], ["weapon", 91, 550]] },
			{ label: "Pets", icon: ["icon-pet", 18], items: [["pet", 18, 1500], ["pet", 35, 1500]] },
			{ label: "Buddies", icon: ["icon-follow", 31], items: [["follow", 31, 1100], ["follow", 28, 1100]] },
			{ label: "Decorations", icon: ["icon-dorm", 17], items: [["dorm", 17, 100], ["dorm", 23, 150], ["dorm", 69, 100], ["dorm", 71, 100], ["dorm", 66, 100], ["dorm", 56, 200], ["dorm", 67, 200], ["dorm", 70, 200], ["dorm", 68, 150], ["dorm", 60, 150], ["dorm", 65, 200], ["dorm", 58, 150]] }
		]
	},
	6: {
		name: "Hot Hot Threads", currency: 1, avatar: ["atlas-108", "female", 0, 0, 1],
		pages: [
			{ label: "Hats", icon: ["icon-hat", 86], items: [["hat", 86, 260], ["hat", 38, 320], ["hat", 71, 400]] },
			{ label: "Outfits", icon: ["icon-outfit", 10], items: [["outfit", 10, 260], ["outfit", 22, 370], ["outfit", 34, 370]] },
			{ label: "Boots", icon: ["icon-boots", 6], items: [["boots", 6, 220], ["boots", 16, 220], ["boots", 28, 220]] },
			{ label: "Wands", icon: ["icon-weapon", 100], items: [["weapon", 100, 350], ["weapon", 12, 450], ["weapon", 89, 550], ["weapon", 9, 450], ["weapon", 55, 450], ["weapon", 64, 550], ["weapon", 22, 450]] },
			{ label: "Pets", icon: ["icon-pet", 75], items: [["pet", 75, 1500], ["pet", 49, 1500]] },
			{ label: "Buddies", icon: ["icon-follow", 32], items: [["follow", 32, 1100], ["follow", 33, 1100]] },
			{ label: "Decorations", icon: ["icon-dorm", 6], items: [["dorm", 6, 50], ["dorm", 29, 50], ["dorm", 33, 50], ["dorm", 15, 50], ["dorm", 8, 50], ["dorm", 40, 150], ["dorm", 36, 100], ["dorm", 30, 50], ["dorm", 42, 150], ["dorm", 46, 150], ["dorm", 39, 200], ["dorm", 51, 100]] }
		]
	},
	7: {
		name: "Firefly Outfitters", currency: 1, avatar: ["atlas-104", "female", 0, 0, 1],
		pages: [
			{ label: "Hats", icon: ["icon-hat", 83], items: [["hat", 83, 260], ["hat", 82, 260], ["hat", 33, 430]] },
			{ label: "Outfits", icon: ["icon-outfit", 63], items: [["outfit", 63, 310], ["outfit", 12, 260], ["outfit", 64, 420], ["outfit", 29, 480], ["outfit", 3, 420]] },
			{ label: "Boots", icon: ["icon-boots", 24], items: [["boots", 24, 220], ["boots", 8, 220], ["boots", 22, 220]] },
			{ label: "Wands", icon: ["icon-weapon", 97], items: [["weapon", 97, 450], ["weapon", 1, 450], ["weapon", 98, 550], ["weapon", 88, 550], ["weapon", 24, 450]] },
			{ label: "Pets", icon: ["icon-pet", 81], items: [["pet", 81, 1500], ["pet", 36, 1500]] },
			{ label: "Buddies", icon: ["icon-follow", 29], items: [["follow", 29, 1100], ["follow", 30, 1100]] },
			{ label: "Decorations", icon: ["icon-dorm", 135], items: [["dorm", 135, 400], ["dorm", 7, 50], ["dorm", 38, 100], ["dorm", 31, 50], ["dorm", 9, 50], ["dorm", 28, 150], ["dorm", 45, 150], ["dorm", 134, 400], ["dorm", 44, 150], ["dorm", 130, 400], ["dorm", 133, 700], ["dorm", 131, 500], ["dorm", 132, 300]] }
		]
	},
	8: {
		name: "Snowday Sales", currency: 1, avatar: ["atlas-105", "male", 0, 0, 1],
		pages: [
			{ label: "Hats", icon: ["icon-hat", 102], items: [["hat", 102, 1100], ["hat", 101, 1100], ["hat", 74, 430], ["hat", 37, 320], ["hat", 84, 370]] },
			{ label: "Outfits", icon: ["icon-outfit", 74], items: [["outfit", 74, 500], ["outfit", 75, 500], ["outfit", 65, 420], ["outfit", 33, 480]] },
			{ label: "Boots", icon: ["icon-boots", 35], items: [["boots", 35, 500], ["boots", 4, 220], ["boots", 27, 220], ["boots", 23, 220]] },
			{ label: "Wands", icon: ["icon-weapon", 99], items: [["weapon", 99, 450], ["weapon", 109, 800], ["weapon", 63, 450], ["weapon", 20, 450]] },
			{ label: "Pets", icon: ["icon-pet", 87], items: [["pet", 87, 1500], ["pet", 50, 1500]] },
			{ label: "Buddies", icon: ["icon-follow", 27], items: [["follow", 27, 1100], ["follow", 26, 1100]] },
			{ label: "Decorations", icon: ["icon-dorm", 2], items: [["dorm", 2, 50], ["dorm", 10, 50], ["dorm", 12, 100], ["dorm", 4, 50], ["dorm", 26, 50], ["dorm", 27, 150], ["dorm", 35, 150], ["dorm", 25, 100], ["dorm", 43, 150], ["dorm", 37, 100], ["dorm", 47, 150], ["dorm", 22, 150]] }
		]
	},
	9: {
		name: "Arena Rewards", currency: 1, avatar: ["atlas-45", "face_0", 80, 130, 1],
		pages: [
			{ label: "Items", icon: ["icon-item", 76], items: [["item", 76, 50], ["item", 77, 50]] },
			{ label: "Items", icon: ["icon-hat", 59], items: [["hat", 59, 320], ["weapon", 75, 450], ["outfit", 50, 370]] },
			{ label: "Items", icon: ["icon-hat", 60], items: [["hat", 60, 430], ["weapon", 76, 550], ["outfit", 51, 480]] },
			{ label: "Items", icon: ["icon-hat", 61], items: [["hat", 61, 540], ["weapon", 77, 650], ["outfit", 52, 590]] }
		]
	},
	10: {
		name: "Bounty Rewards", currency: 1, avatar: ["atlas-45", "face_0", 80, 130, 1],
		pages: [
			{ label: "Items", icon: ["icon-item", 76], items: [["item", 76, 50], ["item", 77, 50]] },
			{ label: "Items", icon: ["icon-hat", 63], items: [["hat", 63, 430], ["outfit", 54, 480]] },
			{ label: "Items", icon: ["icon-hat", 62], items: [["hat", 62, 540], ["outfit", 53, 590]] },
			{ label: "Items", icon: ["icon-weapon", 78], items: [["weapon", 78, 650], ["weapon", 79, 550]] }
		]
	},
	11: {
		name: "HOUSE ITEMS", currency: 1, avatar: ["atlas-103", "bg-house", 0, 140, 0.75],
		pages: [
			{ label: "Furniture", icon: ["icon-dorm", 1], items: [["dorm", 1, 50], ["dorm", 2, 50], ["dorm", 17, 100], ["dorm", 10, 50], ["dorm", 11, 100], ["dorm", 12, 100], ["dorm", 15, 50], ["dorm", 27, 150], ["dorm", 40, 150], ["dorm", 45, 150], ["dorm", 49, 200], ["dorm", 50, 150], ["dorm", 54, 150], ["dorm", 56, 200], ["dorm", 64, 150], ["dorm", 67, 200], ["dorm", 130, 400], ["dorm", 133, 700], ["dorm", 3, 50], ["dorm", 4, 50], ["dorm", 5, 50], ["dorm", 14, 50], ["dorm", 20, 100], ["dorm", 35, 150], ["dorm", 62, 200], ["dorm", 135, 400], ["dorm", 13, 50], ["dorm", 16, 100], ["dorm", 21, 100], ["dorm", 28, 150], ["dorm", 70, 200], ["dorm", 131, 500]] },
			{ label: "Decorations", icon: ["icon-dorm", 3], items: [["dorm", 6, 50], ["dorm", 7, 50], ["dorm", 8, 50], ["dorm", 9, 50], ["dorm", 29, 50], ["dorm", 30, 50], ["dorm", 53, 150], ["dorm", 18, 50], ["dorm", 19, 100], ["dorm", 23, 150], ["dorm", 24, 150], ["dorm", 25, 100], ["dorm", 26, 50], ["dorm", 36, 100], ["dorm", 37, 100], ["dorm", 38, 100], ["dorm", 59, 100], ["dorm", 61, 150], ["dorm", 63, 100], ["dorm", 66, 100], ["dorm", 69, 100], ["dorm", 134, 400], ["dorm", 31, 50], ["dorm", 32, 50], ["dorm", 33, 50], ["dorm", 41, 150], ["dorm", 42, 150], ["dorm", 43, 150], ["dorm", 44, 150], ["dorm", 46, 150], ["dorm", 47, 150], ["dorm", 60, 150], ["dorm", 71, 100], ["dorm", 132, 300], ["dorm", 22, 150], ["dorm", 34, 100], ["dorm", 39, 200], ["dorm", 48, 150], ["dorm", 51, 100], ["dorm", 52, 150], ["dorm", 55, 200], ["dorm", 57, 150], ["dorm", 58, 150], ["dorm", 65, 200], ["dorm", 68, 150]] }
		]
	},
	12: {
		name: "HOUSES", currency: 1, avatar: ["atlas-103", "bg-house", 80, 390, 0.71],
		pages: [
			{ label: "Special", icon: ["icon-dormbg", 4], items: [["dormbg", 4, 13000], ["dormbg", 5, 13000], ["dormbg", 3, 13000], ["dormbg", 12, 13000], ["dormbg", 16, 13000], ["dormbg", 18, 13000], ["dormbg", 19, 13000]] },
			{ label: "Large", icon: ["icon-dormbg", 10], items: [["dormbg", 10, 5200], ["dormbg", 11, 5200], ["dormbg", 14, 5200], ["dormbg", 15, 5200]] },
			{ label: "Medium", icon: ["icon-dormbg", 8], items: [["dormbg", 8, 1950], ["dormbg", 9, 1950]] },
			{ label: "Small", icon: ["icon-dormbg", 6], items: [["dormbg", 6, 1300], ["dormbg", 7, 1300]] }
		]
	},
	13: {
		name: "STARLIGHT FESTIVAL SHOP", currency: 4, avatar: ["atlas-44", "face_0", 80, 130, 1],
		pages: [
			{ label: "Wands", icon: ["icon-weapon", 104], items: [["weapon", 104, 15], ["weapon", 105, 25], ["weapon", 106, 50]] },
			{ label: "Boots", icon: ["icon-boots", 34], items: [["boots", 34, 50]] },
			{ label: "Hats", icon: ["icon-hat", 94], items: [["hat", 94, 50], ["hat", 92, 20], ["hat", 93, 20]] },
			{ label: "Outfits", icon: ["icon-outfit", 68], items: [["outfit", 68, 20], ["outfit", 67, 50]] },
			{ label: "Decorations", icon: ["icon-dorm", 85], items: [["dorm", 85, 1], ["dorm", 86, 10], ["dorm", 87, 10], ["dorm", 88, 5], ["dorm", 89, 5], ["dorm", 90, 1], ["dorm", 91, 10], ["dorm", 92, 15], ["dorm", 93, 10], ["dorm", 94, 1], ["dorm", 95, 10], ["dorm", 96, 5], ["dorm", 97, 10]] }
		]
	},
	14: {
		name: "PUMPKINFEST SHOP", currency: 2, avatar: ["atlas-197", "face_0", 80, 130, 1],
		pages: [
			{ label: "Hats", icon: ["icon-hat", 90], items: [["hat", 90, 15], ["hat", 89, 20], ["hat", 88, 20], ["hat", 87, 15], ["hat", 53, 10], ["hat", 50, 20], ["hat", 51, 1], ["hat", 48, 25], ["hat", 52, 10], ["hat", 49, 15]] },
			{ label: "Outfits", icon: ["icon-outfit", 66], items: [["outfit", 66, 15], ["outfit", 44, 20], ["outfit", 46, 15], ["outfit", 45, 20]] },
			{ label: "Wands", icon: ["icon-weapon", 101], items: [["weapon", 101, 13], ["weapon", 72, 5], ["weapon", 71, 5]] },
			{ label: "Decorations", icon: ["icon-dorm", 79], items: [["dorm", 79, 1], ["dorm", 78, 5], ["dorm", 75, 5], ["dorm", 77, 1], ["dorm", 76, 10], ["dorm", 72, 15], ["dorm", 80, 10], ["dorm", 84, 10], ["dorm", 74, 5], ["dorm", 73, 1], ["dorm", 81, 10], ["dorm", 83, 5], ["dorm", 82, 15]] }
		]
	},
	15: {
		name: "WINTERFEST SHOP", currency: 5, avatar: ["atlas-42", "face_0", 80, 130, 1],
		pages: [
			{ label: "Buddies", icon: ["icon-follow", 24], items: [["follow", 24, 10], ["follow", 23, 35], ["follow", 25, 30]] },
			{ label: "Items", icon: ["icon-item", 76], items: [["item", 76, 1], ["item", 77, 2]] },
			{ label: "Hats", icon: ["icon-hat", 111], items: [["hat", 111, 50], ["hat", 110, 20], ["hat", 109, 1], ["hat", 25, 5], ["hat", 24, 10], ["hat", 27, 10], ["hat", 28, 10], ["hat", 26, 5], ["hat", 57, 15], ["hat", 58, 15], ["hat", 29, 25], ["hat", 30, 10]] },
			{ label: "Outfits", icon: ["icon-outfit", 82], items: [["outfit", 82, 50], ["outfit", 81, 20], ["outfit", 80, 1], ["outfit", 25, 15], ["outfit", 26, 20], ["outfit", 49, 20]] },
			{ label: "Wands", icon: ["icon-weapon", 48], items: [["weapon", 48, 15]] },
			{ label: "Boots", icon: ["icon-boots", 19], items: [["boots", 19, 5]] },
			{ label: "Decorations", icon: ["icon-dorm", 98], items: [["dorm", 98, 10], ["dorm", 99, 5], ["dorm", 100, 15], ["dorm", 101, 10], ["dorm", 102, 10], ["dorm", 103, 10], ["dorm", 104, 5], ["dorm", 105, 8], ["dorm", 106, 10], ["dorm", 107, 20], ["dorm", 108, 15], ["dorm", 109, 10], ["dorm", 110, 5], ["dorm", 111, 10], ["dorm", 112, 5], ["dorm", 113, 10], ["dorm", 114, 5]] }
		]
	},
	16: {
		name: "Wandering Wares", currency: 3, avatar: ["atlas-45", "face_0", 80, 130, 1],
		pages: [
			{ label: "Items", icon: ["icon-hat", 66], items: [["hat", 66, 15], ["weapon", 82, 15]] },
			{ label: "Items", icon: ["icon-hat", 68], items: [["hat", 68, 15], ["weapon", 84, 15]] },
			{ label: "Items", icon: ["icon-hat", 67], items: [["hat", 67, 15], ["weapon", 83, 15]] },
			{ label: "Items", icon: ["icon-hat", 69], items: [["hat", 69, 15], ["weapon", 85, 15]] },
			{ label: "Items", icon: ["icon-hat", 70], items: [["hat", 70, 15], ["weapon", 86, 15]] },
			{ label: "Items", icon: ["icon-hat", 96], items: [["hat", 96, 20], ["weapon", 102, 20]] },
			{ label: "Items", icon: ["icon-hat", 95], items: [["hat", 95, 20], ["weapon", 103, 20]] },
			{ label: "Items", icon: ["icon-hat", 97], items: [["hat", 97, 20], ["weapon", 107, 20]] },
			{ label: "Items", icon: ["icon-hat", 98], items: [["hat", 98, 20], ["weapon", 108, 20]] }
		]
	},
	17: {
		name: "The Machine Shop", currency: 1, avatar: ["atlas-107", "female", 0, 0, 1],
		pages: [
			{ label: "Items", icon: ["icon-hat", 46], items: [["hat", 46, 430], ["weapon", 69, 450], ["outfit", 43, 420], ["pet", 118, 1500]] }
		]
	},
	18: {
		name: "Plank's Tanks", currency: 1, avatar: ["atlas-106", "male1", 0, 0, 1],
		pages: [
			{ label: "Items", icon: ["icon-hat", 40], items: [["hat", 40, 320], ["weapon", 66, 500], ["outfit", 36, 370], ["pet", 99, 1500], ["hat", 39, 320], ["weapon", 65, 450], ["outfit", 35, 480], ["pet", 102, 1500]] }
		]
	},
	19: {
		name: "Ocean Outfitters", currency: 1, avatar: ["atlas-106", "female1", 0, 0, 1],
		pages: [
			{ label: "Hats", icon: ["icon-hat", 79], items: [["hat", 79, 260], ["hat", 40, 320], ["hat", 39, 320], ["hat", 77, 320], ["hat", 76, 370], ["hat", 78, 380]] },
			{ label: "Outfits", icon: ["icon-outfit", 4], items: [["outfit", 4, 370], ["outfit", 36, 370], ["outfit", 62, 480], ["outfit", 35, 480], ["outfit", 58, 430], ["outfit", 57, 370], ["outfit", 60, 370], ["outfit", 59, 430]] },
			{ label: "Boots", icon: ["icon-boots", 3], items: [["boots", 3, 220], ["boots", 33, 280], ["boots", 29, 220], ["boots", 30, 220]] },
			{ label: "Wands", icon: ["icon-weapon", 66], items: [["weapon", 66, 500], ["weapon", 19, 450], ["weapon", 94, 400], ["weapon", 92, 450], ["weapon", 65, 450], ["weapon", 95, 500]] },
			{ label: "Pets", icon: ["icon-pet", 99], items: [["pet", 99, 1500], ["pet", 102, 1500]] },
			{ label: "Buddies", icon: ["icon-follow", 130], items: [["follow", 130, 550], ["follow", 133, 550], ["follow", 132, 550], ["follow", 131, 550]] },
			{ label: "Decorations", icon: ["icon-dorm", 5], items: [["dorm", 5, 50], ["dorm", 32, 50], ["dorm", 14, 50], ["dorm", 3, 50], ["dorm", 21, 100], ["dorm", 49, 200], ["dorm", 50, 150], ["dorm", 63, 100], ["dorm", 34, 100], ["dorm", 59, 100], ["dorm", 61, 150], ["dorm", 52, 150]] }
		]
	},
	20: {
		name: "Stylist", currency: 1, avatar: ["atlas-109", "stylist-npc-portrait", 140, 390, 1],
		pages: [
			{ label: "Hair", icon: ["icon-hair", 1], items: [["hair", 1, 1], ["hair", 2, 1], ["hair", 3, 1], ["hair", 4, 1], ["hair", 5, 1], ["hair", 6, 1], ["hair", 7, 1], ["hair", 8, 1], ["hair", 9, 1], ["hair", 10, 1], ["hair", 11, 1], ["hair", 12, 1], ["hair", 13, 1], ["hair", 14, 1], ["hair", 15, 1], ["hair", 16, 1], ["hair", 17, 1], ["hair", 18, 1], ["hair", 19, 1], ["hair", 20, 1], ["hair", 21, 1], ["hair", 22, 1], ["hair", 23, 1], ["hair", 24, 1], ["hair", 25, 1], ["hair", 26, 1], ["hair", 27, 1], ["hair", 28, 1], ["hair", 29, 1], ["hair", 30, 1], ["hair", 31, 1], ["hair", 32, 1], ["hair", 33, 1], ["hair", 34, 1], ["hair", 35, 1], ["hair", 36, 1], ["hair", 37, 1], ["hair", 38, 1], ["hair", 39, 1], ["hair", 40, 1], ["hair", 41, 1], ["hair", 42, 1], ["hair", 43, 1], ["hair", 44, 1], ["hair", 45, 1], ["hair", 46, 1], ["hair", 47, 1], ["hair", 48, 1], ["hair", 49, 1], ["hair", 50, 1], ["hair", 51, 1], ["hair", 52, 1], ["hair", 53, 1], ["hair", 54, 1], ["hair", 55, 1], ["hair", 56, 1], ["hair", 57, 1], ["hair", 58, 1], ["hair", 59, 1]] },
			{ label: "Color", icon: ["icon-hair", 5], items: [["hairColor", 1, 1], ["hairColor", 2, 1], ["hairColor", 3, 1], ["hairColor", 4, 1], ["hairColor", 5, 1], ["hairColor", 6, 1], ["hairColor", 7, 1], ["hairColor", 8, 1], ["hairColor", 9, 1], ["hairColor", 10, 1], ["hairColor", 11, 1], ["hairColor", 12, 1], ["hairColor", 13, 1], ["hairColor", 14, 1], ["hairColor", 15, 1], ["hairColor", 16, 1], ["hairColor", 17, 1], ["hairColor", 18, 1], ["hairColor", 19, 1], ["hairColor", 20, 1], ["hairColor", 21, 1], ["hairColor", 22, 1], ["hairColor", 23, 1], ["hairColor", 24, 1], ["hairColor", 25, 1], ["hairColor", 26, 1], ["hairColor", 27, 1], ["hairColor", 28, 1], ["hairColor", 29, 1], ["hairColor", 30, 1], ["hairColor", 31, 1], ["hairColor", 32, 1], ["hairColor", 33, 1], ["hairColor", 34, 1], ["hairColor", 35, 1], ["hairColor", 36, 1], ["hairColor", 37, 1], ["hairColor", 38, 1], ["hairColor", 39, 1], ["hairColor", 40, 1], ["hairColor", 41, 1], ["hairColor", 42, 1], ["hairColor", 43, 1], ["hairColor", 44, 1]] },
			{ label: "Eyes", icon: ["icon-face", 2], items: [["eyeColor", 1, 1], ["eyeColor", 2, 1], ["eyeColor", 3, 1], ["eyeColor", 4, 1], ["eyeColor", 5, 1], ["eyeColor", 6, 1], ["eyeColor", 7, 1], ["eyeColor", 8, 1], ["eyeColor", 9, 1], ["eyeColor", 10, 1], ["eyeColor", 11, 1], ["eyeColor", 12, 1], ["eyeColor", 13, 1], ["eyeColor", 14, 1], ["eyeColor", 15, 1]] },
			{ label: "Skin", icon: ["icon-face", 3], items: [["skinColor", 1, 1], ["skinColor", 2, 1], ["skinColor", 3, 1], ["skinColor", 4, 1], ["skinColor", 5, 1], ["skinColor", 14, 1]] },
			{ label: "Gender", icon: ["icon-gender", 1], items: [["gender", 1, 1], ["gender", 2, 1]] },
			{ label: "Face", icon: ["icon-face", 1], items: [["face", 1, 1], ["face", 2, 1], ["face", 3, 1], ["face", 4, 1], ["face", 5, 1], ["face", 6, 1], ["face", 7, 1], ["face", 8, 1], ["face", 9, 1], ["face", 10, 1], ["face", 11, 1], ["face", 12, 1], ["face", 13, 1], ["face", 14, 1], ["face", 15, 1], ["face", 16, 1], ["face", 17, 1], ["face", 18, 1], ["face", 19, 1], ["face", 20, 1], ["face", 101, 1], ["face", 201, 1], ["face", 202, 1], ["face", 203, 1], ["face", 204, 1], ["face", 205, 1], ["face", 206, 1], ["face", 207, 1], ["face", 208, 1], ["face", 209, 1], ["face", 210, 1], ["face", 211, 1], ["face", 212, 1], ["face", 213, 1], ["face", 214, 1], ["face", 216, 1], ["face", 217, 1], ["face", 218, 1]] }
		]
	},
	21: {
		name: "Restorations", currency: 11, avatar: ["atlas-107", "male", 0, 0, 1],
		pages: [
			{ label: "Power", icon: ["icon-hat", 106], items: [["hat", 106, 500], ["outfit", 83, 300], ["weapon", 113, 250]] },
			{ label: "Hunter", icon: ["icon-hat", 122], items: [["hat", 122, 500], ["outfit", 96, 300], ["weapon", 120, 250], ["boots", 43, 100]] },
			{ label: "Brawler", icon: ["icon-hat", 161], items: [["hat", 161, 500], ["outfit", 130, 300], ["weapon", 153, 250], ["boots", 69, 100]] },
			{ label: "Decorations", icon: ["icon-dorm", 149], items: [["dorm", 149, 20], ["dorm", 150, 300], ["dorm", 151, 100]] }
		]
	},
	23: {
		name: "Scoog's Dyno Shop", currency: 1, avatar: ["atlas-53", "face_0", 80, 130, 1],
		pages: [
			{ label: "Hats", icon: ["icon-hat", 131], items: [["hat", 131, 150], ["hat", 150, 150]] },
			{ label: "Outfits", icon: ["icon-outfit", 108], items: [["outfit", 108, 200], ["outfit", 125, 200]] },
			{ label: "Boots", icon: ["icon-boots", 59], items: [["boots", 59, 100]] },
			{ label: "Wands", icon: ["icon-weapon", 143], items: [["weapon", 143, 300]] },
			{ label: "Buddies", icon: ["icon-follow", 149], items: [["follow", 149, 500], ["follow", 163, 500]] },
			{ label: "Decorations", icon: ["icon-dorm", 55], items: [["dorm", 55, 200], ["dorm", 57, 150], ["dorm", 64, 150]] }
		]
	},
	24: {
		name: "Fox Faction Shop", currency: 17, avatar: ["atlas-93", "face_0", 80, 130, 1],
		pages: [
			{ label: "Hats", icon: ["icon-hat", 123], items: [["hat", 123, 15], ["hat", 124, 15], ["hat", 125, 15]] },
			{ label: "Outfits", icon: ["icon-outfit", 97], items: [["outfit", 97, 20], ["outfit", 98, 20]] },
			{ label: "Wands", icon: ["icon-weapon", 121], items: [["weapon", 121, 30], ["weapon", 122, 30]] },
			{ label: "Buddies", icon: ["icon-follow", 147], items: [["follow", 147, 50]] },
			{ label: "Decorations", icon: ["icon-dorm", 152], items: [["dorm", 152, 10], ["dorm", 153, 10], ["dorm", 159, 10], ["dorm", 160, 10]] }
		]
	},
	25: {
		name: "Bunny Bandit Shop", currency: 17, avatar: ["atlas-95", "face_0", 80, 130, 1],
		pages: [
			{ label: "Hats", icon: ["icon-hat", 126], items: [["hat", 126, 15], ["hat", 127, 15], ["hat", 128, 15]] },
			{ label: "Outfits", icon: ["icon-outfit", 94], items: [["outfit", 94, 20], ["outfit", 99, 20]] },
			{ label: "Wands", icon: ["icon-weapon", 123], items: [["weapon", 123, 30], ["weapon", 124, 30]] },
			{ label: "Buddies", icon: ["icon-follow", 148], items: [["follow", 148, 50]] },
			{ label: "Decorations", icon: ["icon-dorm", 154], items: [["dorm", 154, 10], ["dorm", 156, 10], ["dorm", 157, 10]] }
		]
	},
	35: {
		name: "Academy Shop", currency: 19, avatar: ["atlas-174", "face_0", 80, 130, 1],
		pages: [
			{ label: "Hats", icon: ["icon-hat", 146], items: [["hat", 146, 90]] },
			{ label: "Outfits", icon: ["icon-outfit", 117], items: [["outfit", 117, 90], ["outfit", 122, 90]] },
			{ label: "Boots", icon: ["icon-boots", 54], items: [["boots", 54, 80], ["boots", 55, 30], ["boots", 57, 120]] },
			{ label: "Wands", icon: ["icon-weapon", 138], items: [["weapon", 138, 120], ["weapon", 141, 200]] },
			{ label: "Buddies", icon: ["icon-follow", 156], items: [["follow", 156, 800], ["follow", 157, 800], ["follow", 158, 10000]] },
			{ label: "Decorations", icon: ["icon-dorm", 170], items: [["dorm", 170, 200]] }
		]
	},
	37: {
		name: "Summerfest Shop", currency: 20, avatar: ["atlas-185", "face_0", 80, 130, 1],
		pages: [
			{ label: "Hats", icon: ["icon-hat", 165], items: [["hat", 165, 10]] },
			{ label: "Outfits", icon: ["icon-outfit", 139], items: [["outfit", 139, 20]] },
			{ label: "Buddies", icon: ["icon-follow", 179], items: [["follow", 179, 50]] },
			{ label: "Decorations", icon: ["icon-dorm", 177], items: [["dorm", 177, 10], ["dorm", 178, 10], ["dorm", 179, 10]] }
		]
	},
	38: {
		name: "Stylist", currency: 1, avatar: ["atlas-187", "face_0", 140, 390, 1],
		pages: [
			{ label: "Hair", icon: ["icon-hair", 1], items: [["hair", 1, 1], ["hair", 2, 1], ["hair", 3, 1], ["hair", 4, 1], ["hair", 5, 1], ["hair", 6, 1], ["hair", 7, 1], ["hair", 8, 1], ["hair", 9, 1], ["hair", 10, 1], ["hair", 11, 1], ["hair", 12, 1], ["hair", 13, 1], ["hair", 14, 1], ["hair", 15, 1], ["hair", 16, 1], ["hair", 17, 1], ["hair", 18, 1], ["hair", 19, 1], ["hair", 20, 1], ["hair", 21, 1], ["hair", 22, 1], ["hair", 23, 1], ["hair", 24, 1], ["hair", 25, 1], ["hair", 26, 1], ["hair", 27, 1], ["hair", 28, 1], ["hair", 29, 1], ["hair", 30, 1], ["hair", 31, 1], ["hair", 32, 1], ["hair", 33, 1], ["hair", 34, 1], ["hair", 35, 1], ["hair", 36, 1], ["hair", 37, 1], ["hair", 38, 1], ["hair", 39, 1], ["hair", 40, 1], ["hair", 41, 1], ["hair", 42, 1], ["hair", 43, 1], ["hair", 44, 1], ["hair", 45, 1], ["hair", 46, 1], ["hair", 47, 1], ["hair", 48, 1], ["hair", 49, 1], ["hair", 50, 1], ["hair", 51, 1], ["hair", 52, 1], ["hair", 53, 1], ["hair", 54, 1], ["hair", 55, 1], ["hair", 56, 1], ["hair", 57, 1], ["hair", 58, 1], ["hair", 59, 1]] },
			{ label: "Color", icon: ["icon-hair", 5], items: [["hairColor", 1, 1], ["hairColor", 2, 1], ["hairColor", 3, 1], ["hairColor", 4, 1], ["hairColor", 5, 1], ["hairColor", 6, 1], ["hairColor", 7, 1], ["hairColor", 8, 1], ["hairColor", 9, 1], ["hairColor", 10, 1], ["hairColor", 11, 1], ["hairColor", 12, 1], ["hairColor", 13, 1], ["hairColor", 14, 1], ["hairColor", 15, 1], ["hairColor", 16, 1], ["hairColor", 17, 1], ["hairColor", 18, 1], ["hairColor", 19, 1], ["hairColor", 20, 1], ["hairColor", 21, 1], ["hairColor", 22, 1], ["hairColor", 23, 1], ["hairColor", 24, 1], ["hairColor", 25, 1], ["hairColor", 26, 1], ["hairColor", 27, 1], ["hairColor", 28, 1], ["hairColor", 29, 1], ["hairColor", 30, 1], ["hairColor", 31, 1], ["hairColor", 32, 1], ["hairColor", 33, 1], ["hairColor", 34, 1], ["hairColor", 35, 1], ["hairColor", 36, 1], ["hairColor", 37, 1], ["hairColor", 38, 1], ["hairColor", 39, 1], ["hairColor", 40, 1], ["hairColor", 41, 1], ["hairColor", 42, 1], ["hairColor", 43, 1], ["hairColor", 44, 1]] },
			{ label: "Eyes", icon: ["icon-face", 2], items: [["eyeColor", 1, 1], ["eyeColor", 2, 1], ["eyeColor", 3, 1], ["eyeColor", 4, 1], ["eyeColor", 5, 1], ["eyeColor", 6, 1], ["eyeColor", 7, 1], ["eyeColor", 8, 1], ["eyeColor", 9, 1], ["eyeColor", 10, 1], ["eyeColor", 11, 1], ["eyeColor", 12, 1], ["eyeColor", 13, 1], ["eyeColor", 14, 1], ["eyeColor", 15, 1]] },
			{ label: "Skin", icon: ["icon-face", 3], items: [["skinColor", 1, 1], ["skinColor", 2, 1], ["skinColor", 3, 1], ["skinColor", 4, 1], ["skinColor", 5, 1], ["skinColor", 14, 1]] },
			{ label: "Gender", icon: ["icon-gender", 1], items: [["gender", 1, 1], ["gender", 2, 1]] },
			{ label: "Face", icon: ["icon-face", 1], items: [["face", 1, 1], ["face", 2, 1], ["face", 3, 1], ["face", 4, 1], ["face", 5, 1], ["face", 6, 1], ["face", 7, 1], ["face", 8, 1], ["face", 9, 1], ["face", 10, 1], ["face", 11, 1], ["face", 12, 1], ["face", 13, 1], ["face", 14, 1], ["face", 15, 1], ["face", 16, 1], ["face", 17, 1], ["face", 18, 1], ["face", 19, 1], ["face", 20, 1], ["face", 101, 1], ["face", 201, 1], ["face", 202, 1], ["face", 203, 1], ["face", 204, 1], ["face", 205, 1], ["face", 206, 1], ["face", 207, 1], ["face", 208, 1], ["face", 209, 1], ["face", 210, 1], ["face", 211, 1], ["face", 212, 1], ["face", 213, 1], ["face", 214, 1], ["face", 216, 1], ["face", 217, 1], ["face", 218, 1]] }
		]
	},
	40: {
		name: "Plant Research Shop", currency: 23, avatar: ["atlas-45", "face_0", 80, 130, 1],
		pages: [
			{ label: "Frames", icon: ["icon-item", 1], items: [["mathTownFrame", 8, 15], ["mathTownFrame", 9, 15], ["mathTownFrame", 10, 15], ["mathTownFrame", 36, 15], ["mathTownFrame", 37, 15]] },
			{ label: "Rooms", icon: ["icon-item", 1], items: [["mathTownInterior", 7, 25], ["mathTownInterior", 8, 25], ["mathTownInterior", 9, 25], ["mathTownInterior", 35, 25], ["mathTownInterior", 36, 25]] },
			{ label: "Decorations", icon: ["icon-item", 1], items: [["mathTownDecor", 1, 5], ["mathTownDecor", 7, 5], ["mathTownDecor", 12, 5], ["mathTownDecor", 17, 5], ["mathTownDecor", 22, 5], ["mathTownDecor", 27, 5]] }
		]
	},
	41: {
		name: "Fire Research Shop", currency: 21, avatar: ["atlas-45", "face_0", 80, 130, 1],
		pages: [
			{ label: "Frames", icon: ["icon-item", 1], items: [["mathTownFrame", 2, 15], ["mathTownFrame", 3, 15], ["mathTownFrame", 4, 15], ["mathTownFrame", 32, 15], ["mathTownFrame", 33, 15]] },
			{ label: "Rooms", icon: ["icon-item", 1], items: [["mathTownInterior", 1, 25], ["mathTownInterior", 2, 25], ["mathTownInterior", 3, 25], ["mathTownInterior", 31, 25], ["mathTownInterior", 32, 25]] },
			{ label: "Decorations", icon: ["icon-item", 1], items: [["mathTownDecor", 2, 5], ["mathTownDecor", 8, 5], ["mathTownDecor", 13, 5], ["mathTownDecor", 18, 5], ["mathTownDecor", 23, 5], ["mathTownDecor", 29, 5]] }
		]
	},
	42: {
		name: "Ice Research Shop", currency: 22, avatar: ["atlas-45", "face_0", 80, 130, 1],
		pages: [
			{ label: "Frames", icon: ["icon-item", 1], items: [["mathTownFrame", 5, 15], ["mathTownFrame", 6, 15], ["mathTownFrame", 7, 15], ["mathTownFrame", 34, 15], ["mathTownFrame", 35, 15]] },
			{ label: "Rooms", icon: ["icon-item", 1], items: [["mathTownInterior", 4, 25], ["mathTownInterior", 5, 25], ["mathTownInterior", 6, 25], ["mathTownInterior", 33, 25], ["mathTownInterior", 34, 25]] },
			{ label: "Decorations", icon: ["icon-item", 1], items: [["mathTownDecor", 4, 5], ["mathTownDecor", 9, 5], ["mathTownDecor", 14, 5], ["mathTownDecor", 19, 5], ["mathTownDecor", 24, 5], ["mathTownDecor", 30, 5]] }
		]
	},
	43: {
		name: "Water Research Shop", currency: 24, avatar: ["atlas-45", "face_0", 80, 130, 1],
		pages: [
			{ label: "Frames", icon: ["icon-item", 1], items: [["mathTownFrame", 14, 15], ["mathTownFrame", 15, 15], ["mathTownFrame", 16, 15], ["mathTownFrame", 40, 15], ["mathTownFrame", 41, 15]] },
			{ label: "Rooms", icon: ["icon-item", 1], items: [["mathTownInterior", 13, 25], ["mathTownInterior", 14, 25], ["mathTownInterior", 15, 25], ["mathTownInterior", 39, 25], ["mathTownInterior", 40, 25]] },
			{ label: "Decorations", icon: ["icon-item", 1], items: [["mathTownDecor", 5, 5], ["mathTownDecor", 10, 5], ["mathTownDecor", 15, 5], ["mathTownDecor", 20, 5], ["mathTownDecor", 25, 5], ["mathTownDecor", 31, 5]] }
		]
	},
	44: {
		name: "Storm Research Shop", currency: 25, avatar: ["atlas-45", "face_0", 80, 130, 1],
		pages: [
			{ label: "Frames", icon: ["icon-item", 1], items: [["mathTownFrame", 11, 15], ["mathTownFrame", 12, 15], ["mathTownFrame", 13, 15], ["mathTownFrame", 38, 15], ["mathTownFrame", 39, 15]] },
			{ label: "Rooms", icon: ["icon-item", 1], items: [["mathTownInterior", 10, 25], ["mathTownInterior", 11, 25], ["mathTownInterior", 12, 25], ["mathTownInterior", 37, 25], ["mathTownInterior", 38, 25]] },
			{ label: "Decorations", icon: ["icon-item", 1], items: [["mathTownDecor", 6, 5], ["mathTownDecor", 11, 5], ["mathTownDecor", 16, 5], ["mathTownDecor", 21, 5], ["mathTownDecor", 26, 5], ["mathTownDecor", 32, 5]] }
		]
	},
	47: {
		name: "Crystal Cafe", currency: 15, avatar: ["atlas-206", "face_0", 80, 130, 1],
		pages: [
			{ label: "Buddies", icon: ["icon-follow", 176], items: [["follow", 176, 800], ["follow", 177, 2500]] },
			{ label: "Items", icon: ["icon-item", 137], items: [["item", 137, 25], ["item", 138, 50], ["item", 139, 100], ["item", 151, 25], ["item", 152, 25], ["item", 153, 25]] }
		]
	}
};
