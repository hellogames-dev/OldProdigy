/*
 * Draws the looks that come from the newest Prodigy (the ones with "parts" in offline-looks.js).
 *
 * That game keeps a face as separate grey pieces, colors them with a color table and moves them with its wizard
 * rig. This does the same: the pieces are in images/parts-*.png, the color table is images/look-colors.png and the
 * animations are in offline-faces.js. It also makes the game draw at a higher resolution on bigger screens.
 */

// The game measures its texts and then puts them in place. It expects them to have one pixel per game pixel, so they
// must not follow the higher resolution that is used below, or they end up beside where they belong.
if (window.PIXI) {
	Object.defineProperty(PIXI.Text.prototype, "_autoResolution", { get: function() { return false; }, set: function() {} });
} else {
	var setTextStyle = Phaser.Text.prototype.setStyle;
	Phaser.Text.prototype.setStyle = function() {
		this._res = 1;
		return setTextStyle.apply(this, arguments);
	};
}

window.installOfflineArt = function(options) {
	var prodigy = options.prodigy,
		items = options.items,
		faces = window.offlineFaces,
		legacy = options.legacy,
		game = prodigy.game,
		pictures = {}, colors = null, skinColor = null, live = [],
		MAX_LIVE = 12;

	function isNewLook(key) {
		var match = /^player-(face|hair)-(\d+)/.exec(key || ""),
			look = match && items.getItem(match[1], Number(match[2]));
		return !!look && !!look.metadata.parts;
	}

	// ---- Sharpness ----
	// The game always draws 1280x720. On a screen with more pixels than that, draw twice as many.
	function wantedResolution() {
		var width = game.canvas ? game.canvas.clientWidth : 0;
		return width * (window.devicePixelRatio || 1) > 1280 * 1.15 ? 2 : 1;
	}
	function updateResolution() {
		var renderer = game.renderer,
			resolution = wantedResolution();
		if (!renderer || !renderer.gl || renderer.resolution === resolution) return;
		renderer.resolution = resolution;
		if (!legacy) PIXI.settings.FILTER_RESOLUTION = resolution;
		// Resizing also sets the size on the page to 1280x720, which would undo that the game fills the window.
		var style = game.canvas.style, width = style.width, height = style.height;
		renderer.resize(game.width, game.height);
		style.width = width;
		style.height = height;
	}
	setInterval(updateResolution, 500);

	// Heads in the world are flattened to a picture with one pixel per old pixel. Leave the new looks out of that.
	var cacheAsBitmap = options.utils.cacheAsBitmap;
	function hasNewLook(object) {
		return !!object && (object.offlineArt || (object.children || []).some(hasNewLook));
	}
	options.utils.cacheAsBitmap = function(object) {
		if (hasNewLook(object)) object.cacheAsBitmap = false;
		else cacheAsBitmap.apply(this, arguments);
	};

	// ---- Pictures ----
	function loadPicture(name) {
		return new Promise(function(resolve, reject) {
			var picture = new Image();
			picture.onload = function() { resolve(picture); };
			picture.onerror = function() { reject(new Error("Could not load " + name)); };
			picture.src = new URL("images/" + name + ".png?v=2", document.baseURI).href;
		});
	}
	function makeCanvas(width, height) {
		var canvas = document.createElement("canvas");
		canvas.width = width;
		canvas.height = height;
		return canvas;
	}
	function pixelsOf(picture) {
		var canvas = makeCanvas(picture.width, picture.height),
			context = canvas.getContext("2d");
		context.drawImage(picture, 0, 0);
		return context.getImageData(0, 0, canvas.width, canvas.height);
	}
	// The table has 6 skin colors, then 44 hair colors, then 15 eye colors.
	function tint(pixels, rowAt) {
		var data = pixels.data;
		for (var i = 0; i < data.length; i += 4) {
			if (!data[i + 3]) continue;
			var from = (rowAt((i >> 2) % pixels.width) * 128 + (data[i] >> 1)) * 4;
			data[i] = colors[from];
			data[i + 1] = colors[from + 1];
			data[i + 2] = colors[from + 2];
		}
		var canvas = makeCanvas(pixels.width, pixels.height);
		canvas.getContext("2d").putImageData(pixels, 0, 0);
		return canvas;
	}
	var ready = Promise.all([ loadPicture("look-colors").then(function(picture) {
		colors = pixelsOf(picture).data;
	}) ].concat(window.offlineLooks.filter(function(look) { return look.metadata.parts; }).map(function(look) {
		return loadPicture("parts-" + look.type + "-" + look.ID).then(function(picture) {
			pictures[look.type + "-" + look.ID] = picture;
		});
	})));
	ready.catch(function(error) { console.error("Newer looks are not available", error); });

	// Coloring takes a moment, so keep what was colored last.
	var colored = {}, coloredNames = [];
	function keepColored(name, make) {
		if (!colored[name]) {
			colored[name] = make();
			coloredNames.push(name);
			if (coloredNames.length > 24) delete colored[coloredNames.shift()];
		}
		return colored[name];
	}

	function paintHair(id, color) {
		var hair = keepColored("hair-" + id + "-" + color, function() {
			return tint(pixelsOf(pictures["hair-" + id]), function() { return 5 + color; });
		});
		if (wantedResolution() > 1) return hair;
		var small = makeCanvas(hair.width / 2, hair.height / 2);
		small.getContext("2d").drawImage(hair, 0, 0, small.width, small.height);
		return small;
	}

	// ---- Faces ----
	// Creates a face of 48x32 old pixels, with room around it for the pieces to move.
	function Face(id, skin, eyes, margin) {
		var rects = faces.rects[id],
			eyeRects = faces.eyes.map(function(piece) { return rects[piece]; });
		this.id = id;
		this.rects = rects;
		this.margin = margin;
		this.scale = wantedResolution() > 1 ? 4 : 2;
		this.sheet = keepColored("face-" + id + "-" + skin + "-" + eyes, function() {
			return tint(pixelsOf(pictures["face-" + id]), function(x) {
				return eyeRects.some(function(rect) { return x >= rect[0] && x < rect[0] + rect[2]; }) ? 49 + eyes : skin === 14 ? 5 : skin - 1;
			});
		});
		this.canvas = makeCanvas((48 + margin * 2) * this.scale, (32 + margin * 2) * this.scale);
		this.context = this.canvas.getContext("2d");
		this.context.imageSmoothingQuality = "high";
		this.shown = null;
		this.started = Date.now();
		this.state = "stand";
		this.draw();
	}
	Face.prototype.drawPiece = function(pose, piece) {
		var scale = this.scale, rect = this.rects[piece];
		this.context.setTransform(pose[1] * scale, pose[2] * scale, pose[3] * scale, pose[4] * scale,
			(pose[5] + this.margin) * scale, (pose[6] + this.margin) * scale);
		this.context.drawImage(this.sheet, rect[0], rect[1], rect[2], rect[3], -rect[2] / 2, -rect[3] / 2, rect[2], rect[3]);
	};
	// Returns whether the picture changed.
	Face.prototype.draw = function() {
		var animation = faces.animations[this.state],
			frame = Math.floor((Date.now() - this.started) / 1000 * faces.fps) % animation.length,
			poses = animation.tracks.map(function(track) { return track.frames.length > 1 ? track.frames[frame] : track.frames[0]; }),
			shown = this.state + poses.join();
		if (shown === this.shown) return false;
		this.shown = shown;
		this.context.setTransform(1, 0, 0, 1, 0, 0);
		this.context.clearRect(0, 0, this.canvas.width, this.canvas.height);
		for (var i = 0; i < poses.length; i++) {
			var pose = animation.tracks[i].poses[poses[i]];
			if (!pose) continue;
			var ink = faces.ink[pose[0]];
			if (ink !== undefined) {
				// The outline of an eye also hides the parts of the eye that are outside of it.
				this.context.globalCompositeOperation = "destination-out";
				this.drawPiece(pose, pose[0]);
				this.context.globalCompositeOperation = "source-over";
			}
			this.drawPiece(pose, ink === undefined ? pose[0] : ink);
		}
		return true;
	};
	Face.prototype.setState = function(state) {
		var name = { attackBig: "attack", moonwalk: "dance-moonwalk" }[state] || state || "stand";
		if (!faces.animations[name]) {
			// The old animations have other names, like walkmale.
			name = /^walk/i.test(name) ? "walk" : /^attack/i.test(name) ? "attack" : /moon/i.test(name) ? "dance-moonwalk" : /dab/i.test(name) ? "dance-dab" : /run/i.test(name) ? "dance-runningman" :
				/dance/i.test(name) ? "dance-dab" : "stand";
		}
		if (name === this.state) return;
		this.state = name;
		this.started = Date.now();
	};

	function Texture(face, width, height) {
		var base;
		if (!legacy) {
			base = new PIXI.BaseTexture(face.canvas || face, {
				resolution: (face.canvas || face).width / width, scaleMode: PIXI.SCALE_MODES.LINEAR, mipmap: PIXI.MIPMAP_MODES.ON
			});
			return new PIXI.Texture(base);
		}
		base = new PIXILegacy.BaseTexture(face.canvas || face, 0);
		base.width = width;
		base.height = height;
		Object.defineProperty(base, "scaleMode", { get: function() { return 0; }, set: function() {} });
		return new PIXILegacy.Texture(base);
	}
	function refresh(texture) {
		if (legacy) texture.baseTexture.dirty();
		else texture.baseTexture.update();
	}
	function keepAlive(entry) {
		live.push(entry);
		if (live.length > MAX_LIVE) live.shift();
	}
	setInterval(function() {
		if (document.hidden) return;
		live = live.filter(function(entry) {
			var sprite = entry.sprite, wizard = sprite && sprite.parent;
			if (sprite) {
				if (!sprite.parent && entry.placed || sprite._destroyed || !sprite.texture) return false;
				entry.placed = !!sprite.parent;
				while (wizard && wizard.animState === undefined) wizard = wizard.parent;
				if (wizard) entry.face.setState(wizard.animState);
			} else entry.face.setState(islandState);
			if (entry.face.draw()) refresh(entry.texture);
			return true;
		});
	}, 1000 / faces.fps);

	function getSkin() {
		return skinColor || options.getPlayer().appearance.getSkinColor();
	}
	function smoothSprite(sprite) {
		sprite.offlineArt = true;
		Object.defineProperty(sprite, "smoothed", { get: function() { return true; }, set: function() {}, configurable: true });
	}
	// Gives a sprite its look. The wizard sets the anchor of the sprite in finish.
	function dressSprite(sprite, type, id, color, finish) {
		smoothSprite(sprite);
		if (type === "hair") {
			var hair = paintHair(id, color);
			setTexture(sprite, Texture(hair, 112, 112));
			return finish(sprite);
		}
		var face = new Face(id, getSkin(), color, 0),
			texture = Texture(face, 48, 32);
		setTexture(sprite, texture);
		finish(sprite);
		if (sprite.anchor.x || sprite.anchor.y) {
			face = new Face(id, getSkin(), color, 12);
			texture = Texture(face, 72, 56);
			setTexture(sprite, texture);
			sprite.anchor.set((sprite.anchor.x * 48 + 12) / 72, (sprite.anchor.y * 32 + 12) / 56);
			keepAlive({ face: face, texture: texture, sprite: sprite });
		} else keepAlive({ face: face, texture: texture });
	}
	function setTexture(sprite, texture) {
		if (legacy) sprite.setTexture(texture);
		else sprite.texture = texture;
	}

	// The wizard on Harmony Island is built another way. It has no state, but its animator knows what it does.
	var islandState = "stand",
		playAnimation = options.animator.playAnimation;
	options.animator.playAnimation = function(name) {
		if (typeof name === "string") islandState = name === "idle" ? "stand" : name;
		return playAnimation.apply(this, arguments);
	};

	// ---- Hooks ----
	var colorizer = prodigy.colorReplaceController,
		method = legacy ? "checkColorAsset" : "getColorReplacedSprite",
		original = colorizer[method];
	colorizer[method] = function(key, colorData, callback) {
		var self = this, args = arguments;
		if (key === "player-head-1") skinColor = colorData[0].color;
		if (!isNewLook(key)) return original.apply(self, args);
		var skin = skinColor, match = /^player-(face|hair)-(\d+)$/.exec(key),
			color = colorData[colorData.length - 1].color;
		ready.then(function() {
			skinColor = skin;
			if (!legacy) return dressSprite(prodigy.create.sprite(0, 0), match[1], match[2], color, callback);
			// This version makes the sprite itself, from the name of the picture, while in the callback.
			var name = self.generateAssetName(key, colorData), create = prodigy.create, makeSprite = create.sprite, sprite = null;
			if (!game.cache.checkImageKey(name)) game.cache.addImage(name, "", match[1] === "hair" ? makeCanvas(112, 112) : makeCanvas(48, 32));
			create.sprite = function(x, y, tag) {
				var made = makeSprite.apply(create, arguments);
				if (tag === name) {
					sprite = made;
					// Before the wizard is put together, so that it is not flattened.
					smoothSprite(made);
				}
				return made;
			};
			try {
				callback();
			} finally {
				delete create.sprite;
				if (create.sprite !== makeSprite) create.sprite = makeSprite;
			}
			if (sprite) dressSprite(sprite, match[1], match[2], color, function() {});
		}).catch(function(error) {
			console.error("Could not draw " + key, error);
			original.apply(self, args);
		});
	};

	// 3-18-5 has a second kind of wizard, that colors its pictures with this.
	if (options.tinter) {
		var tintImage = options.tinter.tintImage;
		options.tinter.tintImage = function(source, name) {
			var self = this, args = arguments, match = /^player-(face|hair)-(\d+)$/.exec(source);
			if (!match || !isNewLook(source)) return tintImage.apply(self, args);
			ready.then(function() {
				var color = Number(name.split("-").pop()), hair = match[1] === "hair",
					art = hair ? paintHair(match[2], color) : new Face(match[2], options.getPlayer().appearance.getSkinColor(), color, 0),
					width = hair ? 112 : 48, height = hair ? 112 : 32,
					texture = Texture(art, width, height);
				self.assetLoader.appendAssetData(name, { type: "sprite" });
				if (game.cache.checkImageKey(name)) game.cache.removeImage(name, false);
				game.cache.addImage(name, "", art.canvas || art);
				var added = game.cache.getImage(name, true);
				added.base = texture.baseTexture;
				added.frame.resize(width, height);
				added.frameData.getFrame(0).resize(width, height);
				if (!hair) keepAlive({ face: art, texture: texture });
				self.OnImageTinted.dispatch(name);
			}).catch(function(error) {
				console.error("Could not draw " + name, error);
				tintImage.apply(self, args);
			});
		};
	}
	window.offlineArtFaces = function() { return live; };
};
