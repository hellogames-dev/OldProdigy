/*
 * Offline replacement for the Prodigy servers that Rune Run and the Arena need in 4-10-0.
 *
 * Runes, bounties, "secure" battles and the Arena season all lived on servers that are
 * gone. The battle engine, bounty generator and loot tables they used are still inside
 * game.min.js, so this file answers the same requests locally using that code.
 *
 * Trophy goals, opponent strength and season prizes were only on the servers, so the
 * numbers in SEASON and TROPHIES are a reconstruction. Change them there.
 *
 * Progress is kept in player.state, so it is part of the exported character save.
 */
(function() {
	"use strict";

	var RUNE_STATE = "elementalGuardian-offline",
		ARENA_STATE = "offlineArena",
		LOADOUT_COUNT = 3,
		SLOTS_PER_UNIT = 3,
		BOUNTY_COUNT = 3,
		MEMBER_BOUNTY_COUNT = 1,
		// Enemy AI skill (0-10): how often it plays its best move, and how rarely it misses.
		SKILL = { easy: 3, medium: 5, hard: 7, "bounty-boss": 8, guardian: 9 },
		DAY_MS = 864e5,
		BOT_ID = 9e8,
		SEASON_NUMBER = 1,
		SEASON_DAYS = 120,
		TROPHIES = { win: 30, loss: 15 },
		OPPONENT_SKILL = { bronze: 4, silver: 6, gold: 8 },
		CHEST = { member: 0, bronze: 1, silver: 2, gold: 3 },
		SEASON = [
			{ league: "bronze", division: "bronze-1", name: "Bronze 1", trophies: 0 },
			{ league: "bronze", division: "bronze-2", name: "Bronze 2", trophies: 150, prize: { type: "follow", ID: 193 } },
			{ league: "bronze", division: "bronze-3", name: "Bronze 3", trophies: 300, prize: { type: "dorm", ID: 202 } },
			{ league: "silver", division: "silver-1", name: "Silver 1", trophies: 500, prize: { type: "dorm", ID: 208 } },
			{ league: "silver", division: "silver-2", name: "Silver 2", trophies: 750, prize: { type: "dorm", ID: 204 } },
			{ league: "silver", division: "silver-3", name: "Silver 3", trophies: 1000, prize: { type: "weapon", ID: 197 } },
			{ league: "gold", division: "gold-1", name: "Gold 1", trophies: 1300, prize: { type: "dorm", ID: 209 } },
			{ league: "gold", division: "gold-2", name: "Gold 2", trophies: 1650, prize: { type: "dorm", ID: 206 } },
			{ league: "gold", division: "gold-3", name: "Gold 3", trophies: 2000, prize: { type: "outfit", ID: 161 } }
		],
		TOP_CHEST = { trophies: 2400, prize: { type: "dorm", ID: 210 } },
		LEADERBOARD_SIZE = 30;

	window.installOfflineServer = function(prodigy) {
		if (prodigy.offlineServerInstalled) return;
		prodigy.offlineServerInstalled = true;

		var _ = window._,
			load = window.importer,
			items = load(6).a,
			shared = load(20),
			engine = load(101),
			rules = load(32).a,
			ItemStorage = load(323).a,
			services = prodigy.gameContainer;

		function player() {
			return services.get("76b-6ae2").player;
		}

		function data(type, id) {
			var item = items.getItem(type, id);
			return item ? item.data : null;
		}

		function clone(value) {
			return JSON.parse(JSON.stringify(value));
		}

		// ------------------------------------------------------------------
		// Rune Run: character data (tier, runes, loadouts, bounties)
		// ------------------------------------------------------------------

		function runeData() {
			var saved = player().state.get(RUNE_STATE);
			if (!saved) {
				saved = {
					egInfo: { tier: 1 },
					inventory: { orb: [] },
					loadouts: _.times(LOADOUT_COUNT, function() {
						return { orbs: _.times(3 * SLOTS_PER_UNIT, _.constant(0)) };
					}),
					runs: []
				};
				player().state.set(RUNE_STATE, saved);
			}
			// Everyone is a member. Also covers rune progress saved in 3-18-5, which has no membership record.
			if (!saved.membership) saved.membership = { active: true, membershipStartTs: Date.now(), membershipEndTs: null };
			return saved;
		}

		function saveRuneData() {
			player().state.set(RUNE_STATE, runeData());
		}

		// Saves from versions that did not store runes can say the island intro is finished with no
		// runes to show for it. The intro then locks up after the Ancient sends the player back, so
		// let it run again: it hands out the first rune.
		var initializeBreadcrumbs = prodigy.initializeBreadcrumbs;
		prodigy.initializeBreadcrumbs = function() {
			initializeBreadcrumbs.apply(prodigy, arguments);
			var names = load(9).a;
			if (runeData().inventory.orb.length === 0) {
				prodigy.breadcrumbManager.resetBreadcrumb(names.FEATURE_ELEMENTAL_GUARDIAN, names.BREADCRUMB_EG_FTUE_COMPLETED);
			}
		};

		function addRune(id, quantity) {
			var runes = runeData().inventory.orb,
				owned = _.find(runes, { ID: id });
			if (owned) owned.quantity += quantity;
			else runes.push({ ID: id, quantity: quantity });
			saveRuneData();
		}

		var itemStorage = new ItemStorage(),
			dataProvider = {
				getBountyTier: function() { return runeData().egInfo.tier; },
				getItemStorage: function() { return itemStorage; },
				getItemTable: function(id) { return data("itemTable", id); },
				getEncounterData: function() { return data("generic", 4); },
				getPet: function(id) {
					var pet = data("pet", id);
					return pet ? { ID: id, element: pet.element, bench: pet.bench } : null;
				},
				getBountyPetIDs: function() { return data("generic", 3).bountyPetIDs; },
				getBountyRunConfig: function(tier, isMember) {
					return data("generic", 3).tiers[tier][isMember ? "member" : "nonMember"];
				},
				getBountyNameIDs: function() { return _.map(items.data.bountyName, "ID"); },
				getBountyName: function(id) { return data("bountyName", id); },
				getPetName: function(id) { return data("pet", id).name; }
			};

		function newRun() {
			var bounties = new shared.BountyGenerator(dataProvider).getBounties(BOUNTY_COUNT, MEMBER_BOUNTY_COUNT);
			return {
				bounties: bounties.map(function(bounty) {
					var affix = data("affix", bounty.affixID);
					return {
						name: bounty.name,
						petID: bounty.petID,
						affixID: bounty.affixID,
						statBonus: { type: affix.type, amount: affix.amount },
						isMember: bounty.isMember,
						bountyLoot: bounty.bountyLoot,
						randomLootItemTableIds: bounty.randomLootItemTableIds
					};
				}),
				pets: [],
				bountyIdx: -1,
				loadoutIdx: -1,
				status: "initialized",
				expires: Date.now() + 1e3 * data("generic", 3).bountyDurationSeconds
			};
		}

		function currentRun() {
			return _.last(runeData().runs);
		}

		function listRuns() {
			var saved = runeData(),
				run = currentRun(),
				accepted = run && run.status === "accepted";
			if (!run || run.status === "finished") saved.runs = _.compact([ run, newRun() ]);
			else if (!accepted && run.expires <= Date.now()) saved.runs = [ newRun() ];
			saveRuneData();
			var response = clone(saved.runs);
			response.forEach(function(entry) {
				entry.tsExpireDelta = entry.expires - Date.now();
			});
			// A finished run is reported once, so the board can play its completion scene.
			saved.runs = [ currentRun() ];
			return { runs: response };
		}

		// ------------------------------------------------------------------
		// Rune Run: battles
		// ------------------------------------------------------------------

		var AFFIX_TYPES = {
				hearts: engine.EAffixType.HpBonus,
				damage: engine.EAffixType.DamageBonus,
				"bonus-criticalChance": engine.EAffixType.BonusCriticalHitChance,
				"crit-damage-bonus": engine.EAffixType.BonusCriticalHitDamage,
				"damage-reduction": engine.EAffixType.IncomingDamageReduction,
				"elemental-bonus": engine.EAffixType.ElementalDamageBonus
			},
			battle = null;

		function toAffix(id) {
			var affix = data("affix", id);
			if (!affix || !AFFIX_TYPES[affix.type]) return null;
			return {
				type: AFFIX_TYPES[affix.type],
				scope: engine.EAffixScope.Unit,
				amount: affix.amount
			};
		}

		function toSpell(slot) {
			var spell = data("spell", slot.ID),
				aoe = !!spell && spell.targetType === "aoe",
				// Same costs as the spell buttons: wand and relic spells cost one more.
				cost = (aoe ? 3 : 0) + (slot.type && slot.type !== load(78).a.Native ? 1 : 0);
			return {
				id: slot.ID,
				tier: spell && spell.tier || 1,
				element: spell ? spell.element : "",
				target: aoe ? engine.ESpellTarget.Team : engine.ESpellTarget.Unit,
				energyCost: cost,
				locked: !!slot.locked,
				unlockLevel: slot.unlockLevel,
				type: slot.type
			};
		}

		function baseUnit(fields) {
			return _.assign({
				accuracy: 1,
				criticalHitChance: rules.criticalChance,
				criticalHitBonusDamage: rules.criticalBonus,
				powerStat: 5,
				healthStat: 5,
				specialSpells: [],
				affixes: []
			}, fields);
		}

		// The battle screen can't load a wizard without a full name, which "Offline Mode" wizards lack.
		// It still shows the player's own name, so the fallback is never visible.
		function wizardAppearance(wizard) {
			var appearance = clone(wizard.appearance.getData()),
				names = _.groupBy(items.data.name, "data.type");
			[ "first", "middle", "last" ].forEach(function(part, type) {
				if (!appearance.name[part]) appearance.name[part] = names[type][0].ID;
			});
			return appearance;
		}

		function homeUnits(request) {
			var saved = runeData(),
				run = currentRun(),
				loadoutIndex = request.type === "guardian" || request.type === "pvp" ? request.loadoutIndex : run && run.loadoutIdx,
				loadout = saved.loadouts[loadoutIndex >= 0 ? loadoutIndex : 0],
				units = [],
				position = 0;
			player().kennel.petTeam.forEach(function(creature, slot) {
				if (!creature) return;
				var health = request.teamCurrentHP[position++];
				if (!(health > 0)) return;
				var runes = loadout.orbs.slice(slot * SLOTS_PER_UNIT, (slot + 1) * SLOTS_PER_UNIT),
					affixes = _.compact(runes.map(function(id) {
						return id > 0 ? toAffix(data("orb", id).affixIDs[0]) : null;
					})),
					isWizard = creature === player(),
					// Hearts runes add up instead of compounding, matching the health the client sends.
					hearts = 1 + _.sumBy(_.filter(affixes, { type: engine.EAffixType.HpBonus }), "amount"),
					maxHealth = Math.min(Math.round(creature.getMaxHearts() * hearts), 5e4);
				_.remove(affixes, { type: engine.EAffixType.HpBonus });
				if (isWizard && creature.getDamageBonus() > 1) affixes.push({
					type: engine.EAffixType.DamageBonus,
					scope: engine.EAffixScope.Unit,
					amount: creature.getDamageBonus() - 1
				});
				units.push(baseUnit({
					type: isWizard ? engine.EUnitType.Wizard : engine.EUnitType.Pet,
					appearance: isWizard ? { wizardAppearance: wizardAppearance(creature) } : { ID: creature.getID() },
					equipment: isWizard ? clone(creature.equipment.getData()) : null,
					nickname: isWizard ? null : creature.data.nickname,
					level: creature.getLevel(),
					element: creature.getElement(),
					powerStat: creature.getStatPower(),
					healthStat: creature.getStatHealth(),
					spells: creature.getCurrentBamSpells().map(toSpell),
					affixes: affixes,
					health: Math.min(health, maxHealth),
					maxHealth: maxHealth
				}));
			});
			return units;
		}

		function knownSpells(creature) {
			return _.reject(creature.getCurrentBamSpells().map(toSpell), "locked");
		}

		function petUnit(id, affixID, nickname, level) {
			var Pet = load(71).a,
				creature = new Pet(prodigy.game, { ID: id, level: level || player().getLevel() });
			return baseUnit({
				type: engine.EUnitType.Pet,
				appearance: { ID: id },
				nickname: nickname || null,
				level: creature.getLevel(),
				element: creature.getElement(),
				powerStat: creature.getStatPower(),
				healthStat: creature.getStatHealth(),
				spells: knownSpells(creature),
				affixes: _.compact([ toAffix(affixID) ])
			});
		}

		function guardianUnit(id) {
			var boss = data("boss", id);
			return baseUnit({
				type: engine.EUnitType.Boss,
				appearance: { ID: id },
				name: services.get(load(0).GameIdentifiers.LocalizationService).getText(boss.nameKey),
				level: player().getLevel(),
				element: boss.element,
				powerStat: boss.powerStat,
				healthStat: boss.healthStat,
				spells: boss.spells.map(function(spellID) { return toSpell({ ID: spellID }); }),
				specialSpells: (boss.specialSpells || []).map(function(special) {
					return { id: special.id, cooldown: special.cooldown, energyCost: data("spell", special.id).energyCost };
				}),
				affixes: _.compact(boss.affixIDs.map(toAffix)),
				xpReward: boss.starReward
			});
		}

		function rollLoot(tableID) {
			return new shared.ItemTable([ data("itemTable", tableID) ]).getUniqueItems(1, itemStorage);
		}

		function wizardUnit(wizard) {
			var Character = load(226).a,
				creature = new Character(prodigy.game);
			creature.init({
				appearance: wizard.appearance,
				equipment: wizard.equipment,
				data: { level: wizard.level }
			});
			return baseUnit({
				type: engine.EUnitType.Wizard,
				appearance: { wizardAppearance: clone(wizard.appearance) },
				equipment: clone(wizard.equipment),
				level: wizard.level,
				element: creature.getElement(),
				powerStat: creature.getStatPower(),
				healthStat: creature.getStatHealth(),
				spells: knownSpells(creature)
			});
		}

		function arenaTeam(wizard) {
			var units = [ wizardUnit(wizard) ].concat(wizard.pets.map(function(pet) {
				return petUnit(pet.ID, null, null, pet.level);
			}));
			units.forEach(function(unit, index) {
				unit.affixes = _.compact(wizard.loadout.orbs.slice(index * SLOTS_PER_UNIT, (index + 1) * SLOTS_PER_UNIT).map(function(id) {
					return id > 0 ? toAffix(data("orb", id).affixIDs[0]) : null;
				}));
			});
			return units;
		}

		// Enemy team, loot and AI skill for each kind of battle the client can request.
		function opponents(request) {
			if (request.type === "pvp") {
				var rival = arenaWizard(request.opponentId),
					league = divisionFor(arenaData().trophies.current).league,
					tier = data("generic", 13).tiers[runeData().egInfo.tier];
				return {
					units: arenaTeam(rival),
					loot: rollLoot(tier.lootTables[0]),
					backpack: rollLoot(_.find(data("generic", 13).opponentBackpacks, function(backpack) {
						return backpack.level <= rival.level;
					}).itemTableID),
					skill: OPPONENT_SKILL[league],
					missCooldown: data("generic", 11).spellMissCoolDown
				};
			}
			if (request.type === "guardian") {
				var guardianID = data("generic", 8).tiers[runeData().egInfo.tier].guardianId;
				return {
					units: [ guardianUnit(guardianID) ],
					loot: rollLoot(data("boss", guardianID).lootTableID),
					skill: SKILL.guardian,
					missCooldown: data("boss", guardianID).missCooldown
				};
			}
			var missCooldown = data("generic", 8).tiers[runeData().egInfo.tier].missCooldown;
			if (request.type === "bounty-boss") {
				var run = currentRun(),
					bounty = run.bounties[run.bountyIdx];
				return {
					units: [ petUnit(bounty.petID, bounty.affixID, bounty.name) ],
					loot: clone(bounty.bountyLoot),
					skill: SKILL["bounty-boss"],
					missCooldown: missCooldown
				};
			}
			// The map builds its monsters from the same seed, so these match what the player saw.
			var encounter = new shared.EncounterGenerator(dataProvider, request.seed, request.difficulty, bountyElement());
			return {
				units: encounter.monsterIDs.map(function(id) { return petUnit(id, encounter.affixID); }),
				loot: encounter.loot,
				skill: SKILL[request.difficulty] || SKILL.medium,
				missCooldown: missCooldown
			};
		}

		function bountyElement() {
			var run = currentRun(),
				bounty = run && run.bounties[run.bountyIdx];
			return bounty ? data("pet", bounty.petID).element : undefined;
		}

		function createBattle(request) {
			var constants = data("generic", 5),
				mode = new engine.StandardBattleMode(constants, engine.createDefaultBattleCalculationsConfig(), engine.createDefaultBattleConfigurations()),
				enemy = opponents(request),
				home = { energy: Math.max(1, player().getEnergy()), units: homeUnits(request) },
				away = { energy: 1, units: enemy.units },
				missRange = rules.missDifficultyRange;
			away.units.forEach(function(unit) {
				unit.accuracy = 1 - missRange[0] - (missRange[1] - missRange[0]) * enemy.skill / 10;
			});
			mode.initializeTeams(home, away);
			mode.homeTeam.getMembers().forEach(function(unit, index) {
				unit.getStat(engine.EUnitStatFilter.Unit, engine.EUnitStat.BaseHP).setBaseValue(home.units[index].maxHealth);
				unit.reapplyAffixes();
				unit.health.setHealth(home.units[index].health);
			});
			mode.awayTeam.getMembers().forEach(function(unit, index) {
				var schema = away.units[index],
					hp = unit.getStat(engine.EUnitStatFilter.Unit, engine.EUnitStat.BaseHP);
				hp.setValue(Math.round(hp.getValue()));
				unit.health.healToFull();
				schema.health = schema.maxHealth = unit.health.maximum;
			});
			(enemy.backpack || []).forEach(function(loot) {
				var item = loot.type === "item" && data("item", loot.ID);
				if (item && (item.healAmount || item.affix)) mode.awayTeam.addConsumable({ ID: loot.ID, data: item });
			});
			mode.setHomeTeamController(new engine.TeamControllerBase());
			mode.setAwayTeamController(new engine.StandardAITeamController({
				difficulty: enemy.skill,
				spellMissCoolDown: enemy.missCooldown || 0
			}));
			battle = {
				id: _.uniqueId("offline-"),
				type: request.type,
				mode: mode,
				loot: enemy.loot,
				opponentID: request.opponentId,
				side: engine.EBattleTeam.Home,
				actions: [],
				hits: []
			};
			record(engine.EBattleTeam.Home, mode.homeTeam);
			record(engine.EBattleTeam.Away, mode.awayTeam);
			return { id: battle.id, status: "in-progress", homeState: home, awayState: away, constants: constants };
		}

		// The client replays a list of actions, so write down everything the engine does to a team.
		function record(side, team) {
			var members = team.getMembers(),
				current = battle;

			function add(type, id, targetData) {
				current.actions.push({ team: current.side, type: type, id: id, targetData: targetData });
			}

			function healed(unit, delta) {
				// Whole hearts only, so the client and the engine agree on who is defeated.
				if (!unit.isDefeated()) unit.health.setHealth(Math.max(1, Math.floor(unit.health.current)));
				return {
					targetUnit: members.indexOf(unit),
					deltaHealth: Math.round(delta),
					finalHealth: unit.health.current,
					maxHealth: Math.round(unit.health.maximum)
				};
			}

			members.forEach(function(unit, index) {
				unit.onDamageReceived.add(function(instance) {
					var missed = instance.isDamageInformationFlagSet(engine.EDamageInformation.Missed);
					current.hits.push({
						targetUnit: index,
						deltaHealth: missed ? 0 : instance.getRoundedDamage(),
						finalHealth: Math.max(0, Math.round(unit.health.current)),
						effect: instance.getDamageInformation(),
						nFactor: 1
					});
				});
			});
			team.onActiveMemberChanged.add(function(changed, source, unit) {
				add("switchActiveUnit", undefined, [ { targetTeam: side, index: members.indexOf(unit) } ]);
			});
			team.onSpellLocked.add(function(locked, unlocked) {
				add("castSpellLock", engine.ESpecialSpells.SpellLock, _.compact([ unlocked, locked ]).map(function(spell) {
					return { targetTeam: side, targetUnit: spell.unitIndex, spellID: spell.spellID, locked: spell === locked };
				}));
			});
			team.onConsumableUsed.add(function(id, unit, delta) {
				var last = _.last(current.actions);
				// Food for the whole team is reported one wizard or pet at a time.
				if (last && last.type === "useConsumable" && last.id === id) last.targetData.push(healed(unit, delta));
				else add("useConsumable", id, [ healed(unit, delta) ]);
			});
			team.onPotionUsed.add(function(potion) {
				var unit = team.getActiveMember();
				add("useConsumable", potion.ID, [ healed(unit, potion.healthDelta[members.indexOf(unit)]) ]);
			});
		}

		function finishSpell(type, id) {
			var action = { team: battle.side, type: type, id: id, targetData: battle.hits };
			battle.hits = [];
			battle.actions.push(action);
			return action;
		}

		function changeEnergy(side, team, delta) {
			team.energy.applyEnergyDelta(delta);
			reportEnergy(side, team, delta);
		}

		function reportEnergy(side, team, delta) {
			battle.actions.push({
				team: side,
				type: "modifyEnergy",
				targetData: [ { deltaEnergy: delta, finalEnergy: team.energy.current } ]
			});
		}

		function playerSpell(type, caster, input) {
			var foes = battle.mode.awayTeam,
				spell = _.find(caster.getSpells(), function(known) { return known.getId() === input.id; }) ||
					new engine.UnitSpell(toSpell({ ID: input.id }), caster),
				targets = spell.getSpellTargets(foes),
				damage = battle.mode.battleCalculations.getSpellDamage(caster, spell);
			engine.DamageInstanceBuilder.buildMultiTargetDamageInstance(damage, spell, targets, battle.mode.globalDamageModifiers).forEach(function(instance, index) {
				var bonus = rules.nFactorMap[input.nFactor] || 0;
				instance.applyDamageInstanceModification({ damageDelta: instance.getDamage() * bonus });
				if (!input.questionCorrect) instance.setDamageInformationFlag(engine.EDamageInformation.Missed);
				targets[index].applyDamageInstance(instance);
				_.last(battle.hits).nFactor = input.nFactor;
			});
			return finishSpell(type, input.id);
		}

		function enemyTurn() {
			var team = battle.mode.awayTeam,
				controller = battle.mode.awayTeamController,
				queue = new engine.BattleActionQueue(),
				before = team.energy.current,
				finish = function(caster, spell) { finishSpell("castSpell", spell.getId()); };
			battle.side = engine.EBattleTeam.Away;
			team.decrementCooldowns();
			controller.onSpellCast.add(finish);
			controller.chooseActions(queue);
			queue.runAllActions();
			controller.onSpellCast.remove(finish);
			team.energy.applyEnergyDelta(battle.mode.energyPerTurn);
			reportEnergy(battle.side, team, team.energy.current - before);
		}

		function useConsumable(id) {
			var item = { ID: id, data: data("item", id) },
				Action = item.data.type === shared.EBattleConsumableType.Food ? engine.ConsumeFoodAction : engine.ConsumePotionAction;
			new Action(item, battle.mode.homeTeamController).run();
		}

		function epicCaster(petID) {
			return new engine.Unit(petUnit(petID), battle.mode.battleConstants, battle.mode.battleCalculations);
		}

		function doBattleAction(request) {
			var side = engine.EBattleTeam.Home,
				team = battle.mode.homeTeam,
				foes = battle.mode.awayTeam,
				input = request.data,
				actions = battle.actions = [],
				endsTurn = true;
			battle.side = side;
			switch (request.action) {
			  case "castSpell":
				playerSpell("castSpell", team.getActiveMember(), input);
				if (input.energy > 0) changeEnergy(side, team, -input.energy);
				break;

			  case "castEpicAttack":
				playerSpell("castEpicAttack", epicCaster(input.epicID), input).epicID = input.epicID;
				break;

			  case "switchActiveUnit":
				team.setActiveMember(team.getMembers()[input.index]);
				endsTurn = !input.defeated;
				break;

			  case "useConsumable":
				useConsumable(input.id);
				endsTurn = false;
			}
			if (endsTurn && !foes.isDefeated()) {
				enemyTurn();
				changeEnergy(side, team, 1);
			}
			var response = {
				id: battle.id,
				actionID: request.actionID,
				actions: actions,
				status: foes.isDefeated() ? "home-win" : team.isDefeated() ? "away-win" : "in-progress",
				lootSecure: [],
				lootUnSecure: []
			};
			if (battle.type === "pvp" && response.status !== "in-progress") recordArenaBattle(response.status === "home-win");
			if (response.status === "home-win") awardVictory(response);
			return response;
		}

		function awardVictory(response) {
			// Runes belong to the "server"; the client adds everything else to the backpack itself.
			var loot = _.partition(battle.loot, { type: "orb" });
			response.lootSecure = loot[0];
			response.lootUnSecure = loot[1];
			loot[0].forEach(function(rune) { addRune(rune.ID, rune.quantity); });
			if (battle.type === "bounty-boss") currentRun().status = "finished";
			if (battle.type === "guardian") {
				var info = runeData().egInfo;
				info.tier = Math.min(info.tier + 1, data("generic", 8).maxTier);
				// Unclaimed bounties were rolled for the previous tier.
				runeData().runs = [];
			}
			saveRuneData();
		}

		// ------------------------------------------------------------------
		// Rune Run: request routing
		// ------------------------------------------------------------------

		var routes = {
			"v1/initializeCharacter": runeData,
			getCharacter: runeData,
			listBountyRuns: listRuns,
			acceptBounty: function(request) {
				_.assign(currentRun(), {
					bountyIdx: request.bountyIdx,
					loadoutIdx: request.loadoutIdx,
					pets: request.pets,
					status: "accepted"
				});
				saveRuneData();
				return {};
			},
			abandonBounty: function() {
				_.assign(currentRun(), { bountyIdx: -1, loadoutIdx: -1, pets: [], status: "abandoned" });
				saveRuneData();
				return {};
			},
			updateLoadouts: function(request) {
				runeData().loadouts = clone(request.loadouts);
				saveRuneData();
				return {};
			},
			"v1/initOrbs": function(request) {
				request.orbs.forEach(function(rune) { addRune(rune.ID, rune.quantity); });
				return { inventory: runeData().inventory };
			},
			"v1/updateMembership": function() { return runeData().membership; },
			createBattle: createBattle,
			doBattleAction: doBattleAction,
			"v1/arena.getCurrentSeason": currentSeason,
			"v1/arena.getSeasonProgress": seasonProgress,
			"v1/arena.getLeaderboard": arenaLeaderboard,
			"v1/arena.getMatchedOpponents": matchedOpponents,
			"v1/arena.openChest": openChest
		};

		var localClient = {
			sendRequest: function(request) {
				var result, status = 200;
				try {
					result = routes[request.route](request.body);
				} catch (error) {
					console.error("Offline server: " + request.route + " failed", error);
					status = 500;
				}
				return Promise.resolve({
					wasSuccessful: function() { return status === 200; },
					getHttpStatusCode: function() { return status; },
					getData: function() { return result; }
				});
			}
		};

		// Newer looks for the stylist, from offline-looks.js.
		window.offlineLooks.forEach(function(look) {
			if (items.getItem(look.type, look.ID)) return;
			items.data[look.type].push(look);
			items.itemMap[look.type + "-" + look.ID] = look;
		});
		// The pictures for faces and hairstyles are in this folder instead of on Prodigy's server.
		window.offlineLooks.forEach(function(look) {
			if (look.metadata.type !== "sprite") return;
			var name = look.type + "-" + look.ID,
				assets = {},
				image = function(name) { return new URL("images/" + name + ".png", document.baseURI).href; };
			items.getItem(look.type, look.ID).metadata.fullURL = image(name);
			assets["icon-" + name] = { type: "sprite", fullURL: image("icon-" + name) };
			prodigy.assets.appendAssets(assets);
		});
		// These looks are stacked from Prodigy's own pieces and stay grey until the game colors them with
		// Prodigy's color table: 6 skin colors, then 44 hair colors, then 15 eye colors.
		var sheets = {}, skinColor = null, colors = null;
		var loadImage = function(name) {
			return new Promise(function(resolve, reject) {
				var picture = new Image();
				picture.onload = function() { resolve(picture); };
				picture.onerror = function() { reject(new Error("Could not load " + name)); };
				picture.src = new URL("images/" + name + ".png", document.baseURI).href;
			});
		};
		var readPixels = function(picture, y, height) {
			var canvas = document.createElement("canvas");
			canvas.width = picture.width;
			canvas.height = height;
			canvas.getContext("2d").drawImage(picture, 0, -y);
			return canvas;
		};
		var tint = function(canvas, row) {
			var context = canvas.getContext("2d"),
				pixels = context.getImageData(0, 0, canvas.width, canvas.height);
			for (var i = 0; i < pixels.data.length; i += 4) {
				var from = (row * 128 + (pixels.data[i] >> 1)) * 4;
				for (var c = 0; c < 3; c++) pixels.data[i + c] = colors[from + c];
			}
			context.putImageData(pixels, 0, 0);
			return canvas;
		};
		var paintLook = function(key, colorData) {
			var picture = sheets[key];
			if (key.indexOf("player-hair-") === 0) return tint(readPixels(picture, 0, picture.height), 5 + colorData[0].color);
			var half = picture.height / 2,
				canvas = tint(readPixels(picture, half, half), 49 + colorData[1].color),
				skin = skinColor || prodigy.gameContainer.get("76b-6ae2").player.appearance.getSkinColor();
			canvas.getContext("2d").drawImage(tint(readPixels(picture, 0, half), skin === 14 ? 5 : skin - 1), 0, 0);
			return canvas;
		};
		var sheetsLoaded = Promise.all([ loadImage("look-colors").then(function(picture) {
			colors = readPixels(picture, 0, picture.height).getContext("2d").getImageData(0, 0, picture.width, picture.height).data;
		}) ].concat(window.offlineLooks.filter(function(look) { return look.metadata.parts; }).map(function(look) {
			return loadImage("parts-" + look.type + "-" + look.ID).then(function(picture) {
				sheets["player-" + look.type + "-" + look.ID] = picture;
			});
		})));
		var colorizer = prodigy.colorReplaceController,
			colorize = colorizer.getColorReplacedSprite;
		colorizer.getColorReplacedSprite = function(key, colorData, callback) {
			var self = this, args = arguments;
			if (key === "player-head-1") skinColor = colorData[0].color;
			var match = /^player-(face|hair)-(\d+)$/.exec(key),
				look = match && items.getItem(match[1], Number(match[2]));
			if (!look || !look.metadata.parts) return colorize.apply(self, args);
			var skin = skinColor;
			sheetsLoaded.then(function() {
				skinColor = skin;
				var sprite = prodigy.create.sprite(0, 0);
				// The pieces have two pixels for each pixel of the old art.
				sprite.texture = new PIXI.Texture(new PIXI.BaseTexture(paintLook(key, colorData), {
					resolution: 2, scaleMode: PIXI.SCALE_MODES.LINEAR
				}));
				Object.defineProperty(sprite, "smoothed", { get: function() { return true; }, set: function() {} });
				callback(sprite);
			}, function(error) {
				console.error(error);
				colorize.apply(self, args);
			});
		};
		// The stylist and house shops in 4-10-0 charge the price from the item instead of the shop's.
		[ "hair", "hairColor", "eyeColor", "skinColor", "gender", "face", "dormbg" ].forEach(function(type) {
			items.data[type].forEach(function(look) {
				look.data.price = 0;
				if (!look.data.name) look.data.name = window.offlineHairNames[look.ID] || "Classic Style " + look.ID;
			});
		});

		// Shops, stocked from offline-shops.js.
		services.get("42f-86bc").dataProvider = {
			getStore: function(id) {
				var shop = window.offlineShops[id];
				return Promise.resolve([ null, shop ? {
					version: 1,
					name: shop.name,
					currencyID: shop.currency,
					currencyType: "currency",
					merchantAvatar: {
						tag: shop.avatar[0],
						frame: shop.avatar[1],
						position: { x: shop.avatar[2], y: shop.avatar[3] },
						scale: { x: shop.avatar[4], y: shop.avatar[4] }
					},
					pages: shop.pages.map(function(page, index) {
						return {
							btn: { icon: { type: page.icon[0], ID: page.icon[1] }, top: "", bot: page.label },
							isDefault: index === 0,
							items: page.items.filter(function(item) { return items.getItem(item[0], item[1]); }).map(function(item) {
								return { type: item[0], ID: item[1], cost: [ { type: "currency", ID: shop.currency, N: item[2] } ] };
							})
						};
					})
				} : null ]);
			}
		};

		// A shop with items that cost nothing is rejected as invalid, so everything becomes free after that check.
		var shops = services.get("42f-86bc"),
			getStore = shops.getStore;
		shops.getStore = function() {
			return getStore.apply(shops, arguments).then(function(result) {
				if (result[1]) result[1].getPages().forEach(function(page) {
					page.getStoreItems().forEach(function(item) {
						item.getCost()[0].setAmount(0);
					});
				});
				return result;
			});
		};

		// Paying 0 of a currency would otherwise use up the last one you have.
		var backpack = Object.getPrototypeOf(player().backpack),
			consume = backpack.consume;
		backpack.consume = function(type, id, amount) {
			if (amount !== 0) return consume.apply(this, arguments);
		};

		// Every service that talked to the "cortex" server: character, bounties, loadouts, runes, battles.
		[ "489-fa20", "eb1-a8c7", "ca5-45fb", "560-b335", "849-01aa", "ec7-0306", "a9b-f09b", "33b-7ed2", "523-5b1c" ].forEach(function(id) {
			var service = services.get(id);
			service._httpClient = localClient;
			service.createRequest = function(method, route, body) {
				var request = {
					route: route,
					body: body,
					addResponseInterceptor: function() { return request; }
				};
				return request;
			};
		});

		// Always read the live save, so loading another character switches its runes too.
		Object.defineProperty(services.get("e98-f6ad"), "_data", { get: runeData, set: _.noop });

		// ------------------------------------------------------------------
		// Arena: season and trophies
		// ------------------------------------------------------------------

		function arenaData() {
			var saved = player().state.get(ARENA_STATE);
			// "offlineArena" is also used by 3-18-5 saves, with different contents.
			if (!saved || !saved.trophies) {
				saved = {
					ends: Date.now() + SEASON_DAYS * DAY_MS,
					trophies: { current: 0, highscore: 0, newlyEarned: { fromVictory: 0, fromDefeat: 0 } },
					wins: 0,
					losses: 0,
					rewardsReceived: rewards().map(_.constant(0))
				};
				player().state.set(ARENA_STATE, saved);
			}
			// Trophies and prizes are kept; an ended season just starts another round.
			if (saved.ends <= Date.now()) saved.ends = Date.now() + SEASON_DAYS * DAY_MS;
			return saved;
		}

		function saveArenaData() {
			player().state.set(ARENA_STATE, arenaData());
		}

		// Each division has a prize chest, and members get a rune chest halfway to the next one.
		// The first chest of a league marks the start of its road on the Season Progress screen.
		function rewards() {
			var list = [];
			SEASON.concat({ trophies: TOP_CHEST.trophies, league: "gold", prize: TOP_CHEST.prize }).forEach(function(step, index, all) {
				list.push({ requiredTrophies: step.trophies, chestType: CHEST[step.league], prize: step.prize, league: step.league });
				if (all[index + 1]) list.push({
					requiredTrophies: Math.round((step.trophies + all[index + 1].trophies) / 2),
					chestType: CHEST.member,
					league: step.league
				});
			});
			return list;
		}

		function currentSeason() {
			var saved = arenaData();
			return {
				seasonID: SEASON_NUMBER,
				seasonNumber: SEASON_NUMBER,
				seasonName: "Arc of Light",
				startTime: saved.ends - SEASON_DAYS * DAY_MS,
				endTime: saved.ends,
				timeRemaining: saved.ends - Date.now(),
				timeRemainingMS: saved.ends - Date.now(),
				tournamentMaxPoints: TOP_CHEST.trophies,
				leagueDropThreshold: 100,
				leagues: _.map(_.groupBy(SEASON, "league"), function(steps, league) {
					return {
						id: league,
						name: _.capitalize(league),
						divisions: steps.map(function(step) {
							return { id: step.division, name: step.name, requiredTrophies: step.trophies };
						})
					};
				}),
				progressRewards: rewards().map(function(reward) {
					return { requiredTrophies: reward.requiredTrophies, chestType: reward.chestType };
				}),
				seasonAssets: [
					{ name: "lobby-trophies", id: "singleImage-361" },
					{ name: "outside-trophies", id: "singleImage-363" }
				]
			};
		}

		function divisionFor(trophies) {
			return _.findLast(SEASON, function(step) { return step.trophies <= trophies; });
		}

		function seasonProgress() {
			var saved = arenaData();
			return {
				userID: player().userID,
				seasonID: SEASON_NUMBER,
				trophies: clone(saved.trophies),
				wins: saved.wins,
				losses: saved.losses,
				rewardsReceived: clone(saved.rewardsReceived)
			};
		}

		function recordArenaBattle(won) {
			var saved = arenaData(),
				trophies = saved.trophies,
				rival = arenaWizard(battle.opponentID);
			trophies.current = _.clamp(trophies.current + (won ? rival.rewardTrophies : -rival.lossTrophies), 0, TOP_CHEST.trophies);
			trophies.highscore = Math.max(trophies.highscore, trophies.current);
			if (won) saved.wins++;
			else saved.losses++;
			saveArenaData();
		}

		function openChest(request) {
			var saved = arenaData(),
				reward = rewards()[request.chestIndex],
				loot = [];
			if (saved.rewardsReceived[request.chestIndex] || saved.trophies.highscore < reward.requiredTrophies) throw new Error("Chest is not available");
			if (reward.chestType !== CHEST.member) {
				loot = rollLoot({ bronze: 28, silver: 29, gold: 30 }[reward.league]);
				if (reward.prize) loot.push({ type: reward.prize.type, ID: reward.prize.ID, quantity: 1 });
			} else loot = rollLoot(32 + Math.min(runeData().egInfo.tier, 6));
			loot.forEach(function(item) {
				if (item.type === "orb") addRune(item.ID, item.quantity);
			});
			saved.rewardsReceived[request.chestIndex] = 1;
			saveArenaData();
			return { rewards: [ loot ], rewardsReceived: clone(saved.rewardsReceived) };
		}

		// ------------------------------------------------------------------
		// Arena: computer-controlled wizards
		// ------------------------------------------------------------------

		function pick(random, list) {
			return list[random.getInteger(list.length)];
		}

		// The wizard is worked out from its ID, so the same ID always looks the same.
		function arenaWizard(id) {
			var seed = Number(id) - BOT_ID,
				random = shared.RandomNumberGenerator.createSeeded(seed),
				ranked = seed <= LEADERBOARD_SIZE,
				own = arenaData().trophies.current,
				level = ranked ? 100 - seed : _.clamp(player().getLevel() - 2 + random.getInteger(5), 1, 100),
				trophies = ranked ? Math.round(TOP_CHEST.trophies * Math.pow(.93, seed - 1)) : Math.max(0, own - 40 + random.getInteger(100)),
				gender = random.getInteger(2) ? "male" : "female",
				names = _.groupBy(items.data.name, "data.type"),
				gear = function(type) {
					return pick(random, items.data[type].filter(function(item) {
						return !item.data.lockLevel || item.data.lockLevel <= level;
					})).ID;
				},
				runeTier = ranked ? 6 : _.clamp(runeData().egInfo.tier, 1, 6),
				runes = items.data.orb.filter(function(rune) { return rune.data.tier === runeTier; }),
				runeCount = { bronze: 0, silver: 1, gold: 2 }[divisionFor(trophies).league];
			return {
				userID: Number(id),
				level: level,
				trophies: trophies,
				rewardTrophies: TROPHIES.win,
				lossTrophies: TROPHIES.loss,
				appearance: {
					name: { first: pick(random, names[0]).ID, middle: pick(random, names[1]).ID, last: pick(random, names[2]).ID, nick: null },
					face: pick(random, items.data.face).ID,
					hair: {
						style: pick(random, items.data.hair.filter(function(hair) { return hair.gender === (gender === "male" ? 2 : 1); })).ID,
						color: pick(random, items.data.hairColor).ID
					},
					gender: gender,
					skinColor: pick(random, items.data.skinColor).ID,
					eyeColor: pick(random, items.data.eyeColor).ID
				},
				equipment: { hat: gear("hat"), outfit: gear("outfit"), boots: gear("boots"), weapon: gear("weapon") },
				pets: _.times(2, function(slot) {
					return {
						ID: pick(random, data("generic", 4).monsterPoolPetIDs),
						level: level,
						stars: load(74).a.starsToLevel(level),
						levelCaught: level,
						team: slot + 1
					};
				}),
				loadout: {
					orbs: _.times(3 * SLOTS_PER_UNIT, function(slot) {
						return slot % SLOTS_PER_UNIT < runeCount ? pick(random, runes).ID : 0;
					})
				}
			};
		}

		function seasonEntry(wizard, rank) {
			return {
				userID: wizard.userID,
				currentTrophies: wizard.trophies,
				rank: rank,
				wins: Math.round(wizard.trophies / 20),
				losses: Math.round(wizard.trophies / 45),
				rewardTrophies: wizard.rewardTrophies,
				lossTrophies: wizard.lossTrophies,
				loadout: wizard.loadout
			};
		}

		function matchedOpponents(request) {
			return {
				seasonID: SEASON_NUMBER,
				opponents: _.times(request.amountRequested, function() {
					return seasonEntry(arenaWizard(BOT_ID + _.random(1000, 9999999)));
				})
			};
		}

		function arenaLeaderboard() {
			var saved = arenaData(),
				entries = _.times(LEADERBOARD_SIZE, function(index) { return seasonEntry(arenaWizard(BOT_ID + index + 1)); });
			entries.push({
				userID: player().userID,
				currentTrophies: saved.trophies.current,
				wins: saved.wins,
				losses: saved.losses,
				rewardTrophies: 0,
				lossTrophies: 0,
				loadout: runeData().loadouts[0]
			});
			entries = _.orderBy(entries, "currentTrophies", "desc");
			entries.forEach(function(entry, index) { entry.rank = index + 1; });
			var own = _.findIndex(entries, { userID: player().userID });
			return {
				seasonID: SEASON_NUMBER,
				leaders: entries.slice(0, 10),
				peers: entries.slice(Math.max(10, own - 2), Math.max(own + 3, 10))
			};
		}

		var network = services.get("19f-5de1");
		network.getCharData = function(ids, fields, success) {
			var self = player(),
				result = {};
			String(ids).split(",").forEach(function(id) {
				if (Number(id) === self.userID) result[id] = {
					appearance: self.appearance.getData(),
					equipment: self.equipment.getData(),
					pets: self.kennel.data,
					isMember: true,
					data: { level: self.getLevel(), team: self.data.team }
				};
				else if (Number(id) > BOT_ID) {
					var wizard = arenaWizard(id);
					result[id] = {
						appearance: wizard.appearance,
						equipment: wizard.equipment,
						pets: wizard.pets,
						isMember: true,
						data: { level: wizard.level, team: 0 }
					};
				}
			});
			success(result);
			return Promise.resolve();
		};
	};
})();
