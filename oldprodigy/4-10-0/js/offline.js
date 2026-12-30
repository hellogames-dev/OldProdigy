/*
 * Lets Prodigy's original 4-10-0 build start without Prodigy's servers.
 * Loads before game.min.js. The only change inside game.min.js is that it exposes its
 * module loader as window.importer. See offline-server.js for runes, battles and the Arena.
 */
(function() {
	"use strict";

	var nothing = function() {},
		openRequest = XMLHttpRequest.prototype.open;

	// Feature flags came from the game API.
	XMLHttpRequest.prototype.open = function(method, url) {
		if (/\/game-api\/status$/.test(url)) arguments[1] = "./data/status.json";
		return openRequest.apply(this, arguments);
	};

	window.Sentry = new Proxy({}, { get: function() { return nothing; } });
	window.eventData = {};
	window.SW.Errors = {};
	window.SW.LoadIdentity.setErrorScreen = function(title, _, message) {
		console.error("Error screen: " + title + " " + message);
	};
	QI.close = QI.on = QI.initWithConfig = QI.processAnswerResponses = nothing;

	// The math questions came from the server, so every question counts as answered correctly.
	// Battles hide themselves 100 ms after asking, so the answer has to come later than that.
	QI.showQuestion = QI.showGameChallenge = function(options) {
		setTimeout(function() {
			options.callback({
				wasCorrect: true,
				respTime: 1000,
				nFactor: 1,
				numQuestions: 0,
				awardPrize: false,
				awardInstantWin: false,
				dontSendToAnswersPipeline: true
			});
		}, 200);
	};

	function prodigy() {
		return window.importer(2).a.instance.prodigy;
	}

	function player() {
		return prodigy().gameContainer.get("76b-6ae2").player;
	}

	function menu(visible) {
		var display = visible ? "block" : "none";
		document.getElementById("login-container").style.display = display;
		document.getElementById("login-options").style.display = display;
	}

	function start(enter) {
		var wizard = player();
		wizard.kennel.populateKennel(wizard.kennel.data);
		wizard.name.init(wizard.appearance.getName(), wizard.appearance.getGender());
		prodigy().initializeBreadcrumbs();
		menu(false);
		document.getElementById("save-character").style.display = "block";
		enter();
	}

	// The character select screen only chose a server, so existing wizards go straight in.
	// It also loaded the fonts, and text is laid out wrongly if it is drawn before they arrive.
	function enterWorld() {
		var fonts = [ "atlas-8", "atlas-9", "atlas-10", "atlas-12", "atlas-13", "atlas-157" ];
		player().initEducation();
		prodigy().load.assets(fonts.concat("atlas-19", "atlas-21", "atlas-110"), function() { prodigy().world.enter(); });
	}

	window.OfflineMode = function() { start(enterWorld); };
	window.NewWizard = function() {
		start(function() { prodigy().start("CharCreate", { time: 0 }); });
	};

	window.LoadCharacter = function() {
		var input = document.createElement("input");
		input.type = "file";
		input.accept = ".json";
		input.onchange = function() {
			var reader = new FileReader();
			reader.onload = function() {
				try {
					restore(JSON.parse(reader.result));
				} catch (error) {
					console.error(error);
					alert("This save could not be loaded.");
					return;
				}
				start(enterWorld);
			};
			reader.readAsText(input.files[0]);
		};
		input.click();
	};

	function restore(save) {
		var wizard = player();
		wizard.appearance.init(save.appearance);
		wizard.equipment.init(save.equipment);
		wizard.data = save.data;
		wizard.backpack.data = save.backpack;
		wizard.house.data = save.house;
		wizard.kennel.populateKennel(save.kennel);
		wizard.encounters.setData(save.encounter || { ads: [], pets: [] });
		wizard.state.setData(save.state);
		if (save.achievements) wizard.achievements.data = save.achievements;
		if (save.quests) wizard.quests.data = save.quests;
		if (save.tutorial) wizard.tutorial.setData(save.tutorial);
	}

	// Same layout as the saves from the other versions on this site.
	window.SaveCharacter = function() {
		var wizard = player(),
			link = document.createElement("a"),
			save = {
				achievements: wizard.achievements.data,
				appearance: wizard.appearance.getData(),
				backpack: wizard.backpack.data,
				data: wizard.data,
				equipment: wizard.equipment.getData(),
				house: wizard.house.data,
				isMember: true,
				kennel: wizard.kennel.data,
				encounter: wizard.encounters._data,
				quests: wizard.quests.data,
				state: wizard.state.data,
				tutorial: wizard.tutorial.data,
				gameVersion: prodigy().version
			};
		link.href = URL.createObjectURL(new Blob([ JSON.stringify(save) ], { type: "application/json" }));
		link.download = (wizard.getName() || "wizard") + ".json";
		link.click();
		URL.revokeObjectURL(link.href);
	};

	window.StartOffline = function() {
		window.Boot.init();

		var login = window.importer(2).a.instance.game.state.states.get("SplashScreen");
		login.loadQI = function() { return Promise.resolve(); };
		login.login = function() {
			if (this._loginStarted) return;
			this._loginStarted = true;
			var wizard = player();
			wizard.userID = 1;
			wizard.name = prodigy().gameContainer.resolve(window.importer(115).a);
			wizard.encounters.setData({ ads: [], pets: [] });
			wizard.state.data.breadcrumbs = {};
			// Curriculum 7 is the one the flags in status.json let skip the class code screen.
			wizard._educationData = { grade: 1, chosenGrade: 1, curriculumTreeID: 7, currentSkillId: null };
			wizard.grade = 1;
			wizard.curriculumTreeID = 7;
			// A/B tests and online-only extras are all switched off.
			var experiments = {
				isFeatureEnabled: function() { return false; },
				isInExperiment: function() { return false; },
				getFeatureVariable: function() { return null; },
				getVariation: function() { return null; },
				activate: function() { return null; },
				setUserAttributes: nothing,
				trackEvent: nothing,
				readyState: function() { return Promise.resolve(experiments); }
			};
			prodigy().gameContainer.bind("124-aefa").toConstantValue(experiments);
			window.installOfflineServer(prodigy());
			window.hideGameLoader();
			menu(true);
		};
	};
})();
