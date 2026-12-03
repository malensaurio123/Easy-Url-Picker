
// Module-local translations follow the active Foundry client language.
const EUP_TEXT_KEYS = Object.freeze({
  "The destination changed or is no longer editable. Import the image again.": "ManualDestinationChanged",
  "Image applied to the selected character.": "ManualDestinationApplied",
  "This skin has no valid image.": "ThisSkinHasNoValidImage",
  "Could not apply the skin.": "CouldNotApplyTheSkin",
  "Change token skin": "ChangeTokenSkin",
  "View token appearance": "ViewTokenAppearance",
  "Add a new skin": "AddANewSkin",
  "Open image viewer": "OpenImageViewer",
  "Configure active skin size and aura": "ConfigureActiveSkinSizeAndAura",
  "Token appearance": "TokenAppearance",
  "Base skin (Click to equip)": "BaseSkinClickToEquip",
  "Skin removed from the character sheet.": "SkinRemovedFromTheCharacterSheet",
  "Could not access the Foundry VTT FilePicker.": "CouldNotAccessTheFoundryVttFilepicker",
  "The selected image does not use an allowed path or URL.": "TheSelectedImageDoesNotUseAnAllowed",
  "This skin already exists.": "ThisSkinAlreadyExists",
  "New skin saved to the character sheet.": "NewSkinSavedToTheCharacterSheet",
  "Could not open the Foundry VTT image viewer.": "CouldNotOpenTheFoundryVttImageViewer",
  "Settings are saved on the character sheet and persist across scenes.": "SettingsAreSavedOnTheCharacterSheetAnd",
  "Proportional size (grid squares)": "ProportionalSizeGridSquares",
  "Adjustment relative to base size": "AdjustmentRelativeToBaseSize",
  "0 = original; +1 = one square on each side; -0.5 = half a square less in total width.": "0Original1OneSquareOnEachSide",
  "Aura settings": "AuraSettings",
  "Enable aura for this skin": "EnableAuraForThisSkin",
  "Radius (grid squares)": "RadiusGridSquares",
  "Fill color": "FillColor",
  "Border color": "BorderColor",
  "Base skin": "BaseSkin",
  "Alternative skin": "AlternativeSkin",
  "Save and Apply": "SaveAndApply",
  "Could not find the skin configuration form.": "CouldNotFindTheSkinConfigurationForm",
  "Cancel": "Cancel",
  "Skin settings saved to the character sheet.": "SkinSettingsSavedToTheCharacterSheet",
  "Please enter a valid image URL or path.": "PleaseEnterAValidImageUrlOrPath",
  "The image URL is too long.": "TheImageUrlIsTooLong",
  "Try a valid direct Discord CDN link, Wikimedia Commons or another CORS-enabled image host. Alternatively select Copied Image or Local File. Compatibility depends on the individual URL.": "TryAValidDirectDiscordCdnLinkWikimedia",
  "This image cannot be loaded as a Foundry token or skin (possibly CORS).": "ThisImageCannotBeLoadedAsAFoundry",
  "Open an editable actor, item or token image selector first.": "OpenAnEditableActorItemOrTokenImage",
  "Choose or paste a PNG, JPG or WebP image up to 10 MB.": "ChooseOrPasteAPngJpgOrWebp",
  "The copied image is not a valid PNG, JPG or WebP raster image.": "TheCopiedImageIsNotAValidPng",
  "Image dimensions are too large (maximum 16 megapixels and 8192 px per side).": "ImageDimensionsAreTooLargeMaximum16Megapixels",
  "Could not compress the image to 256 KiB.": "CouldNotCompressTheImageTo256Kib",
  "Could not validate the compressed WebP.": "CouldNotValidateTheCompressedWebp",
  "This document has reached its 4 MiB embedded-image budget. Use a smaller image or contact your GM.": "ThisDocumentHasReachedIts4MibEmbedded",
  "This document cannot store embedded images.": "ThisDocumentCannotStoreEmbeddedImages",
  "Embedded image data is missing.": "EmbeddedImageDataIsMissing",
  "You cannot save this image to another document.": "YouCannotSaveThisImageToAnotherDocument",
  "This document has reached its embedded-image budget.": "ThisDocumentHasReachedItsEmbeddedImageBudget",
  "Token skin": "TokenSkin",
  "Skin {index} (Click to equip | Right-click to remove)": "SkinIndexClickToEquip",
  "Configure Appearance and Aura": "ConfigureAppearanceAndAura",
  "Skin preview": "SkinPreview",
  "{width} × {height} grid squares": "WidthHeightGridSquares",
  "Transparency ({percent}%)": "TransparencyPercent",
  "Image source": "ImageSource",
  "Use URL": "UseUrl",
  "Copied Image": "CopiedImage",
  "Local File": "LocalFile",
  "Direct image URL": "DirectImageUrl",
  "Use a direct HTTP or HTTPS image link. Compatible URLs do not create image files or embedded image data.": "UseADirectHttpOrHttpsImageLink",
  "Copy the actual image (not its address) from a source you may use.": "CopyTheActualImageNotItsAddressFrom",
  "Paste an image here": "PasteAnImageHere",
  "Click here and press Ctrl+V / Cmd+V": "ClickHereAndPressCtrlVCmdV",
  "Select a PNG, JPG or WebP image from your computer.": "SelectAPngJpgOrWebpImageFrom",
  "Choose a local image file": "ChooseALocalImageFile",
  "Import file": "ImportFile",
  "Copied and local images are saved as compressed WebP in document flags only when you select Apply. No image files are uploaded.": "CopiedAndLocalImagesAreSavedAsCompressed",
  "Format as Circular Token": "FormatAsCircularToken",
  "RPG Themed Designs:": "RpgThemedDesigns",
  "Monocle / High Society Gold": "MonocleHighSocietyGold",
  "No Border": "NoBorder",
  "Iron Spikes / Thorns": "IronSpikesThorns",
  "Fire / Flaming Aura": "FireFlamingAura",
  "Vines & Druidic Leaves": "VinesDruidicLeaves",
  "Ice Crystal / Frost": "IceCrystalFrost",
  "Stone / Ancient Rocks": "StoneAncientRocks",
  "Bronze Rivets / Plates": "BronzeRivetsPlates",
  "Elven Filigree / Gold": "ElvenFiligreeGold",
  "Water / Fluid Waves": "WaterFluidWaves",
  "Simple Classic Border": "SimpleClassicBorder",
  "Double Astrological Ring": "DoubleAstrologicalRing",
  "Arcane Cogwheel": "ArcaneCogwheel",
  "Color Tone:": "ColorTone",
  "Thickness / Relief:": "ThicknessRelief",
  "Zoom / Scale:": "ZoomScale",
  "Center Position": "CenterPosition",
  "Click and drag preview to position image": "ClickAndDragPreviewToPositionImage",
  "Preview": "Preview",
  "Canvas and PIXI render in memory. Embedded images: maximum 1280 px / 256 KiB per image.": "CanvasAndPixiRenderInMemoryEmbeddedImages",
  "Clear preview": "ClearPreview",
  "Clear": "Clear",
  "Apply image": "ApplyImage",
  "Apply": "Apply",
  "Enter a valid direct HTTP or HTTPS image URL.": "EnterAValidDirectHttpOrHttpsImage",
  "Select a PNG, JPG or WebP image file first.": "SelectAPngJpgOrWebpImageFile",
  "No image pixels were pasted. Use Copy image, not Copy image address.": "NoImagePixelsWerePastedUseCopyImage",
  "Open an identified editable portrait, token or Multi-Side editor first.": "OpenAnIdentifiedEditablePortraitTokenOrMulti",
  "Compressing image in memory…": "CompressingImageInMemory",
  "Image ready in memory. Select Apply to save it inside the document.": "ImageReadyInMemorySelectApplyToSave",
  "Could not import the copied image.": "CouldNotImportTheCopiedImage",
  "NEW SKIN": "NewSkin",
  "TOKEN": "Token",
  "PORTRAIT": "Portrait",
  "Use original": "UseOriginal",
  "Unavailable": "Unavailable",
  "Could not load this image. ": "CouldNotLoadThisImage",
  "Dynamic editing is unavailable (usually CORS). Only the original HTML portrait may be used. ": "DynamicEditingIsUnavailableUsuallyCorsOnlyThe",
  "Could not load this image. Copy and paste it again or try another image. ": "CouldNotLoadThisImageCopyAndPaste",
  "Could not load this image. Copy and paste it again or try another image.": "CouldNotLoadThisImageCopyAndPaste2",
  "Choose an image first.": "ChooseAnImageFirst",
  "This image picker has no target field or callback.": "ThisImagePickerHasNoTargetFieldOr",
  "You do not have permission to edit this document.": "YouDoNotHavePermissionToEditThis",
  "Could not identify the editable actor for this skin.": "CouldNotIdentifyTheEditableActorForThis",
  "This picker does not identify a document for circular local images. Open the actor's token configuration or add a skin through Multi-Side, or turn off circular formatting.": "ThisPickerDoesNotIdentifyADocumentFor",
  "Could not load the image. Copy and paste a usable image.": "CouldNotLoadTheImageCopyAndPaste",
  "Could not apply the image.": "CouldNotApplyTheImage",
  "Welcome to Easy URL Image Picker": "WelcomeToEasyUrlImagePicker",
  "Version 1.2.0 · by Tostada-Chan": "Version120ByTostadaChan",
  "Create and personalize your characters and tokens directly in Foundry VTT.": "CreateAndPersonalizeYourCharactersAndTokensDirectly",
  "Choose an image source": "ChooseAnImageSource",
  "Use a direct image URL, paste a copied image with Ctrl+V or Cmd+V, or import a local PNG, JPG or WebP file. Customize portraits and circular tokens with 13 border options, colors, thickness, zoom and positioning.": "UseADirectImageUrlPasteACopied",
  "Multi-Side skins": "MultiSideSkins",
  "Switch outfits and forms with a smooth fade. Set individual token sizes and auras, and return to the original appearance at any time.": "SwitchOutfitsAndFormsWithASmoothFade",
  "Embedded images & dynamic rendering": "EmbeddedImagesDynamicRendering",
  "Compatible URLs need no extra storage. Copied and local images are saved as compressed WebP in document flags on Apply. Canvas and PIXI render in memory without uploading image files. Embedded images require the module on every client.": "CompatibleUrlsNeedNoExtraStorageCopiedAnd",
  "Thanks for using the module!": "ThanksForUsingTheModule",
  "GitHub & documentation": "GithubDocumentation",
  "Get started": "GetStarted"
});
function eupText(english, data) {
  const id = EUP_TEXT_KEYS[english];
  const key = id ? `EUP.${id}` : null;
  let result = english;
  if (key) {
    const localized = data ? game.i18n?.format?.(key,data) : game.i18n?.localize?.(key);
    if (typeof localized === "string" && localized !== key) result = localized;
  }
  if (data) result = result.replace(/\{([A-Za-z]+)\}/g,(all,name)=>Object.hasOwn(data,name)?String(data[name]):all);
  return result;
}
function eupLocalizeTree(root) {
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  while (walker.nextNode()) {
    const node=walker.currentNode, raw=node.nodeValue, text=raw.trim();
    if (Object.hasOwn(EUP_TEXT_KEYS,text)) node.nodeValue=raw.replace(text,eupText(text));
  }
  for (const element of root.querySelectorAll("[title], [placeholder], [aria-label], [alt]")) {
    for (const attr of ["title","placeholder","aria-label","alt"]) {
      const value=element.getAttribute(attr);
      if (value && Object.hasOwn(EUP_TEXT_KEYS,value)) element.setAttribute(attr,eupText(value));
    }
  }
}
function eupLocalizedMarkup(markup) {
  const template=document.createElement("template");
  template.innerHTML=markup; // Only static module-owned templates are passed here.
  eupLocalizeTree(template.content);
  return template.innerHTML;
}
/**
 * ============================================================
 * UTILIDADES DE SEGURIDAD Y COMPATIBILIDAD
 * ============================================================
 */
const EASY_URL_PICKER_FALLBACK_IMAGE = "icons/svg/mystery-man.svg";
const EASY_URL_PICKER_BORDER_STYLES = new Set([
  "monocle", "none", "spikes", "fire", "nature", "ice",
  "stone", "rivets", "elven", "water", "solid", "double", "cogwheel"
]);

function easyUrlPickerSafeImageSource(value) {
  if (typeof value !== "string") return "";
  const src = value.trim();
  if (!src || src.length > 4096) return "";
  if (/[\u0000-\u001F\u007F]/.test(src)) return "";
  if (/[<>"'`\\]/.test(src)) return "";

  // URLs remotas: solo HTTP/HTTPS.
  if (/^https?:\/\//i.test(src)) {
    try {
      const url = new URL(src);
      return (url.protocol === "http:" || url.protocol === "https:") ? src : "";
    } catch {
      return "";
    }
  }

  // Rutas locales de Foundry: permitirlas, pero rechazar otros esquemas
  // como javascript:, data:, file:, blob:, etc.
  if (src.startsWith("//") || /^[a-z][a-z0-9+.-]*:/i.test(src)) return "";
  return src;
}

function easyUrlPickerSafeColor(value, fallback = "#38bdf8") {
  const color = String(value ?? "").trim();
  if (/^#[0-9a-f]{6}$/i.test(color)) return color;
  if (/^#[0-9a-f]{3}$/i.test(color)) {
    return `#${color[1]}${color[1]}${color[2]}${color[2]}${color[3]}${color[3]}`;
  }
  return fallback;
}

function easyUrlPickerNumber(value, fallback, min = -Infinity, max = Infinity) {
  const n = Number(value);
  if (!Number.isFinite(n)) return fallback;
  return Math.min(max, Math.max(min, n));
}


// Cada imagen procesada tiene un identificador estable. No depende del nombre del PJ.
const EUP_ID = "easy-url-picker";
const EUP_BASE = "base";
const eupLocks = new Set();
// Foundry V12 utiliza Application/jQuery; V13+ puede utilizar ApplicationV2.
function eupIsV12() {
  const generation = Number(game.release?.generation ?? String(game.version ?? "").split(".")[0]);
  return generation === 12;
}
// En V12 las clases globales pueden existir como bindings léxicos, sin ser
// propiedades de globalThis. También recordamos la clase del selector nativo.
let eupObservedFilePicker = null;
function eupRememberFilePicker(app) {
  if (!eupIsV12() || !app) return;
  let proto = Object.getPrototypeOf(app);
  while (proto) {
    const cls = proto.constructor;
    if (typeof cls === "function" && cls.name === "FilePicker"
        && typeof cls.prototype.render === "function" && typeof cls.prototype.browse === "function") {
      eupObservedFilePicker = cls;
      return;
    }
    proto = Object.getPrototypeOf(proto);
  }
}
function eupFilePickerClass() {
  const modern = foundry.applications?.apps?.FilePicker;
  const classic = () => typeof FilePicker === "function" ? FilePicker : globalThis.FilePicker;
  const candidates = eupIsV12()
    ? [classic(), eupObservedFilePicker, modern?.implementation, modern]
    : [modern?.implementation, modern];
  // Evitar consultar globals obsoletos en versiones modernas si no hace falta.
  return candidates.find(cls => typeof cls === "function")
    || classic() || eupObservedFilePicker;
}
function eupClassicImagePopoutClass() {
  return typeof ImagePopout === "function" ? ImagePopout : globalThis.ImagePopout;
}
function eupNewId() { return foundry.utils.randomID(); }
function eupPathPart(value) {
  // Codificación sin colisiones por reemplazo de caracteres; también conserva mayúsculas.
  return Array.from(new TextEncoder().encode(String(value)), b => b.toString(16).padStart(2, "0")).join("");
}
function eupDefaultAura() {
  return { enabled: false, distance: 2, color: "#eab308", opacity: 0.25, borderColor: "#facc15" };
}
function eupBaseSize(doc) {
  const t = doc?.prototypeToken ?? doc;
  return { width: easyUrlPickerNumber(t?.width, 1, 0.5, 100), height: easyUrlPickerNumber(t?.height, 1, 0.5, 100),
    scaleX: easyUrlPickerNumber(t?.texture?.scaleX, 1, -10, 10) || 1,
    scaleY: easyUrlPickerNumber(t?.texture?.scaleY, 1, -10, 10) || 1 };
}
// Positivo: casillas por lado. Negativo: reducción total del lado menor.
// Se conserva la proporción; Foundry V12 requiere múltiplos de media casilla.
function eupSizeForDelta(base, delta) {
  const d = easyUrlPickerNumber(delta, 0, -100, 49.5);
  const w = easyUrlPickerNumber(base.width, 1, 0.5, 100);
  const h = easyUrlPickerNumber(base.height, 1, 0.5, 100);
  if (d === 0) return {width:w, height:h};
  const shortest = Math.min(w, h);
  const factor = Math.max(0.5 / shortest, Math.min(100 / Math.max(w,h), (shortest + (d >= 0 ? 2*d : d)) / shortest));
  const dimension = n => Math.max(0.5, Math.round(n * factor * 2) / 2);
  return {width:dimension(w), height:dimension(h)};
}
function eupLegacyDelta(skin, base) {
  if (skin.sizeDelta !== undefined) return easyUrlPickerNumber(skin.sizeDelta, 0, -100, 49.5);
  const diff = Math.min(easyUrlPickerNumber(skin.width, base.width, 0.5, 100), easyUrlPickerNumber(skin.height, base.height, 0.5, 100)) - Math.min(base.width, base.height);
  return diff >= 0 ? diff / 2 : diff;
}
function eupRecipe(config) {
  const rawUrl = easyUrlPickerSafeImageSource(config?.rawUrl);
  if (!rawUrl) return null;
  return {rawUrl, isTok: config.isTok === true, offX:easyUrlPickerNumber(config.offX,0,-4096,4096),
    offY:easyUrlPickerNumber(config.offY,0,-4096,4096), sc:easyUrlPickerNumber(config.sc,1,0.5,2.5),
    bw:easyUrlPickerNumber(config.bw,10,4,22), st:EASY_URL_PICKER_BORDER_STYLES.has(config.st)?config.st:"monocle",
    col:easyUrlPickerSafeColor(config.col,"#eab308")};
}
// La receta viaja en el fragmento de la URL. No se envía al servidor remoto,
// y permite distinguir dos apariencias de la misma imagen incluso si una ficha
// personalizada solo proporciona el callback del FilePicker.
const EUP_RECIPE_MARKER = "#eup-v1=";
const EUP_FRAGMENT_MARKER = "&eup-v1=";
function eupDecodeSource(value) {
  const src = easyUrlPickerSafeImageSource(value);
  if (!src) return null;
  const hash = src.indexOf("#");
  if (hash < 0) return null;
  const fragment = src.slice(hash);
  const pos = fragment.startsWith(EUP_RECIPE_MARKER) ? hash : src.lastIndexOf(EUP_FRAGMENT_MARKER);
  if (pos < hash) return null;
  const marker = pos === hash ? EUP_RECIPE_MARKER : EUP_FRAGMENT_MARKER;
  const fields = src.slice(pos + marker.length).split("~");
  if (fields.length !== 6) return null;
  const [st, color, bw, sc, x, y] = fields;
  if (!EASY_URL_PICKER_BORDER_STYLES.has(st) || !/^[0-9a-f]{6}$/i.test(color)) return null;
  if (![bw,sc,x,y].every(n => /^-?\d+(?:\.\d+)?$/.test(n) && Number.isFinite(Number(n)))) return null;
  return eupRecipe({rawUrl:src.slice(0,pos), isTok:true, st, col:"#"+color, bw:Number(bw), sc:Number(sc), offX:Number(x), offY:Number(y)});
}
function eupEncodeSource(config) {
  const r = eupRecipe(config);
  if (!r) throw new Error(eupText("Please enter a valid image URL or path."));
  const raw = eupDecodeSource(r.rawUrl)?.rawUrl || r.rawUrl;
  if (!r.isTok) return raw;
  const n = v => Number(v.toFixed(3)).toString();
  const fields = [r.st,r.col.slice(1),n(r.bw),n(r.sc),n(r.offX),n(r.offY)].join("~");
  const result = raw + (raw.includes("#") ? EUP_FRAGMENT_MARKER : EUP_RECIPE_MARKER) + fields;
  if (!easyUrlPickerSafeImageSource(result)) throw new Error(eupText("The image URL is too long."));
  return result;
}

// Cache de canvases en RAM, no se guardan archivos ni se suben imágenes.
// La clave incluye toda la receta. Dos skins no comparten una textura mutable.
function eupRawSource(value) {
  return eupDecodeSource(value)?.rawUrl || easyUrlPickerSafeImageSource(value);
}
function eupMatchingRecipe(value, source) {
  const recipe = eupRecipe(value);
  return recipe?.rawUrl === eupRawSource(source) ? recipe : null;
}
function eupRecipeKey(source, recipe) {
  const raw = eupRawSource(source);
  const r = eupMatchingRecipe(recipe,raw);
  return r?.isTok ? eupEncodeSource(r) : (eupDecodeSource(source) ? source : raw);
}
function eupSkinRecipe(skin) {
  const r = eupDecodeSource(skin?.src) || eupRecipe(skin?.recipe);
  return r ? {...r,rawUrl:eupRawSource(r.rawUrl)} : null;
}
function eupSkinVisualKey(skin) {
  const recipe = eupSkinRecipe(skin);
  return recipe?.isTok ? eupEncodeSource(recipe) : easyUrlPickerSafeImageSource(skin?.src);
}
const EUP_BASE_RECIPE = `recipe_${eupPathPart("base")}`;
function eupActorBaseRecipe(actor, source) {
  return eupDecodeSource(source) || eupMatchingRecipe(actor?.getFlag(EUP_ID,EUP_BASE_RECIPE),source)
    || eupMatchingRecipe(actor?.getFlag("world","baseSkinConfig")?.recipe,source);
}
function eupActorActiveRecipe(actor, source, id = actor?.getFlag(EUP_ID,"activeSkinId")) {
  const raw = eupRawSource(source);
  if (!raw || !actor) return null;
  const extras = actor.getFlag("world","tokenSkins");
  const selected = id && id !== EUP_BASE && Array.isArray(extras) ? extras.find(s=>s?.skinId===id) : null;
  if (selected && eupRawSource(selected.src)===raw) return eupMatchingRecipe(eupSkinRecipe(selected),raw);
  if (id && id !== EUP_BASE) return null;
  return eupActorBaseRecipe(actor,raw) || eupMatchingRecipe(actor.getFlag(EUP_ID,"activeRecipe"),raw);
}
function eupTokenVisualKey(token) {
  const doc = token.document ?? token;
  const source = doc.texture?.src;
  if (eupDecodeSource(source)) return source;
  const stored = doc.getFlag?.(EUP_ID,"activeRecipe");
  const explicit = eupMatchingRecipe(stored,source);
  if (stored) return eupRecipeKey(source,explicit);
  const actor = game.actors?.get(doc.actorId) || doc.actor;
  const id = doc.getFlag?.(EUP_ID,"activeSkinId");
  // An explicitly stored recipe belongs to this token, not to another token of the actor.
  return eupRecipeKey(source,eupActorActiveRecipe(actor,source,id));
}
const eupCanvasCache = new Map();
const EUP_CACHE_LIMIT = 24;
function eupCanvasFor(src) {
  const recipe = eupDecodeSource(src);
  if (!recipe && !etmParseReference(src)) return Promise.resolve(null);
  if (eupCanvasCache.has(src)) {
    const entry = eupCanvasCache.get(src);
    eupCanvasCache.delete(src); eupCanvasCache.set(src, entry);
    return entry.promise;
  }
  const entry = {image:null, promise:null};
  const render = recipe
    ? easyUrlPickerRender(recipe.rawUrl,recipe.st,recipe.col,recipe.bw,recipe.sc,recipe.offX,recipe.offY)
    : eupLoadImage(src).then(image => {
        if (!image) return null;
        const surface=document.createElement("canvas");
        surface.width=image.naturalWidth; surface.height=image.naturalHeight;
        surface.getContext("2d").drawImage(image,0,0);
        return surface;
      });
  entry.promise = render.then(result => {
    entry.image = result;
    if (!result && eupCanvasCache.get(src) === entry) eupCanvasCache.delete(src);
    return result;
  });
  eupCanvasCache.set(src,entry);
  while (eupCanvasCache.size > EUP_CACHE_LIMIT) eupCanvasCache.delete(eupCanvasCache.keys().next().value);
  return entry.promise;
}

const EUP_HOST_HELP = () => eupText("Try a valid direct Discord CDN link, Wikimedia Commons or another CORS-enabled image host. Alternatively select Copied Image or Local File. Compatibility depends on the individual URL.");
const EUP_TOKEN_ERROR = () => eupText("This image cannot be loaded as a Foundry token or skin (possibly CORS).");
async function eupValidateTokenSource(src) {
  const safe = easyUrlPickerSafeImageSource(src);
  if (!safe) throw new Error(EUP_TOKEN_ERROR());
  const recipe = eupDecodeSource(safe);
  if (recipe) {
    if (!await eupCanvasFor(safe)) throw new Error(EUP_TOKEN_ERROR());
  } else if (!await eupLoadImage(safe, true)) {
    throw new Error(EUP_TOKEN_ERROR());
  }
  return safe;
}

// Experimental embedded images: core receives a short reference to its existing
// placeholder icon. Only the module resolves the WebP data from document flags.
// Never put base64 into a native image field (Foundry may extract it to a file).
const ETM_EMBEDDED_LIMIT = 256 * 1024;
const ETM_DOCUMENT_LIMIT = 4 * 1024 * 1024; // base64 characters, not binary bytes
const ETM_REFERENCE_PREFIX = "icons/svg/mystery-man.svg?etm=";
const etmDrafts = new Map();
function etmReference(uuid, id) {
  return `${ETM_REFERENCE_PREFIX}${eupPathPart(uuid)}-${id}.svg`;
}
function etmParseReference(source) {
  const value = String(source ?? "");
  const match = /^icons\/svg\/mystery-man\.svg\?etm=([0-9a-f]{2,768})-([A-Za-z0-9]{16,64})\.svg$/.exec(value);
  if (!match || match[1].length % 2) return null;
  try {
    const uuid = new TextDecoder("utf-8", {fatal:true}).decode(Uint8Array.from(match[1].match(/../g), part=>parseInt(part,16)));
    // Accept only Foundry document UUIDs, not arbitrary lookup strings.
    if (!/^(?:Actor|Item|Scene|Compendium)\.[A-Za-z0-9_-]+(?:\.[A-Za-z0-9_-]+)*$/.test(uuid)) return null;
    return {uuid,id:match[2],key:`embedded_${match[2]}`};
  } catch { return null; }
}
function etmDocument(uuid) {
  try {
    const lookup = foundry.utils?.fromUuidSync || (typeof fromUuidSync === "function" ? fromUuidSync : globalThis.fromUuidSync);
    const doc = lookup?.(uuid);
    if (doc?.uuid === uuid && typeof doc.getFlag === "function") return doc;
  } catch { /* A document may not be available to this client. */ }
  const [type,id,...rest] = uuid.split(".");
  let doc = (type === "Actor" ? game.actors : type === "Item" ? game.items : type === "Scene" ? game.scenes : null)?.get(id);
  if (rest.length % 2) return null;
  for (let i=0;i<rest.length && doc;i+=2) {
    const [kind, childId] = rest.slice(i,i+2);
    if (kind === "Actor") doc = doc.actor?.id === childId ? doc.actor : null;
    else if (["Item","Token"].includes(kind)) doc = doc.getEmbeddedDocument?.(kind,childId);
    else return null;
  }
  return doc?.uuid === uuid && typeof doc.getFlag === "function" ? doc : null;
}
function etmValidBase64(data) {
  if (typeof data !== "string" || data.length < 16 || data.length > 4*Math.ceil(ETM_EMBEDDED_LIMIT/3) || data.length % 4 || !/^[A-Za-z0-9+/]+={0,2}$/.test(data)) return false;
  try {
    const header = atob(data.slice(0,16));
    // RIFF....WEBP. No SVG, HTML, arbitrary MIME or URL is accepted.
    return header.slice(0,4)==="RIFF" && header.slice(8,12)==="WEBP" && (data.length/4*3-(data.endsWith("==")?2:data.endsWith("=")?1:0))<=ETM_EMBEDDED_LIMIT;
  } catch { return false; }
}
function etmImageData(source) {
  const ref = etmParseReference(source);
  if (!ref) return null;
  const draft = etmDrafts.get(source);
  const data = draft?.data ?? etmDocument(ref.uuid)?.getFlag(EUP_ID,ref.key);
  return etmValidBase64(data) ? `data:image/webp;base64,${data}` : null;
}
function etmFlagEntries(doc) {
  const flags = doc.flags?.[EUP_ID] || {};
  return Object.entries(flags).filter(([key,value])=>/^embedded_[A-Za-z0-9]{16,64}$/.test(key) && etmValidBase64(value));
}
async function etmPrepareImage(file, doc) {
  if (!doc?.isOwner || !doc.uuid) throw new Error(eupText("Open an editable actor, item or token image selector first."));
  if (!file || !["image/png", "image/jpeg", "image/webp"].includes(file.type) || !file.size || file.size > 10 * 1024 * 1024) throw new Error(eupText("Choose or paste a PNG, JPG or WebP image up to 10 MB."));
  const head = new Uint8Array(await file.slice(0,12).arrayBuffer());
  const png = [137,80,78,71,13,10,26,10].every((b,i)=>head[i]===b);
  const jpeg = head[0]===255 && head[1]===216 && head[2]===255;
  const webp = [82,73,70,70].every((b,i)=>head[i]===b) && [87,69,66,80].every((b,i)=>head[i+8]===b);
  if (!({"image/png":png,"image/jpeg":jpeg,"image/webp":webp})[file.type]) throw new Error(eupText("The copied image is not a valid PNG, JPG or WebP raster image."));
  const bitmap = await createImageBitmap(file);
  let blob;
  try {
    if (!bitmap.width || !bitmap.height || bitmap.width > 8192 || bitmap.height > 8192 || bitmap.width * bitmap.height > 16000000) throw new Error(eupText("Image dimensions are too large (maximum 16 megapixels and 8192 px per side)."));
    // Retain the full composition, not just the cropped token. Resize and
    // lower WebP quality only as necessary to meet the database image limit.
    const surface = document.createElement("canvas");
    for (const size of [1280,1152,1024,896,768,640,512]) {
      const ratio = Math.min(1,size/Math.max(bitmap.width,bitmap.height));
      surface.width = Math.max(1,Math.round(bitmap.width*ratio));
      surface.height = Math.max(1,Math.round(bitmap.height*ratio));
      const sctx = surface.getContext("2d");
      sctx.imageSmoothingEnabled = true;
      sctx.imageSmoothingQuality = "high";
      sctx.clearRect(0,0,surface.width,surface.height);
      sctx.drawImage(bitmap,0,0,surface.width,surface.height);
      for (const quality of [0.94,0.88,0.82,0.76,0.7,0.64]) {
        blob = await new Promise(resolve=>surface.toBlob(resolve,"image/webp",quality));
        if (blob?.type === "image/webp" && blob.size && blob.size <= ETM_EMBEDDED_LIMIT) break;
      }
      if (blob?.type === "image/webp" && blob.size && blob.size <= ETM_EMBEDDED_LIMIT) break;
    }
  } finally { bitmap.close(); }
  if (!blob || blob.type !== "image/webp" || !blob.size || blob.size > ETM_EMBEDDED_LIMIT) throw new Error(eupText("Could not compress the image to 256 KiB."));
  const bytes = new Uint8Array(await blob.arrayBuffer());
  let binary = "";
  for (let i=0;i<bytes.length;i+=8192) binary += String.fromCharCode(...bytes.subarray(i,i+8192));
  const data = btoa(binary);
  if (!etmValidBase64(data)) throw new Error(eupText("Could not validate the compressed WebP."));
  const entries = etmFlagEntries(doc);
  const duplicate = entries.find(([,value])=>value===data);
  if (duplicate) return etmReference(doc.uuid,duplicate[0].slice("embedded_".length));
  if (entries.reduce((sum,[,value])=>sum+value.length,0)+data.length>ETM_DOCUMENT_LIMIT) throw new Error(eupText("This document has reached its 4 MiB embedded-image budget. Use a smaller image or contact your GM."));
  const source=etmReference(doc.uuid,eupNewId());
  if (!etmParseReference(source)) throw new Error(eupText("This document cannot store embedded images."));
  etmDrafts.set(source,{uuid:doc.uuid,data});
  return source;
}
async function etmSaveDraft(source, doc) {
  const ref = etmParseReference(source);
  if (!ref) return;
  const draft=etmDrafts.get(source);
  if (!draft) { if (!etmImageData(source)) throw new Error(eupText("Embedded image data is missing.")); return; }
  if (!doc?.isOwner || doc.uuid!==ref.uuid || draft.uuid!==ref.uuid) throw new Error(eupText("You cannot save this image to another document."));
  const entries=etmFlagEntries(doc);
  if (entries.reduce((sum,[key,value])=>sum+(key===ref.key?0:value.length),0)+draft.data.length>ETM_DOCUMENT_LIMIT) throw new Error(eupText("This document has reached its embedded-image budget."));
  await doc.update({[`flags.${EUP_ID}.${ref.key}`]:draft.data},{render:false});
  etmDrafts.delete(source);
}
// Atomic update for an image picker bound to the actual originating sheet.
// Never invoke an unknown custom callback for an embedded image.
async function eupApplyBoundImage(actor, path, source, recipe) {
  const ref = etmParseReference(source);
  if (!actor?.isOwner || actor.documentName !== "Actor" || game.actors?.get(actor.id) !== actor
      || !["img","prototypeToken.texture.src"].includes(path) || ref?.uuid !== actor.uuid
      || !etmImageData(source)) throw new Error(eupText("The destination changed or is no longer editable. Import the image again."));
  const clean = eupMatchingRecipe(recipe,source);
  if (!clean) throw new Error(eupText("Could not apply the image."));
  const draft = etmDrafts.get(source);
  const update = {[path]:source};
  if (draft) {
    if (draft.uuid !== actor.uuid || !etmValidBase64(draft.data)) throw new Error(eupText("The destination changed or is no longer editable. Import the image again."));
    const entries = etmFlagEntries(actor);
    if (entries.reduce((sum,[key,value])=>sum+(key===ref.key?0:value.length),0)+draft.data.length>ETM_DOCUMENT_LIMIT) throw new Error(eupText("This document has reached its embedded-image budget."));
    update[`flags.${EUP_ID}.${ref.key}`] = draft.data;
  }
  // The standard image field receives only a reference; Base64 is confined to flags.
  update[`flags.${EUP_ID}.recipe_${eupPathPart(path === "img" ? "field:img" : "base")}`] = clean;
  if (path === "prototypeToken.texture.src") {
    if (!actor.getFlag(EUP_ID,"originalSize") && !actor.getFlag("world","baseTokenImg")) update[`flags.${EUP_ID}.originalSize`] = eupBaseSize(actor);
    // If replacing the same source, update its active/base recipe as well.
    if (eupRawSource(actor.prototypeToken?.texture?.src) === source && (!actor.getFlag(EUP_ID,"activeSkinId") || actor.getFlag(EUP_ID,"activeSkinId") === EUP_BASE)) {
      update[`flags.${EUP_ID}.activeRecipe`] = clean;
      update["flags.world.baseSkinConfig"] = {...(actor.getFlag("world","baseSkinConfig") || {sizeDelta:0,aura:eupDefaultAura()}),recipe:clean};
    }
  }
  await actor.update(update);
  etmDrafts.delete(source);
}
function etmReleaseDraft(source) { etmDrafts.delete(source); }
function etmHasVisual(source) { return Boolean(eupDecodeSource(source) || etmParseReference(source)); }

async function eupResolveOutput(config, separate = false) {
  const safeRawUrl = easyUrlPickerSafeImageSource(config?.rawUrl);
  if (!config) return { finalUrl: "", dynamic: false, blocked: false };
  if (!config.isTok) return { finalUrl: safeRawUrl, dynamic: false, blocked: false };
  const src = eupEncodeSource(config);
  if (!eupDecodeSource(src)) return { finalUrl: safeRawUrl, dynamic: false, blocked: false };
  const canvas = await eupCanvasFor(src);
  if (canvas) return { finalUrl: separate ? safeRawUrl : src, dynamic: true, blocked: false };
  const original = await eupLoadImage(safeRawUrl, false);
  return { finalUrl: original ? safeRawUrl : "", dynamic: false, blocked: true };
}

function eupImageKey(src) {
  // Quitar exclusivamente el parámetro de caché generado por este módulo, no los parámetros de URLs externas.
  const value = String(src ?? "");
  return eupDecodeSource(value) || /^https?:\/\//i.test(value) ? value : value.replace(/([?&])t=\d+$/, "");
}

// Compartir la carga por URL y modo: los sliders no deben repetir una
// petición CORS bloqueada. Cache pequeña y temporal, solo en memoria.
const eupImageLoads = new Map();
function eupLoadImage(value, editable = true) {
  const src = easyUrlPickerSafeImageSource(value);
  if (!src) return Promise.resolve(null);
  const internal = etmParseReference(src);
  const actual = internal ? etmImageData(src) : src;
  if (!actual) return Promise.resolve(null);
  const key = `${editable ? "cors" : "original"}:${src}`;
  const now = Date.now();
  const existing = eupImageLoads.get(key);
  if (existing && existing.expires > now) return existing.promise;
  eupImageLoads.delete(key);
  const entry = {expires: Infinity, promise: null};
  entry.promise = new Promise(resolve => {
    const img = new Image();
    if (editable && !internal) img.crossOrigin = "anonymous";
    const finish = result => {
      clearTimeout(timeout);
      img.onload = img.onerror = null;
      entry.expires = Date.now() + 60000;
      resolve(result);
    };
    const timeout = setTimeout(() => finish(null), 15000);
    img.onload = () => finish(img.naturalWidth && img.naturalHeight ? img : null);
    img.onerror = () => finish(null);
    img.src = actual;
  });
  eupImageLoads.set(key, entry);
  while (eupImageLoads.size > 12) eupImageLoads.delete(eupImageLoads.keys().next().value);
  return entry.promise;
}

async function easyUrlPickerRender(srcUrl, style, colorHex, bWidth, scale = 1, offsetX = 0, offsetY = 0) {
  const img = await eupLoadImage(srcUrl);
  if (!img) return null;
  try {
      const canvas = document.createElement("canvas");
      const size = 512; // Logical recipe coordinates, compatible with older skins.
      const pixelRatio = 2;
      canvas.width = canvas.height = size * pixelRatio;
      const ctx = canvas.getContext("2d");
      ctx.scale(pixelRatio,pixelRatio);
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = "high";

      const center = size / 2;
      const paddingExtra = bWidth + 12;
      const radius = size / 2 - paddingExtra;

      ctx.save();
      ctx.beginPath();
      ctx.arc(center, center, radius, 0, Math.PI * 2, true);
      ctx.closePath();
      ctx.clip();

      const aspect = img.width / img.height;
      let baseW, baseH;
      if (aspect > 1) {
        baseH = size;
        baseW = size * aspect;
      } else {
        baseW = size;
        baseH = size / aspect;
      }

      const drawWidth = baseW * scale;
      const drawHeight = baseH * scale;
      const drawX = (size - drawWidth) / 2 + offsetX;
      const drawY = (size - drawHeight) / 2 + offsetY;

      ctx.drawImage(img, 0, 0, img.width, img.height, drawX, drawY, drawWidth, drawHeight);
      ctx.restore();

      if (style !== "none") {
        ctx.save();
        ctx.strokeStyle = colorHex;
        ctx.fillStyle = colorHex;

        if (style === "monocle") {
          ctx.shadowColor = colorHex;
          ctx.shadowBlur = 8;

          ctx.lineWidth = bWidth;
          ctx.beginPath();
          ctx.arc(center, center, radius, 0, Math.PI * 2);
          ctx.stroke();

          ctx.lineWidth = Math.max(1, bWidth / 4);
          ctx.strokeStyle = "#ffffff";
          ctx.beginPath();
          ctx.arc(center, center, radius - bWidth / 2 - 2, 0, Math.PI * 2);
          ctx.stroke();

          const hingeAngle = -Math.PI / 4;
          const hx = center + Math.cos(hingeAngle) * (radius + bWidth / 2);
          const hy = center + Math.sin(hingeAngle) * (radius + bWidth / 2);
          ctx.fillStyle = colorHex;
          ctx.beginPath();
          ctx.arc(hx, hy, bWidth * 0.8, 0, Math.PI * 2);
          ctx.fill();

          const chainLinks = 9;
          let cx = hx;
          let cy = hy;
          ctx.strokeStyle = colorHex;
          ctx.lineWidth = Math.max(2, bWidth / 3);

          for (let i = 0; i < chainLinks; i++) {
            const nextCx = hx + (i + 1) * (bWidth * 0.9);
            const nextCy = hy + Math.pow(i, 1.4) * 3;
            ctx.beginPath();
            ctx.moveTo(cx, cy);
            ctx.lineTo(nextCx, nextCy);
            ctx.stroke();

            ctx.beginPath();
            ctx.arc(nextCx, nextCy, Math.max(2, bWidth / 3), 0, Math.PI * 2);
            ctx.fill();
            cx = nextCx;
            cy = nextCy;
          }

          ctx.save();
          ctx.strokeStyle = "rgba(255, 255, 255, 0.45)";
          ctx.lineWidth = bWidth * 1.2;
          ctx.beginPath();
          ctx.moveTo(center - radius * 0.5, center - radius * 0.3);
          ctx.lineTo(center + radius * 0.2, center - radius * 0.7);
          ctx.stroke();

          ctx.lineWidth = bWidth * 0.4;
          ctx.beginPath();
          ctx.moveTo(center - radius * 0.3, center - radius * 0.1);
          ctx.lineTo(center + radius * 0.35, center - radius * 0.55);
          ctx.stroke();
          ctx.restore();
        }
        else if (style === "spikes") {
          const spikeCount = 16;
          ctx.shadowColor = colorHex;
          ctx.shadowBlur = 6;

          ctx.lineWidth = bWidth;
          ctx.beginPath();
          ctx.arc(center, center, radius, 0, Math.PI * 2);
          ctx.stroke();

          for (let i = 0; i < spikeCount; i++) {
            const angle = (i / spikeCount) * Math.PI * 2;
            const pX = center + Math.cos(angle) * (radius + bWidth / 2 + 12);
            const pY = center + Math.sin(angle) * (radius + bWidth / 2 + 12);

            const b1X = center + Math.cos(angle - 0.15) * (radius + bWidth / 2);
            const b1Y = center + Math.sin(angle - 0.15) * (radius + bWidth / 2);
            const b2X = center + Math.cos(angle + 0.15) * (radius + bWidth / 2);
            const b2Y = center + Math.sin(angle + 0.15) * (radius + bWidth / 2);

            ctx.beginPath();
            ctx.moveTo(b1X, b1Y);
            ctx.lineTo(pX, pY);
            ctx.lineTo(b2X, b2Y);
            ctx.closePath();
            ctx.fill();
          }
        } 
        else if (style === "fire") {
          const flames = 32;
          ctx.shadowColor = "#ff4500";
          ctx.shadowBlur = 12;

          for (let i = 0; i < flames; i++) {
            const angle = (i / flames) * Math.PI * 2;
            const flameLen = (i % 2 === 0 ? bWidth * 1.5 : bWidth * 0.8) + Math.sin(i) * 4;
            
            const x1 = center + Math.cos(angle) * radius;
            const y1 = center + Math.sin(angle) * radius;
            const x2 = center + Math.cos(angle + 0.08) * (radius + flameLen);
            const y2 = center + Math.sin(angle + 0.08) * (radius + flameLen);

            ctx.strokeStyle = i % 2 === 0 ? colorHex : "#ffaa00";
            ctx.lineWidth = Math.max(2, bWidth / 3);
            ctx.beginPath();
            ctx.moveTo(x1, y1);
            ctx.quadraticCurveTo(x1 + 4, y1 + 4, x2, y2);
            ctx.stroke();
          }

          ctx.lineWidth = bWidth / 2;
          ctx.strokeStyle = colorHex;
          ctx.beginPath();
          ctx.arc(center, center, radius, 0, Math.PI * 2);
          ctx.stroke();
        } 
        else if (style === "nature") {
          ctx.lineWidth = Math.max(3, bWidth / 2);
          ctx.strokeStyle = colorHex;
          ctx.beginPath();
          ctx.arc(center, center, radius, 0, Math.PI * 2);
          ctx.stroke();

          const leaves = 20;
          for (let i = 0; i < leaves; i++) {
            const angle = (i / leaves) * Math.PI * 2;
            const lx = center + Math.cos(angle) * radius;
            const ly = center + Math.sin(angle) * radius;

            ctx.save();
            ctx.translate(lx, ly);
            ctx.rotate(angle + Math.PI / 4);
            ctx.beginPath();
            ctx.ellipse(0, 0, bWidth, bWidth / 2, 0, 0, Math.PI * 2);
            ctx.fillStyle = colorHex;
            ctx.fill();
            ctx.restore();
          }
        } 
        else if (style === "ice") {
          const spikes = 24;
          ctx.shadowColor = colorHex;
          ctx.shadowBlur = 10;

          ctx.lineWidth = bWidth / 2;
          ctx.beginPath();
          ctx.arc(center, center, radius, 0, Math.PI * 2);
          ctx.stroke();

          for (let i = 0; i < spikes; i++) {
            const angle = (i / spikes) * Math.PI * 2;
            const len = (i % 3 === 0 ? 14 : 7) + (bWidth / 2);
            const x1 = center + Math.cos(angle) * (radius - 2);
            const y1 = center + Math.sin(angle) * (radius - 2);
            const x2 = center + Math.cos(angle) * (radius + len);
            const y2 = center + Math.sin(angle) * (radius + len);

            ctx.lineWidth = i % 2 === 0 ? 4 : 2;
            ctx.strokeStyle = i % 3 === 0 ? "#ffffff" : colorHex;
            ctx.beginPath();
            ctx.moveTo(x1, y1);
            ctx.lineTo(x2, y2);
            ctx.stroke();
          }
        } 
        else if (style === "stone") {
          const blocks = 16;
          ctx.lineWidth = bWidth;
          
          for (let i = 0; i < blocks; i++) {
            const a1 = (i / blocks) * Math.PI * 2;
            const a2 = ((i + 0.85) / blocks) * Math.PI * 2;
            
            ctx.strokeStyle = colorHex;
            ctx.beginPath();
            ctx.arc(center, center, radius, a1, a2);
            ctx.stroke();
          }
        } 
        else if (style === "rivets") {
          ctx.lineWidth = bWidth;
          ctx.beginPath();
          ctx.arc(center, center, radius, 0, Math.PI * 2);
          ctx.stroke();

          const rivets = 16;
          for (let i = 0; i < rivets; i++) {
            const angle = (i / rivets) * Math.PI * 2;
            const rx = center + Math.cos(angle) * radius;
            const ry = center + Math.sin(angle) * radius;

            ctx.beginPath();
            ctx.arc(rx, ry, Math.max(2, bWidth / 3), 0, Math.PI * 2);
            ctx.fillStyle = "#ffffff";
            ctx.fill();
          }
        } 
        else if (style === "elven") {
          ctx.lineWidth = Math.max(2, bWidth / 3);
          ctx.beginPath();
          ctx.arc(center, center, radius + 4, 0, Math.PI * 2);
          ctx.stroke();

          ctx.beginPath();
          ctx.arc(center, center, radius - 4, 0, Math.PI * 2);
          ctx.stroke();

          const curls = 12;
          for (let i = 0; i < curls; i++) {
            const angle = (i / curls) * Math.PI * 2;
            const cx = center + Math.cos(angle) * radius;
            const cy = center + Math.sin(angle) * radius;

            ctx.beginPath();
            ctx.arc(cx, cy, bWidth / 2, 0, Math.PI * 2);
            ctx.stroke();
          }
        }
        else if (style === "water") {
          const drops = 20;
          ctx.shadowColor = colorHex;
          ctx.shadowBlur = 8;

          ctx.lineWidth = bWidth / 2;
          ctx.beginPath();
          ctx.arc(center, center, radius, 0, Math.PI * 2);
          ctx.stroke();

          for (let i = 0; i < drops; i++) {
            const angle = (i / drops) * Math.PI * 2 + (i % 2);
            const dx = center + Math.cos(angle) * (radius + 4);
            const dy = center + Math.sin(angle) * (radius + 4);

            ctx.beginPath();
            ctx.arc(dx, dy, (i % 3) + 2, 0, Math.PI * 2);
            ctx.fillStyle = colorHex;
            ctx.fill();
          }
        }
        else if (style === "solid") {
          ctx.lineWidth = bWidth;
          ctx.beginPath();
          ctx.arc(center, center, radius, 0, Math.PI * 2);
          ctx.stroke();
        } 
        else if (style === "double") {
          ctx.lineWidth = Math.max(2, bWidth / 2);
          ctx.beginPath();
          ctx.arc(center, center, radius + 4, 0, Math.PI * 2);
          ctx.stroke();

          ctx.lineWidth = Math.max(1, bWidth / 3);
          ctx.beginPath();
          ctx.arc(center, center, radius - 4, 0, Math.PI * 2);
          ctx.stroke();
        } 
        else if (style === "cogwheel") {
          const teeth = 14;
          ctx.lineWidth = Math.max(2, bWidth / 2);
          ctx.beginPath();
          ctx.arc(center, center, radius, 0, Math.PI * 2);
          ctx.stroke();

          for (let i = 0; i < teeth; i++) {
            const angle = (i / teeth) * Math.PI * 2;
            const x1 = center + Math.cos(angle) * (radius - 2);
            const y1 = center + Math.sin(angle) * (radius - 2);
            const x2 = center + Math.cos(angle) * (radius + bWidth);
            const y2 = center + Math.sin(angle) * (radius + bWidth);

            ctx.lineWidth = Math.max(3, bWidth * 0.8);
            ctx.beginPath();
            ctx.moveTo(x1, y1);
            ctx.lineTo(x2, y2);
            ctx.stroke();
          }
        }

        ctx.restore();
      }

      return canvas;
  } catch (err) {console.warn("Easy URL Image Picker | Render:",err);return null;}
}

/**
 * TEXTURAS PIXI DINÁMICAS: la imagen compuesta solo existe en memoria.
 * Usamos la mesh nativa para mantener visión, iluminación, filtros y rotación.
 * Cada token tiene su propia textura GPU; no modificar la textura de otro.
 */
const eupTokenVisuals = new WeakMap();
// A short eased fade-in on the final mesh, never a native crossfade with the
// raw rectangular image. Only a skin update arms the effect, not normal draws.
const eupSkinFades = new WeakMap();
const eupDrawnSources = new WeakMap();
function eupStopSkinFade(token) {
  const fade = eupSkinFades.get(token);
  if (!fade) return;
  eupSkinFades.delete(token);
  if (fade.frame != null) cancelAnimationFrame(fade.frame);
  if (fade.mesh && !fade.mesh.destroyed && fade.mesh.alpha === fade.written) fade.mesh.alpha = fade.alpha;
}
function eupArmSkinFade(token) {
  eupStopSkinFade(token);
  if (!token || token.destroyed || globalThis.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches) return;
  eupSkinFades.set(token,{key:eupTokenVisualKey(token),until:Date.now()+15000,mesh:null,frame:null});
}
function eupMaybeSkinFade(token) {
  const fade = eupSkinFades.get(token);
  if (!fade) return;
  if (token.destroyed || Date.now()>fade.until || eupTokenVisualKey(token)!==fade.key) { eupStopSkinFade(token); return; }
  const mesh = token.mesh;
  if (!mesh || mesh.destroyed || mesh.renderable === false || !Number.isFinite(mesh.alpha)) return;
  if (etmHasVisual(fade.key)) {
    const state = eupTokenVisuals.get(token);
    if (!state?.texture || state.src!==fade.key || mesh.texture!==state.texture) return;
  } else if (eupDrawnSources.get(token)!==eupRawSource(fade.key)) return;
  if (fade.mesh === mesh) return;
  if (fade.frame != null) cancelAnimationFrame(fade.frame);
  if (fade.mesh && !fade.mesh.destroyed && fade.mesh.alpha===fade.written) fade.mesh.alpha=fade.alpha;
  fade.mesh=mesh; fade.alpha=mesh.alpha;
  const start=performance.now(), duration=280;
  fade.written=fade.alpha*0.18; mesh.alpha=fade.written;
  const tick=now=>{
    if (eupSkinFades.get(token)!==fade) return;
    if (token.destroyed || mesh.destroyed || eupTokenVisualKey(token)!==fade.key) { eupStopSkinFade(token); return; }
    if (token.mesh!==mesh) { eupMaybeSkinFade(token); return; }
    // Foundry may update alpha for visibility; preserve the latest native value.
    if (mesh.alpha!==fade.written) fade.alpha=mesh.alpha;
    const progress=Math.max(0,Math.min(1,(now-start)/duration));
    const ease=progress*progress*(3-2*progress);
    fade.written=fade.alpha*(0.18+0.82*ease); mesh.alpha=fade.written;
    if (progress<1) fade.frame=requestAnimationFrame(tick);
    else eupStopSkinFade(token);
  };
  fade.frame=requestAnimationFrame(tick);
}
function eupIsSkinUpdate(changes) {
  return Object.prototype.hasOwnProperty.call(changes ?? {},`flags.${EUP_ID}.activeSkinId`)
    || Object.prototype.hasOwnProperty.call(changes?.flags?.[EUP_ID] ?? {},"activeSkinId");
}

function eupDestroyTexture(texture) {
  if (texture && !texture.destroyed && texture.baseTexture) {
    try { texture.destroy(true); } catch (error) { console.warn("Easy URL Image Picker | Texture cleanup:",error); }
  }
}
// Ocultar únicamente la mesh mientras la composición no está lista.
// No modificar el alpha, la visibilidad del documento ni sus efectos.
function eupRevealMesh(state) {
  const mesh = state.hiddenMesh;
  if (mesh && !mesh.destroyed && mesh.renderable === false) mesh.renderable = state.wasRenderable;
  state.hiddenMesh = null;
}
function eupHoldMesh(token,state) {
  const mesh = token.mesh;
  if (!mesh || mesh.destroyed || state.hiddenMesh === mesh) return;
  eupRevealMesh(state);
  state.hiddenMesh = mesh;
  state.wasRenderable = mesh.renderable;
  mesh.renderable = false;
}
function eupClearTokenVisual(token, restore = true) {
  const state = eupTokenVisuals.get(token);
  if (!state) return;
  eupTokenVisuals.delete(token);
  eupRevealMesh(state);
  if (restore) {
    // No reemplazar una textura que el núcleo u otro módulo ya cambió.
    if (state.texture && token.texture === state.texture && state.originalTokenTexture && !state.originalTokenTexture.destroyed) token.texture = state.originalTokenTexture;
    if (state.texture && token.mesh && !token.mesh.destroyed && token.mesh.texture === state.texture && state.originalMeshTexture && !state.originalMeshTexture.destroyed) {
      try { token.mesh.texture = state.originalMeshTexture; } catch (error) { console.warn("Easy URL Image Picker | Restore:",error); }
    }
  }
  eupDestroyTexture(state.texture);
}
function eupInstallTexture(token,state) {
  if (!token.mesh || token.mesh.destroyed || !state.texture || state.texture.destroyed) { eupRevealMesh(state); return; }
  const mesh = token.mesh;
  if (mesh.texture === state.texture && token.texture === state.texture) { eupRevealMesh(state); eupMaybeSkinFade(token); return; }
  // Una actualización del núcleo puede haber recreado la mesh.
  if (mesh.texture !== state.texture) state.originalMeshTexture = mesh.texture;
  if (token.texture !== state.texture) state.originalTokenTexture = token.texture;
  try {
    mesh.texture = state.texture;
    token.texture = state.texture;
    eupRevealMesh(state);
    eupMaybeSkinFade(token);
    // Recalcula la geometría para la relación 1:1 de nuestro canvas.
    token.renderFlags?.set({refreshMesh:true});
  } catch (error) {
    eupClearTokenVisual(token);
    eupTokenVisuals.set(token,{src:state.src,texture:null,retryAfter:Date.now()+30000});
    console.warn("Easy URL Image Picker | PIXI mesh:",error);
  }
}
function eupRefreshTokenVisual(token) {
  if (!token || token.destroyed) return;
  const src = eupTokenVisualKey(token);
  const state = eupTokenVisuals.get(token);
  if (!etmHasVisual(src)) { if (state) eupClearTokenVisual(token); eupMaybeSkinFade(token); return; }
  if (!token.mesh || token.mesh.destroyed) return;
  if (state?.src === src) {
    if (state.texture && !state.texture.destroyed && state.texture.baseTexture) { eupInstallTexture(token,state); return; }
    if (!state.texture && (!state.retryAfter || Date.now() < state.retryAfter)) {
      if (!state.retryAfter) eupHoldMesh(token,state);
      return;
    }
  }
  if (state) eupClearTokenVisual(token);
  const next = {src,texture:null,originalTokenTexture:null,originalMeshTexture:null};
  eupTokenVisuals.set(token,next);
  const install = image => {
    // Una carga lenta no puede sobrescribir una skin elegida posteriormente.
    if (eupTokenVisuals.get(token) !== next || token.destroyed) return;
    if (eupTokenVisualKey(token) !== src) { eupClearTokenVisual(token); return; }
    if (!image) { next.retryAfter = Date.now() + 30000; eupRevealMesh(next); return; }
    try {
      // BaseTexture separada incluso si varios tokens reutilizan el mismo canvas.
      next.texture = new PIXI.Texture(new PIXI.BaseTexture(image));
      eupInstallTexture(token,next);
    } catch(error) { eupClearTokenVisual(token); console.warn("Easy URL Image Picker | PIXI texture:",error); }
  };
  // Si ya está en RAM, instalar en este mismo evento de dibujo, sin esperar
  // otra microtarea que pueda dejar visible la imagen rectangular original.
  const cached = eupCanvasCache.get(src)?.image;
  if (cached) { void eupCanvasFor(src); install(cached); return; }
  eupHoldMesh(token,next);
  eupCanvasFor(src).then(install).catch(error => {
    if (eupTokenVisuals.get(token) === next) eupClearTokenVisual(token);
    console.warn("Easy URL Image Picker | Dynamic image:",error);
  });
}
Hooks.on("drawToken", token => { eupDrawnSources.set(token,eupRawSource(token.document?.texture?.src)); eupRefreshTokenVisual(token); });
Hooks.on("refreshToken", eupRefreshTokenVisual);
Hooks.on("updateToken", (doc,changes) => {
  const token=doc.object;
  if (!token) return;
  if (eupIsSkinUpdate(changes)) eupArmSkinFade(token);
  eupRefreshTokenVisual(token);
});
Hooks.on("destroyToken", token => { eupStopSkinFade(token); eupClearTokenVisual(token,false); });
Hooks.on("canvasReady", () => { for (const token of canvas.tokens?.placeables || []) eupRefreshTokenVisual(token); });
Hooks.on("canvasTearDown", () => { for (const token of canvas.tokens?.placeables || []) { eupStopSkinFade(token); eupClearTokenVisual(token); } });

// Las fichas y miniaturas son HTML, no PIXI. Mostrar la misma composición en
// memoria sin cambiar el src original, para que el sistema conserve su URL.
// Solo actuamos sobre imágenes con el fragmento explícito de nuestro módulo.
const eupHtmlVisuals = new WeakMap();
const eupHtmlRecipes = new WeakMap();
const eupHtmlDocuments = new WeakMap();
const eupClassicPickerOrigins = new WeakMap();
let eupPendingPortrait = null;
const EUP_PORTRAIT_HANDOFF_MS = 4000;
// Resolve the actual sheet containing a clicked image, never the frontmost sheet.
// Normalize absolute/local representations of the same source, preserving query and recipe.
function eupSameImage(a,b) {
  const x=eupRawSource(a), y=eupRawSource(b);
  if (!x || !y) return false;
  if (x===y) return true;
  try { return new URL(x,document.baseURI).href === new URL(y,document.baseURI).href; } catch { return false; }
}
function eupSheetDocumentAt(element) {
  const ancestors = eupComposedAncestors(element);
  for (const node of ancestors) {
    const doc = eupHtmlDocuments.get(node);
    if (doc) return doc;
  }
  const apps = [...Object.values(ui.windows || {})];
  const AppV2 = foundry.applications?.api?.ApplicationV2;
  if (typeof AppV2?.instances === "function") {
    try { apps.push(...AppV2.instances()); } catch { /* optional registry */ }
  }
  for (const registry of [foundry.applications?.instances, AppV2?.instances]) {
    if (registry instanceof Map) apps.push(...registry.values());
  }
  // Some systems expose their sheet only through the Actor's own application registry.
  for (const doc of game.actors?.values?.() || []) {
    const candidates = doc.apps instanceof Map ? [...doc.apps.values()] : Object.values(doc.apps || {});
    for (const app of candidates) {
      if (ancestors.includes(eupPickerElement(app?.element))) return doc;
    }
  }
  const registered = apps.map(app => ({
    doc:eupPickerDocument(app?.document) || eupPickerDocument(app?.object) || eupPickerDocument(app?.actor),
    depth:ancestors.indexOf(eupPickerElement(app?.element))
  })).filter(entry => entry.doc && entry.depth >= 0).sort((a,b)=>a.depth-b.depth)[0]?.doc;
  if (registered) return registered;
  // Resolve identifiers only from an actor sheet container, never an arbitrary control.
  for (const node of ancestors) {
    if (!node.matches?.(".sheet.actor, .actor-sheet, [data-document-uuid^='Actor.'], [data-actor-id].sheet")) continue;
    const uuid = node.dataset?.documentUuid || node.dataset?.uuid;
    if (/^Actor\.[A-Za-z0-9_-]+$/.test(uuid || "")) {
      const actor = eupPickerDocument(game.actors?.get(uuid.slice(6)));
      if (actor) return actor;
    }
    const id = node.dataset?.actorId || node.dataset?.documentId || node.id?.match(/^(?:actor-|ActorSheet-Actor-)([A-Za-z0-9_-]+)$/)?.[1];
    if (id) { const actor = eupPickerDocument(game.actors?.get(id)); if (actor) return actor; }
  }
  return null;
}
// Foundry's browser may expose only the native placeholder path for an embedded
// portrait (e.g. after reopening it). This match is only used inside a known sheet.
function eupPickerImageMatch(value, expected) {
  if (eupSameImage(value,expected)) return true;
  const source=eupRawSource(value), target=eupRawSource(expected);
  if (!source || !etmParseReference(target)) return false;
  if (etmParseReference(source)) return false; // never conflate distinct embedded references
  return eupSameImage(source,EASY_URL_PICKER_FALLBACK_IMAGE);
}
function eupPortraitSlot(img, doc) {
  const source = eupRawSource(img?.getAttribute?.("src"));
  if (!source || !doc || !["Actor","Item"].includes(doc.documentName)) return "";
  const portrait = eupPickerImageMatch(source,doc.img);
  const token = doc.documentName === "Actor" && eupPickerImageMatch(source,doc.prototypeToken?.texture?.src);
  const explicit = img.dataset?.edit || img.dataset?.field || img.getAttribute?.("name") || "";
  if (explicit === "img") return portrait ? "img" : "";
  if (explicit === "prototypeToken.texture.src") return token ? explicit : "";
  if (explicit && !/^(?:portrait|profile[-_]?image|token|token[-_]?image)$/i.test(explicit)) return "";
  // Inspect the actual image and its immediate control, not unrelated sheet controls.
  const nodes=[img];
  if (img.parentElement && eupSheetDocumentAt(img.parentElement) === doc) nodes.push(img.parentElement);
  const hints = [explicit,...nodes.flatMap(el=>["class","id","alt","data-image-type","data-mode","data-action","data-edit","data-field"].map(key=>el.getAttribute?.(key)))].filter(Boolean).join(" ").replace(/([a-z])([A-Z])/g,"$1 $2");
  const tokenHint = /(?:^|[\s_-])token(?:$|[\s_-])/i.test(hints);
  const portraitHint = /(?:^|[\s_-])(?:portrait|profile|avatar)(?:$|[\s_-])/i.test(hints);
  if (tokenHint && !portraitHint) return token ? "prototypeToken.texture.src" : "";
  if (portraitHint && !tokenHint) return portrait ? "img" : "";
  // Without an explicit field/hint, do not identify a portrait from a generic placeholder.
  const exactPortrait = eupSameImage(source,doc.img);
  const exactToken = doc.documentName === "Actor" && eupSameImage(source,doc.prototypeToken?.texture?.src);
  if (exactPortrait && !token) return "img";
  if (exactToken && !portrait) return "prototypeToken.texture.src";
  return "";
}
let eupLiveOrigin = null;
let eupPendingGesture = null;
const eupPickerGestures = new WeakMap();
let eupAmbiguousUntil = 0;
const eupWrappedPickerPrototypes = new WeakSet();
function eupRememberPortraitClick(event) {
  const now = Date.now();
  // A new input event invalidates the previous pending handoff.
  const prior = eupPendingPortrait;
  eupPendingPortrait = null;
  eupLiveOrigin = null;
  eupPendingGesture = null;
  if (event.defaultPrevented || (event.button !== 0 && event.type !== "contextmenu" && event.button !== 2)) return;
  const path = event.composedPath?.() || [];
  if (path.some(el=>el instanceof HTMLElement && el.matches?.(".url-picker-container, .token-skin-control"))) return;
  const anchor=path.find(el=>el instanceof HTMLElement && eupSheetDocumentAt(el));
  const doc=anchor && eupSheetDocumentAt(anchor);
  const sheet = path.find(el=>el instanceof HTMLElement && el.matches?.(".sheet.actor, .actor-sheet, [data-document-uuid^='Actor.'], [data-actor-id].sheet"))
    || path.find(el=>el instanceof HTMLElement && eupHtmlDocuments.has(el));
  let img = path.find(el => el instanceof HTMLElement && el.tagName === "IMG");
  if (!img && sheet) {
    for (const el of path) {
      if (!(el instanceof HTMLElement) || el === sheet) break;
      const images = el.querySelectorAll?.("img[src]");
      if (images?.length === 1) { img = images[0]; break; }
      if (images?.length > 1) break;
    }
  }
  if (sheet && img && sheet.contains(img)) {
    eupPendingGesture = {sheet,img,doc,source:eupRawSource(img.getAttribute("src")),expires:now+EUP_PORTRAIT_HANDOFF_MS};
  }
  if (!doc?.isOwner || !["Actor","Item"].includes(doc.documentName)) return;
  if (!img) {
    for (const el of path) {
      if (!(el instanceof HTMLElement) || eupSheetDocumentAt(el)!==doc) break;
      const imgs=el.querySelectorAll?.("img[src]");
      if (imgs?.length===1 && eupPortraitSlot(imgs[0],doc)) { img=imgs[0]; break; }
      // Do not scan the whole sheet to pick a convenient image.
      if (eupHtmlDocuments.has(el) || (imgs?.length>1)) break;
    }
  }
  const slot=img ? eupPortraitSlot(img,doc) : "";
  const origin={doc,img,slot,source:img ? eupRawSource(img.getAttribute("src")) : "",expires:now+EUP_PORTRAIT_HANDOFF_MS};
  // The live origin exists only for this input event. Bind before render becomes async.
  eupLiveOrigin=origin;
  setTimeout(()=>{if(eupLiveOrigin===origin)eupLiveOrigin=null;},0);
  if (prior && now <= prior.expires && (prior.doc.uuid !== doc.uuid || prior.slot !== slot || prior.source !== origin.source)) {
    eupAmbiguousUntil = Math.max(eupAmbiguousUntil,prior.expires);
  }
  if (slot) eupPendingPortrait=origin;
}
function eupPickerRequestedSources(app, root) {
  const native = root?.querySelector?.('input[name="file"], input[name="selected"], input[name="selectedFile"], input[name="path"]');
  return [app.options?.current,app.current,app.request,app.target,native?.value].filter(v=>typeof v==="string" && eupRawSource(v));
}
function eupRecoverGestureTarget(app, root, directDoc, field, button, targetPath) {
  if (app._isAddingNewSkin || directDoc || field || button || targetPath || typeof (app.callback || app.options?.callback) !== "function") return null;
  const gesture = eupPickerGestures.get(app) || eupPendingGesture;
  if (!gesture || Date.now() > gesture.expires || !gesture.sheet?.isConnected || !gesture.img?.isConnected) return null;
  const source = gesture.source;
  if (!source || !eupSameImage(source,gesture.img.getAttribute("src"))) return null;
  const requested = eupPickerRequestedSources(app,root);
  if (!requested.some(value=>eupSameImage(value,source))) return null;
  let known = gesture.doc || eupSheetDocumentAt(gesture.img);
  if (!known) {
    // Some sheets live only on actor.sheet, not ui.windows or actor.apps. Check
    // actual DOM ownership; the image match is only a filter, never identity.
    const candidates = [...(game.actors?.values?.() || [])].filter(actor=>eupSameImage(source,actor.img) || eupSameImage(source,actor.prototypeToken?.texture?.src));
    const matched = candidates.filter(actor=>{
      try {
        const sheet=actor.sheet;
        const element=eupPickerElement(sheet?.element);
        return Boolean(element?.isConnected && element.contains(gesture.img));
      } catch { return false; }
    });
    if (matched.length === 1) known=matched[0];
  }
  // Do not infer an actor from a URL alone. Require its originating sheet.
  if (!known?.isOwner || known.documentName !== "Actor") return null;
  const portrait = eupPickerImageMatch(source,known.img);
  const token = eupPickerImageMatch(source,known.prototypeToken?.texture?.src);
  const hint = eupPortraitSlot(gesture.img,known);
  const slot = hint || (portrait !== token ? (portrait ? "img" : "prototypeToken.texture.src") : "");
  if (!slot) return null;
  const result = {...gesture,doc:known,slot};
  eupClassicPickerOrigins.set(app,result);
  eupPendingGesture=null;
  return result;
}
function eupOriginForPicker(app,origin,live=false) {
  if (!origin?.doc?.isOwner || Date.now()>origin.expires || app._isAddingNewSkin) return null;
  if (typeof app.callback!=="function" && typeof app.options?.callback!=="function") return null;
  const doc=origin.doc;
  const field=eupPickerElement(app.field) || eupPickerElement(app.options?.field);
  const button=eupPickerElement(app.button) || eupPickerElement(app.options?.button);
  if (field && field!==origin.img && eupSheetDocumentAt(field)?.uuid!==doc.uuid) return null;
  if (button && eupSheetDocumentAt(button)?.uuid!==doc.uuid) return null;
  const supplied=[app.document,app.options?.document,app.object,app.actor,app.parent?.document,app.options?.parent?.document].map(eupPickerDocument).filter(Boolean);
  if (supplied.some(d=>d.uuid!==doc.uuid)) return null;
  const sources=eupPickerRequestedSources(app);
  const portrait=sources.some(src=>eupPickerImageMatch(src,doc.img));
  const token=doc.documentName==="Actor" && sources.some(src=>eupPickerImageMatch(src,doc.prototypeToken?.texture?.src));
  let slot=origin.slot;
  // A callback-only picker may be launched by an overlay instead of an IMG.
  // In that case the actual source must identify exactly one field on that sheet.
  if (!slot && live && portrait!==token) slot=portrait?"img":"prototypeToken.texture.src";
  if (!slot) return null;
  const explicit=typeof app.options?.field === "string" ? app.options.field : field?.name || field?.dataset?.edit || field?.dataset?.field || button?.dataset?.target || "";
  if (explicit && explicit !== slot && !(field===origin.img && eupPortraitSlot(field,doc)===slot)) return null;
  const expected=slot==="img"?doc.img:doc.prototypeToken?.texture?.src;
  if (!live && (Date.now() < eupAmbiguousUntil || !sources.some(src=>eupPickerImageMatch(src,expected)))) return null;
  if (live && ((slot==="img" && token&&!portrait)||(slot!=="img" && portrait&&!token))) return null;
  const explicitCurrent = app.options?.current;
  if (live && typeof explicitCurrent === "string" && /\.(?:png|jpe?g|webp|gif|svg|avif|bmp)(?:[?#]|$)/i.test(explicitCurrent) && !eupPickerImageMatch(explicitCurrent,expected)) return null;
  // A strong image match or a real image control is required, even synchronously.
  if (live && !origin.slot && !sources.some(src=>eupPickerImageMatch(src,expected))) return null;
  return {...origin,slot,source:eupRawSource(expected)};
}
function eupBindPickerAtRender(cls) {
  const proto=cls?.prototype;
  if (!proto || eupWrappedPickerPrototypes.has(proto) || typeof proto.render!=="function") return;
  const nativeRender=proto.render;
  try {
    Object.defineProperty(proto,"render",{configurable:true,writable:true,value:function(...args){
      if (!eupClassicPickerOrigins.has(this)) {
        if (eupPendingGesture && Date.now() <= eupPendingGesture.expires && !this._isAddingNewSkin && !eupPickerGestures.has(this)) eupPickerGestures.set(this,eupPendingGesture);
        const origin=eupOriginForPicker(this,eupLiveOrigin,true);
        if (origin) { eupClassicPickerOrigins.set(this,origin); eupPendingPortrait=null; }
      }
      return Reflect.apply(nativeRender,this,args);
    }});
    eupWrappedPickerPrototypes.add(proto);
  } catch { /* retain the existing hook fallback when the prototype is sealed */ }
}
function eupClaimClassicPortrait(app, directDoc, field, button, targetPath) {
  if (app._isAddingNewSkin) return null;
  const bound=eupClassicPickerOrigins.get(app);
  const origin=bound || eupOriginForPicker(app,eupLiveOrigin,true) || eupOriginForPicker(app,eupPendingPortrait,false);
  if (!origin?.doc?.isOwner) return null;
  if (directDoc && directDoc.uuid!==origin.doc.uuid) return null;
  if (targetPath && targetPath!==origin.slot && !(field===origin.img && eupPortraitSlot(field,origin.doc)===origin.slot)) return null;
  if (field && field!==origin.img && eupSheetDocumentAt(field)?.uuid!==origin.doc.uuid) return null;
  if (button && eupSheetDocumentAt(button)?.uuid!==origin.doc.uuid) return null;
  if (!bound && origin.img && (!origin.img.isConnected || eupPortraitSlot(origin.img,origin.doc)!==origin.slot)) return null;
  eupPendingPortrait=null;
  eupClassicPickerOrigins.set(app,origin);
  return origin;
}
function eupHtmlRecipe(img, source) {
  const explicit = eupMatchingRecipe(eupHtmlRecipes.get(img),source);
  if (explicit) return explicit;
  // Only match a document actually owning this rendered sheet; never guess another actor.
  let doc;
  for (const el of eupComposedAncestors(img)) {
    doc = eupHtmlDocuments.get(el);
    if (doc) break;
  }
  if (!doc) return null;
  const field = eupPortraitSlot(img,doc) || img.dataset.edit || img.getAttribute("data-field") || "";
  if (/prototypeToken|texture\.src/i.test(field)) return eupActorActiveRecipe(doc,source);
  if ((field === "img" || !field) && eupRawSource(doc.img) === eupRawSource(source)) {
    return eupMatchingRecipe(doc.getFlag(EUP_ID,`recipe_${eupPathPart("field:img")}`),source);
  }
  return field ? eupMatchingRecipe(doc.getFlag(EUP_ID,`recipe_${eupPathPart("field:"+field)}`),source) : null;
}
function eupSetHtmlRecipe(img, recipe) {
  if (!img) return;
  if (recipe) eupHtmlRecipes.set(img,recipe);
  else eupHtmlRecipes.delete(img);
  eupRefreshHtmlImage(img);
}
function eupRefreshHtmlImage(img) {
  const src = img.getAttribute("src") || "";
  const key = eupRecipeKey(src,eupHtmlRecipe(img,src));
  const previous = eupHtmlVisuals.get(img);
  if (previous?.src === src && previous.key === key) return;
  if (previous) {
    if (previous.applied && img.style.content === previous.applied) img.style.content = previous.original;
    eupHtmlVisuals.delete(img);
  }
  if (!etmHasVisual(key)) return;
  const entry = {src,key,original:img.style.content,applied:null};
  eupHtmlVisuals.set(img,entry);
  eupCanvasFor(key).then(image => {
    if (!image || !img.isConnected || eupHtmlVisuals.get(img) !== entry || img.getAttribute("src") !== src) return;
    // Data URL efímera, solo para presentación HTML; nunca se persiste ni se sube.
    try {
      img.style.content = `url("${image.toDataURL("image/png")}")`;
      entry.applied = img.style.content;
    } catch(error) { console.warn("Easy URL Image Picker | Portrait preview:",error); }
  }).catch(error => console.warn("Easy URL Image Picker | Portrait:",error));
}
function eupScanImages(root) {
  if (root?.matches?.("img[src]")) eupRefreshHtmlImage(root);
  for (const img of root?.querySelectorAll?.("img[src]") || []) eupRefreshHtmlImage(img);
}
function eupRegisterHtmlDocument(app, html) {
  const doc = eupPickerDocument(app.document) || eupPickerDocument(app.object) || eupPickerDocument(app.actor);
  const root = eupPickerElement(html) || eupPickerElement(app.element);
  if (!root || !doc || !["Actor","Item"].includes(doc.documentName)) return;
  eupHtmlDocuments.set(root,doc);
  const shell = eupPickerElement(app.element);
  if (shell) eupHtmlDocuments.set(shell,doc);
  eupScanImages(root);
}
for (const hook of ["renderActorSheet","renderItemSheet","renderActorSheetV2","renderItemSheetV2","renderDocumentSheetV2","renderApplication","renderApplicationV2"]) Hooks.on(hook,eupRegisterHtmlDocument);
Hooks.on("renderImagePopout",(app,html)=>{
  if (!app._eupPreviewRecipe) return;
  const root = eupPickerElement(html) || eupPickerElement(app.element);
  for (const img of root?.querySelectorAll?.("img[src]") || []) eupSetHtmlRecipe(img,app._eupPreviewRecipe);
});
Hooks.once("ready", () => {
  // Capture image-picker origins across V12–V14. Do not replace native listeners.
  for (const event of ["pointerdown","mousedown","pointerup","mouseup","click","dblclick","contextmenu"]) document.addEventListener(event,eupRememberPortraitClick,true);
  eupBindPickerAtRender(eupFilePickerClass());
  eupScanImages(document.body);
  const observer = new MutationObserver(records => {
    for (const record of records) {
      if (record.type === "attributes" && record.target.matches("img")) eupRefreshHtmlImage(record.target);
      else for (const node of record.addedNodes) if (node.nodeType === 1) eupScanImages(node);
      // Al reinsertar una imagen mientras cargaba, volver a programar su render.
      for (const node of record.removedNodes || []) {
        const images = node.matches?.("img") ? [node] : [...(node.querySelectorAll?.("img") || [])];
        for (const img of images) if (!img.isConnected) {
          const state = eupHtmlVisuals.get(img);
          if (state?.applied && img.style.content === state.applied) img.style.content = state.original;
          eupHtmlVisuals.delete(img);
        }
      }
    }
  });
  observer.observe(document.body,{subtree:true,childList:true,attributes:true,attributeFilter:["src"]});
});

/**
 * ============================================================
 * 1. RENDERIZADO DE AURA PERSONALIZADA EN EL CANVAS (PIXI)
 * ============================================================
 */
Hooks.on("refreshToken", (token) => {
  const baseActor = game.actors?.get(token.document?.actorId) || token.actor;
  const tokenSrc = eupImageKey(token.document?.texture?.src);
  const baseSrc = eupImageKey(baseActor?.getFlag("world","baseTokenImg"));
  const storedSkins = baseActor?.getFlag("world","tokenSkins");
  const matchingAura = tokenSrc === baseSrc ? (baseActor?.getFlag("world","baseSkinConfig")?.aura ?? eupDefaultAura()) : (Array.isArray(storedSkins) ? storedSkins.find(s=>s && eupImageKey(s.src)===tokenSrc)?.aura : undefined);
  const auraConfig = token.document?.getFlag("world", "activeSkinAura") ?? matchingAura;

  if (token._skinAuraGraphics) {
    token._skinAuraGraphics.clear();
    token._skinAuraGraphics.visible = false;
  }

  if (!auraConfig || !auraConfig.enabled || !auraConfig.distance || auraConfig.distance <= 0) {
    return;
  }

  if (!token._skinAuraGraphics) {
    token._skinAuraGraphics = new PIXI.Graphics();
    token.addChildAt(token._skinAuraGraphics, 0);
  }

  const g = token._skinAuraGraphics;
  g.visible = true;
  g.clear();

  const dims = canvas.dimensions;
  if (!dims) return;

  // Cálculo directo en casillas (grid squares)
  const tokenRadiusPx = (Math.max(token.document.width, token.document.height) * dims.size) / 2;
  const auraRadiusPx = tokenRadiusPx + (Number(auraConfig.distance) * dims.size);

  const centerX = (token.document.width * dims.size) / 2;
  const centerY = (token.document.height * dims.size) / 2;

  const fillColor = Color.from(easyUrlPickerSafeColor(auraConfig.color, "#38bdf8")).valueOf();
  const fillAlpha = easyUrlPickerNumber(auraConfig.opacity, 0.25, 0, 1);
  const borderColor = Color.from(easyUrlPickerSafeColor(auraConfig.borderColor, "#38bdf8")).valueOf();
  const borderAlpha = Math.min(1, fillAlpha + 0.35);

  g.lineStyle(3, borderColor, borderAlpha);
  g.beginFill(fillColor, fillAlpha);
  g.drawCircle(centerX, centerY, auraRadiusPx);
  g.endFill();
});

// Copy the actor's active recipe into each new token so other tokens can use different skins.
Hooks.on("preCreateToken", (doc) => {
  const actor = game.actors?.get(doc.actorId) || doc.actor;
  if (!actor || typeof doc.updateSource !== "function" || doc.getFlag(EUP_ID,"activeRecipe")) return;
  const source = doc.texture?.src;
  if (!eupRawSource(source)) return;
  const id = actor.getFlag(EUP_ID,"activeSkinId");
  const recipe = eupDecodeSource(source) || eupActorActiveRecipe(actor,source,id)
    || eupRecipe({rawUrl:eupRawSource(source),isTok:false});
  if (recipe) doc.updateSource({[`flags.${EUP_ID}.activeRecipe`]:recipe});
});
// Sincronizar aura y datos guardados en el Actor real al arrastrar la ficha a cualquier mapa
Hooks.on("createToken", async (tokenDoc) => {
  const baseActor = game.actors?.get(tokenDoc.actorId) || tokenDoc.actor;
  if (!baseActor || !tokenDoc.isOwner) return;

  // No copiar el aura de una skin distinta de la imagen que realmente tiene el token nuevo.
  const src = eupImageKey(tokenDoc.texture?.src);
  const baseSrc = eupImageKey(baseActor.getFlag("world","baseTokenImg"));
  const extras = baseActor.getFlag("world","tokenSkins");
  const matches = Array.isArray(extras) ? extras.filter(s => s && (eupImageKey(typeof s === "string" ? s : s.src) === src || eupRawSource(typeof s === "string" ? s : s.src) === eupRawSource(tokenDoc.texture?.src))) : [];
  const active = baseActor.getFlag(EUP_ID,"activeSkinId");
  const match = matches.find(s=>s.skinId===active) || matches[0];
  const isBase = (src === baseSrc || eupRawSource(tokenDoc.texture?.src) === eupRawSource(baseActor.getFlag("world","baseTokenImg"))) && (!match || active === EUP_BASE);
  if (!tokenDoc.getFlag("world","activeSkinAura")) {
    const aura = isBase ? baseActor.getFlag("world","baseSkinConfig")?.aura : match?.aura;
    await tokenDoc.setFlag("world","activeSkinAura",aura || eupDefaultAura());
  }
  const selectedId = isBase ? EUP_BASE : match?.skinId || EUP_BASE;
  const inherited = eupDecodeSource(tokenDoc.texture?.src) || eupActorActiveRecipe(baseActor,tokenDoc.texture?.src,selectedId);
  const update = {};
  if (!tokenDoc.getFlag(EUP_ID,"activeSkinId")) update[`flags.${EUP_ID}.activeSkinId`] = selectedId;
  if (!tokenDoc.getFlag(EUP_ID,"activeRecipe")) {
    const recipe = inherited || eupRecipe({rawUrl:eupRawSource(tokenDoc.texture?.src),isTok:false});
    if (recipe) update[`flags.${EUP_ID}.activeRecipe`] = recipe;
  }
  if (Object.keys(update).length) await tokenDoc.update(update,{animate:false});
});

// Cambiar manualmente la imagen/tamaño del prototipo crea una nueva referencia base.
// No confundir con los cambios de skin que hace el módulo.
Hooks.on("updateActor", async (actor, changes, options, userId) => {
  if (userId !== game.user.id || options?.easyUrlPickerSkinChange || !actor.isOwner) return;
  const changed = path => Object.prototype.hasOwnProperty.call(changes,path) || foundry.utils.hasProperty(changes,path);
  if (changed(`flags.${EUP_ID}.activeSkinId`)) return;
  const changedImage = changed("prototypeToken.texture.src");
  const changedSize = ["prototypeToken.width","prototypeToken.height","prototypeToken.texture.scaleX","prototypeToken.texture.scaleY"].some(changed);
  if (!changedImage && !changedSize) return;
  if (!actor.getFlag("world","baseTokenImg") && !actor.getFlag(EUP_ID,"originalSize")) return;
  const activeId = actor.getFlag(EUP_ID,"activeSkinId");
  const current = easyUrlPickerSafeImageSource(actor.prototypeToken?.texture?.src);
  const isBase = activeId ? activeId === EUP_BASE : eupImageKey(current) === eupImageKey(actor.getFlag("world","baseTokenImg"));
  if (!changedImage && !isBase) return;
  const size = eupBaseSize(actor);
  const original = actor.getFlag(EUP_ID,"originalSize");
  // Si se cambia la imagen mientras una alternativa está activa, no copiar su tamaño accidentalmente.
  const reference = !isBase && original && !changedSize ? original : size;
  const aura = actor.getFlag("world","baseSkinConfig")?.aura || eupDefaultAura();
  try {
    const update = {[`flags.${EUP_ID}.originalSize`]:reference,"flags.world.baseSkinConfig":{sizeDelta:0,aura}};
    if (changedImage && current) {
      const recipe = eupDecodeSource(current) || eupMatchingRecipe(actor.getFlag(EUP_ID,EUP_BASE_RECIPE),current)
        || eupRecipe({rawUrl:current,isTok:false});
      Object.assign(update,{"flags.world.baseTokenImg":current,[`flags.${EUP_ID}.activeSkinId`]:EUP_BASE,"flags.world.activeSkinAura":aura,
        [`flags.${EUP_ID}.activeRecipe`]:recipe,"flags.world.baseSkinConfig":{sizeDelta:0,aura,recipe}});
    } else if (actor.getFlag("world","baseSkinConfig")?.recipe) update["flags.world.baseSkinConfig"].recipe = actor.getFlag("world","baseSkinConfig").recipe;
    await actor.update(update,{easyUrlPickerSkinChange:true});
  } catch(err) {console.warn("Easy URL Image Picker | Base:",err);}
});

/**
 * ============================================================
 * 2. TOKEN HUD: SELECTOR DE SKINS + CONFIGURACIÓN POR SKIN
 * ============================================================
 */
Hooks.on("renderTokenHUD", (hud, html, data) => {
  const root = html instanceof HTMLElement ? html : html[0];
  if (!root) return;

  const tokenDoc = hud.document ?? hud.object?.document;
  if (!tokenDoc) return;

  // Obtener SIEMPRE el Actor real del directorio (game.actors) y no el sintético temporal del token
  const baseActor = game.actors?.get(tokenDoc.actorId) || tokenDoc.actor;
  const storageDoc = baseActor || tokenDoc;
  const canEdit = storageDoc.isOwner && tokenDoc.isOwner;

  if (root.querySelector(".token-skin-control")) return;

  // La imagen y el tamaño base deben sobrevivir al cambio de skin y a la reapertura del HUD.
  let baseImg = easyUrlPickerSafeImageSource(storageDoc.getFlag("world", "baseTokenImg")
    || baseActor?.prototypeToken?.texture?.src || tokenDoc.texture?.src) || EASY_URL_PICKER_FALLBACK_IMAGE;
  const storedBase = storageDoc.getFlag("world", "baseSkinConfig") || {};
  let rawExtra = storageDoc.getFlag("world", "tokenSkins") ?? tokenDoc.getFlag("world", "tokenSkins") ?? [];
  if (!Array.isArray(rawExtra)) rawExtra = [];
  const currentSrc = tokenDoc.texture?.src || baseImg;
  const legacyAlternateActive = rawExtra.some(item => eupImageKey(typeof item === "string" ? item : item?.src) === eupImageKey(baseActor?.prototypeToken?.texture?.src || currentSrc));
  // Si el código antiguo ya contaminó el prototipo, no podemos recuperar un tamaño original desconocido.
  const legacyBase = Object.keys(storedBase).length ? {width:storedBase.width, height:storedBase.height, scaleX:storedBase.scale, scaleY:storedBase.scale} : null;
  const originalSize = storageDoc.getFlag(EUP_ID,"originalSize") || (legacyBase ?? (legacyAlternateActive ? {width:1,height:1,scaleX:1,scaleY:1} : eupBaseSize(baseActor || tokenDoc)));
  const baseSize = {width:easyUrlPickerNumber(originalSize.width,1,0.5,100),height:easyUrlPickerNumber(originalSize.height,1,0.5,100),scaleX:easyUrlPickerNumber(originalSize.scaleX,1,-10,10)||1,scaleY:easyUrlPickerNumber(originalSize.scaleY,1,-10,10)||1};
  const defaultSkinConfig = () => ({sizeDelta:0, aura:eupDefaultAura()});
  let baseSkinConfig = {...defaultSkinConfig(), ...storedBase, recipe:eupActorBaseRecipe(storageDoc,baseImg), sizeDelta: storedBase.sizeDelta ?? 0};
  let extraSkins = rawExtra.filter(Boolean).map(item => {
    const data = typeof item === "string" ? {src:item} : item;
    const src = easyUrlPickerSafeImageSource(data.src);
    const recipe = eupRecipe(data.recipe);
    return {...defaultSkinConfig(),...data,src,recipe,skinId:typeof data.skinId === "string" && /^[a-zA-Z0-9]{1,32}$/.test(data.skinId) && data.skinId !== EUP_BASE ? data.skinId : eupNewId(),sizeDelta:eupLegacyDelta(data,baseSize)};
  }).filter(skin => skin.src || skin.recipe);
  const getAllSkins = () => [{...baseSkinConfig,src:baseImg,isBase:true,skinId:EUP_BASE},...extraSkins.map(skin=>({...skin,isBase:false}))];
  let allSkins = getAllSkins();
  const activeSkin = () => {
    const src = eupImageKey(tokenDoc.texture?.src);
    const id = tokenDoc.getFlag(EUP_ID,"activeSkinId");
    const skins = getAllSkins();
    return skins.find(s=>s.skinId===id && eupRawSource(s.src)===eupRawSource(tokenDoc.texture?.src)) || skins.find(s=>s.src && eupImageKey(s.src)===src) || skins[0];
  };
  // Guardar el estado base ANTES de modificar el token o el prototipo.
  async function persistBaseline() {
    if (!storageDoc.getFlag(EUP_ID,"originalSize")) await storageDoc.setFlag(EUP_ID,"originalSize",baseSize);
    if (!storageDoc.getFlag("world","baseTokenImg")) await storageDoc.setFlag("world","baseTokenImg",baseImg);
    if (!storageDoc.getFlag("world","baseSkinConfig")) await storageDoc.setFlag("world","baseSkinConfig",baseSkinConfig);
    // IDs estables para datos de versiones anteriores.
    await storageDoc.setFlag("world","tokenSkins",extraSkins);
  }
  const applySkinToToken = async (skinObj) => {
    const lock = storageDoc.uuid || storageDoc.id;
    if (!canEdit || !tokenDoc.isOwner || eupLocks.has(lock)) return false;
    eupLocks.add(lock);
    try {
      const original = easyUrlPickerSafeImageSource(skinObj.src);
      const recipe = eupSkinRecipe(skinObj);
      // Never put a recipe fragment in a local path persisted by Foundry V12.
      const safeSrc = recipe?.isTok ? eupRawSource(recipe.rawUrl) : eupRawSource(original);
      if (!safeSrc) throw new Error(eupText("This skin has no valid image."));
      // Validate the exact composition before touching the token or its prototype.
      await eupValidateTokenSource(recipe?.isTok ? eupEncodeSource(recipe) : safeSrc);
      const activeRecipe = recipe?.isTok ? recipe : eupRecipe({rawUrl:safeSrc,isTok:false});
      await persistBaseline();
      // Migrate legacy recipe-bearing skins lazily, retaining their stable IDs and properties.
      if (skinObj.isBase && original !== safeSrc) {
        baseImg = safeSrc; baseSkinConfig = {...baseSkinConfig,recipe:activeRecipe};
        await storageDoc.setFlag("world","baseTokenImg",baseImg);
        await storageDoc.setFlag("world","baseSkinConfig",baseSkinConfig);
      } else if (!skinObj.isBase) {
        const saved = extraSkins.find(s=>s.skinId===skinObj.skinId);
        if (saved && (saved.src !== safeSrc || !saved.recipe && recipe?.isTok)) {
          saved.src = safeSrc; saved.recipe = activeRecipe;
          await storageDoc.setFlag("world","tokenSkins",extraSkins);
        }
      }
      const {width:widthVal,height:heightVal} = eupSizeForDelta(baseSize,skinObj.sizeDelta);
      const rawAura = skinObj.aura || eupDefaultAura();
      const auraVal = {enabled:rawAura.enabled === true,distance:easyUrlPickerNumber(rawAura.distance,2,0,50),opacity:easyUrlPickerNumber(rawAura.opacity,0.25,0.05,0.95),color:easyUrlPickerSafeColor(rawAura.color,"#eab308"),borderColor:easyUrlPickerSafeColor(rawAura.borderColor,"#facc15")};
      // Restaurar también escala visual y aura, no solo la imagen.
      const update = {"texture.src":safeSrc,"texture.scaleX":baseSize.scaleX,"texture.scaleY":baseSize.scaleY,width:widthVal,height:heightVal,
        "flags.world.activeSkinAura":auraVal,[`flags.${EUP_ID}.activeSkinId`]:skinObj.skinId,[`flags.${EUP_ID}.activeRecipe`]:activeRecipe};
      // Mantener el centro del token al crecer o encogerse (en una cuadrícula cuadrada).
      if (canvas?.grid?.isSquare && canvas.scene?.id === tokenDoc.parent?.id && canvas.dimensions?.size) {
        const px = canvas.dimensions.size;
        update.x = tokenDoc.x + (tokenDoc.width-widthVal)*px/2;
        update.y = tokenDoc.y + (tokenDoc.height-heightVal)*px/2;
      }
      // El fundido nativo mezcla la textura rectangular y la compuesta por PIXI.
      // El fundido final propio se ejecuta desde updateToken/drawToken; no modifica el movimiento habitual.
      await tokenDoc.update(update,{animate:false});
      // El prototipo sigue usando la última skin seleccionada para tokens nuevos; la base queda aparte.
      if (baseActor?.isOwner) await baseActor.update({"prototypeToken.texture.src":safeSrc,"prototypeToken.texture.scaleX":baseSize.scaleX,"prototypeToken.texture.scaleY":baseSize.scaleY,"prototypeToken.width":widthVal,"prototypeToken.height":heightVal,"flags.world.activeSkinAura":auraVal,[`flags.${EUP_ID}.activeSkinId`]:skinObj.skinId,[`flags.${EUP_ID}.activeRecipe`]:activeRecipe},{easyUrlPickerSkinChange:true});
      return true;
    } catch(err) {
      console.error("Easy URL Image Picker | Skin:",err);
      ui.notifications.error(err.message === EUP_TOKEN_ERROR() ? `${err.message} ${EUP_HOST_HELP()}` : (err.message || eupText("Could not apply the skin.")));
      return false;
    } finally { eupLocks.delete(lock); }
  };

  const leftCol = root.querySelector(".col.left");
  if (!leftCol) return;

  const controlWrapper = document.createElement("div");
  controlWrapper.className = "control-icon token-skin-control";
  controlWrapper.title = canEdit ? eupText("Change token skin") : eupText("View token appearance");
  controlWrapper.style.cssText = `
    position: relative;
    display: flex;
    align-items: center;
    justify-content: center;
  `;

  controlWrapper.innerHTML = `
    <i class="fas fa-masks-theater" style="font-size: 18px; line-height: 1; margin: 0;"></i>
    <div class="token-skin-drawer" style="
      display: none;
      position: absolute;
      right: 48px;
      top: 50%;
      transform: translateY(-50%);
      background: rgba(15, 15, 22, 0.96);
      border: 1px solid #eab308;
      border-radius: 8px;
      padding: 6px;
      gap: 6px;
      align-items: center;
      flex-direction: row;
      box-shadow: 0 6px 16px rgba(0, 0, 0, 0.85);
      z-index: 1000;
      white-space: nowrap;
    ">
      <div class="token-skin-list" style="display: flex; flex-direction: row; align-items: center; gap: 6px;"></div>
      <button type="button" class="token-skin-add-btn" title="Add a new skin" style="
        width: 52px;
        height: 52px;
        min-width: 52px;
        border-radius: 6px;
        border: 1px dashed #eab308;
        background: rgba(234, 179, 8, 0.15);
        color: #facc15;
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 18px;
        padding: 0;
        transition: all 0.15s ease;
      ">
        <i class="fas fa-plus" style="pointer-events: none;"></i>
      </button>
      <button type="button" class="token-skin-show-btn" title="Open image viewer" style="
        width: 52px;
        height: 52px;
        min-width: 52px;
        border-radius: 6px;
        border: 1px solid #38bdf8;
        background: rgba(56, 189, 248, 0.15);
        color: #38bdf8;
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 18px;
        padding: 0;
        transition: all 0.15s ease;
      ">
        <i class="fas fa-eye" style="pointer-events: none;"></i>
      </button>
      <button type="button" class="token-skin-config-btn" title="Configure active skin size and aura" style="
        width: 52px;
        height: 52px;
        min-width: 52px;
        border-radius: 6px;
        border: 1px solid #a855f7;
        background: rgba(168, 85, 247, 0.15);
        color: #c084fc;
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 18px;
        padding: 0;
        transition: all 0.15s ease;
      ">
        <i class="fas fa-sliders" style="pointer-events: none;"></i>
      </button>
    </div>
  `;

  leftCol.appendChild(controlWrapper);

  eupLocalizeTree(controlWrapper);
  const drawer = controlWrapper.querySelector(".token-skin-drawer");
  const skinListContainer = controlWrapper.querySelector(".token-skin-list");
  let addBtn = controlWrapper.querySelector(".token-skin-add-btn");
  const showBtn = controlWrapper.querySelector(".token-skin-show-btn");
  let configBtn = controlWrapper.querySelector(".token-skin-config-btn");

  if (!canEdit) {
    addBtn?.remove();
    configBtn?.remove();
    addBtn = null;
    configBtn = null;
  }

  drawer.addEventListener("pointerdown", (ev) => ev.stopPropagation());
  drawer.addEventListener("mousedown", (ev) => ev.stopPropagation());

  const renderSkinThumbnails = () => {
    skinListContainer.replaceChildren();
    allSkins = getAllSkins();

    allSkins.forEach((skinObj, idx) => {
      const isActive = activeSkin().skinId === skinObj.skinId;

      const thumbBtn = document.createElement("div");
      thumbBtn.className = "token-skin-thumb";
      thumbBtn.title = !canEdit
        ? eupText("Token appearance")
        : (idx === 0
          ? eupText("Base skin (Click to equip)")
          : eupText("Skin {index} (Click to equip | Right-click to remove)",{index:idx}));

      thumbBtn.style.cssText = `
        position: relative;
        width: 52px;
        height: 52px;
        min-width: 52px;
        border-radius: 6px;
        overflow: hidden;
        cursor: ${canEdit ? "pointer" : "default"};
        border: 2px solid ${isActive ? "#eab308" : "rgba(255, 255, 255, 0.25)"};
        box-shadow: ${isActive ? "0 0 10px rgba(234, 179, 8, 0.85)" : "none"};
        background: rgba(0, 0, 0, 0.6);
        transition: transform 0.12s ease, border-color 0.12s ease;
      `;

      const thumbImage = document.createElement("img");
      thumbImage.src = easyUrlPickerSafeImageSource(skinObj.src || (skinObj.recipe ? eupEncodeSource(skinObj.recipe) : "")) || EASY_URL_PICKER_FALLBACK_IMAGE;
      thumbImage.alt = eupText("Token skin");
      thumbImage.style.cssText = "width:100%; height:100%; object-fit:cover; display:block; pointer-events:none;";
      thumbBtn.appendChild(thumbImage);
      eupSetHtmlRecipe(thumbImage,eupSkinRecipe(skinObj));

      if (skinObj.aura?.enabled) {
        const auraBadge = document.createElement("span");
        auraBadge.style.cssText = "position:absolute; bottom:2px; right:2px; width:8px; height:8px; border-radius:50%; border:1px solid #fff;";
        auraBadge.style.backgroundColor = easyUrlPickerSafeColor(skinObj.aura.color, "#38bdf8");
        thumbBtn.appendChild(auraBadge);
      }

      if (canEdit) {
        thumbBtn.addEventListener("click", async (ev) => {
          ev.preventDefault();
          ev.stopPropagation();

          await applySkinToToken(skinObj);
          renderSkinThumbnails();
        });

        if (idx > 0) {
          thumbBtn.addEventListener("contextmenu", async (ev) => {
            ev.preventDefault();
            ev.stopPropagation();

            if (eupLocks.has(storageDoc.uuid || storageDoc.id)) return;
            if (activeSkin().skinId === skinObj.skinId && !await applySkinToToken(getAllSkins()[0])) return;
            extraSkins = extraSkins.filter((s) => s.skinId !== skinObj.skinId);
            await storageDoc.setFlag("world", "tokenSkins", extraSkins);

            renderSkinThumbnails();
            ui.notifications.info(eupText("Skin removed from the character sheet."));
          });
        }
      }

      skinListContainer.appendChild(thumbBtn);
    });
  };

  renderSkinThumbnails();

  let hideTimeout = null;
  const openDrawer = () => {
    if (hideTimeout) clearTimeout(hideTimeout);
    drawer.style.display = "flex";
    controlWrapper.classList.add("active");
  };

  const closeDrawerDelayed = () => {
    hideTimeout = setTimeout(() => {
      drawer.style.display = "none";
      controlWrapper.classList.remove("active");
    }, 250);
  };

  controlWrapper.addEventListener("mouseenter", openDrawer);
  controlWrapper.addEventListener("mouseleave", closeDrawerDelayed);

  controlWrapper.addEventListener("click", (ev) => {
    if (ev.target.closest(".token-skin-drawer")) return;
    ev.preventDefault();
    ev.stopPropagation();
    const isVisible = drawer.style.display === "flex";
    if (isVisible) {
      drawer.style.display = "none";
      controlWrapper.classList.remove("active");
    } else {
      openDrawer();
    }
  });

  if (addBtn) {
    addBtn.addEventListener("click", (ev) => {
      ev.preventDefault();
      ev.stopPropagation();

      const FilePickerClass = eupFilePickerClass();
      if (!FilePickerClass) {
        ui.notifications.error(eupText("Could not access the Foundry VTT FilePicker."));
        return;
      }
      const picker = new FilePickerClass({
        type: "image",
        current: tokenDoc.texture?.src || currentSrc,
        document: storageDoc,
        callback: async (selectedPath) => {
          const safeSelectedPath = easyUrlPickerSafeImageSource(selectedPath);
          if (!safeSelectedPath) {
            ui.notifications.warn(eupText("The selected image does not use an allowed path or URL."));
            return;
          }

          if (eupLocks.has(storageDoc.uuid || storageDoc.id)) return;
          const recipe = eupDecodeSource(safeSelectedPath) || eupMatchingRecipe(picker._eupPendingRecipe,safeSelectedPath);
          const source = eupRawSource(safeSelectedPath);
          const visual = recipe?.isTok ? eupEncodeSource(recipe) : source;
          try { await eupValidateTokenSource(visual); }
          catch (error) { ui.notifications.warn(`${error.message} ${EUP_HOST_HELP()}`); return; }
          const existing = extraSkins.find(s=>eupSkinVisualKey(s) === visual);
          if (existing) { ui.notifications.info(eupText("This skin already exists.")); return; }
          await persistBaseline();
          extraSkins.push({...defaultSkinConfig(),skinId:eupNewId(),src:source,recipe});
          await storageDoc.setFlag("world","tokenSkins",extraSkins);
          renderSkinThumbnails();
          ui.notifications.info(eupText("New skin saved to the character sheet."));
        }
      });

      picker._skinTargetDoc = storageDoc;
      picker._isAddingNewSkin = true;
      picker.render(true);
    });
  }

  // Botón Ojo: Abre solo el visor ImagePopout
  showBtn.addEventListener("click", (ev) => {
    ev.preventDefault();
    ev.stopPropagation();

    const activeTexture = easyUrlPickerSafeImageSource(tokenDoc.texture?.src || baseImg) || EASY_URL_PICKER_FALLBACK_IMAGE;
    const tokenTitle = tokenDoc.name || baseActor?.name || "Token";
    const tokenUuid = baseActor?.uuid || tokenDoc.uuid;

    const ModernImagePopout = eupIsV12() ? null : foundry.applications?.apps?.ImagePopout;
    if (ModernImagePopout) {
      const popout = new ModernImagePopout({
        src: activeTexture,
        uuid: tokenUuid,
        window: { title: tokenTitle },
        shareable: true
      });
      popout._eupPreviewRecipe = eupSkinRecipe(activeSkin());
      popout.render(true);
    } else {
      const ClassicImagePopout = eupClassicImagePopoutClass();
      if (typeof ClassicImagePopout !== "function") {
        ui.notifications.error(eupText("Could not open the Foundry VTT image viewer."));
        return;
      }
      const popout = new ClassicImagePopout(activeTexture, {
        title: tokenTitle,
        uuid: tokenUuid
      });
      popout._eupPreviewRecipe = eupSkinRecipe(activeSkin());
      popout.render(true);
    }
  });

  // Botón Config: DialogV2 para configurar Tamaño, Escala y Aura de la Skin Activa
  if (configBtn) {
    configBtn.addEventListener("click", async (ev) => {
      ev.preventDefault();
      ev.stopPropagation();

      let targetSkin = activeSkin();

      const aura = (targetSkin.aura && typeof targetSkin.aura === "object")
        ? targetSkin.aura
        : defaultSkinConfig().aura;
      // PIXI guarda opacidad (alpha); el usuario ajusta transparencia (1-alpha).
      const transparencyPercent = Math.round((1 - easyUrlPickerNumber(aura.opacity, 0.25, 0.05, 0.95)) * 100);

      const content = `
        <div class="eup-skin-dialog skin-config-form">
          <div class="eup-skin-header">
            <img class="skin-config-preview" alt="Skin preview" />
            <div>
              <div class="skin-config-kind"></div>
              <div class="eup-skin-sub">Settings are saved on the character sheet and persist across scenes.</div>
            </div>
          </div>

          <fieldset>
            <legend class="eup-size-legend">Proportional size (grid squares)</legend>
            <label>Adjustment relative to base size</label>
            <input type="number" name="sizeDelta" min="-100" max="49.5" step="any" />
            <small>0 = original; +1 = one square on each side; -0.5 = half a square less in total width.</small>
            <div class="eup-size-preview"></div>
          </fieldset>

          <fieldset>
            <legend class="eup-aura-legend"><i class="fas fa-bahai"></i> Aura settings</legend>
            <label class="eup-inline-check">
              <input type="checkbox" name="auraEnabled" />
              <span>Enable aura for this skin</span>
            </label>
            <div class="eup-grid-two">
              <div>
                <label>Radius (grid squares)</label>
                <input type="number" name="auraDistance" min="0" max="50" step="0.5" />
              </div>
              <div>
                <label class="aura-opacity-label"></label>
                <input type="range" name="auraOpacity" min="5" max="95" step="1" />
              </div>
              <div>
                <label>Fill color</label>
                <input type="color" name="auraColor" />
              </div>
              <div>
                <label>Border color</label>
                <input type="color" name="auraBorderColor" />
              </div>
            </div>
          </fieldset>
        </div>
      `;

      const result = await foundry.applications.api.DialogV2.wait({
        classes: ["eup-modern-dialog"],
        window: { title: eupText("Configure Appearance and Aura"), icon: "fas fa-sliders" },
        position: { width: 380 },
        content: eupLocalizedMarkup(content),
        render: (event, dialog) => {
          const el = eupPickerElement(dialog?.element) || eupPickerElement(event?.target?.element);
          if (!el) return;
          const shell = el.closest(".window-app, .application, .app") || el;
          shell.classList.add("eup-modern-dialog");
          const saveButton = shell.querySelector('button[data-action="save"]');
          const cancelButton = shell.querySelector('button[data-action="cancel"]');
          saveButton?.classList.add("eup-dialog-save");
          cancelButton?.classList.add("eup-dialog-cancel");
          // DialogV2 footer layout differs between Foundry generations.
          // Scope the two-column layout to this dialog's actual action row.
          if (saveButton?.parentElement && saveButton.parentElement === cancelButton?.parentElement) {
            saveButton.parentElement.classList.add("eup-skin-actions");
          }

          const safeTargetSrc = easyUrlPickerSafeImageSource(targetSkin.src || (targetSkin.recipe ? eupEncodeSource(targetSkin.recipe) : "")) || EASY_URL_PICKER_FALLBACK_IMAGE;
          const safeAuraColor = easyUrlPickerSafeColor(aura.color, "#eab308");
          const safeAuraBorderColor = easyUrlPickerSafeColor(aura.borderColor, "#facc15");

          const preview = el.querySelector(".skin-config-preview");
          const kind = el.querySelector(".skin-config-kind");
          const sizeInput = el.querySelector('input[name="sizeDelta"]');
          const sizePreview = el.querySelector('.eup-size-preview');
          const enabledInput = el.querySelector('input[name="auraEnabled"]');
          const distanceInput = el.querySelector('input[name="auraDistance"]');
          const slider = el.querySelector('input[name="auraOpacity"]');
          const label = el.querySelector(".aura-opacity-label");
          const colorInput = el.querySelector('input[name="auraColor"]');
          const borderColorInput = el.querySelector('input[name="auraBorderColor"]');

          if (preview) { preview.src = safeTargetSrc; eupSetHtmlRecipe(preview,eupSkinRecipe(targetSkin)); }
          if (kind) kind.textContent = targetSkin.isBase ? eupText("Base skin") : eupText("Alternative skin");
          if (sizeInput && sizePreview) {
            sizeInput.value = String(targetSkin.sizeDelta ?? 0);
            const showSize = () => { const size = eupSizeForDelta(baseSize,sizeInput.value); sizePreview.textContent = eupText("{width} × {height} grid squares",size); };
            sizeInput.addEventListener("input",showSize); showSize();
          }
          if (enabledInput) enabledInput.checked = Boolean(aura.enabled);
          if (distanceInput) distanceInput.value = String(easyUrlPickerNumber(aura.distance, 2, 0, 50));
          if (slider) slider.value = String(transparencyPercent);
          if (label) label.textContent = eupText("Transparency ({percent}%)",{percent:transparencyPercent});
          if (colorInput) colorInput.value = safeAuraColor;
          if (borderColorInput) borderColorInput.value = safeAuraBorderColor;

          if (slider && label) {
            slider.addEventListener("input", () => {
              label.textContent = eupText("Transparency ({percent}%)",{percent:slider.value});
            });
          }
        },
        buttons: [
          {
            action: "save",
            label: eupText("Save and Apply"),
            icon: "fas fa-check",
            default: true,
            callback: (event, button, dialog) => {
              const dialogRoot = eupPickerElement(dialog?.element) || button?.form;
              const form = dialogRoot?.querySelector(".skin-config-form");
              if (!form) throw new Error(eupText("Could not find the skin configuration form."));
              const fd = new FormData();
              for (const input of form.querySelectorAll("input[name]")) {
                if (input.type !== "checkbox" || input.checked) fd.set(input.name,input.value);
              }
              return {
                sizeDelta: easyUrlPickerNumber(fd.get("sizeDelta"),0,-100,49.5),
                aura: {
                  enabled: fd.get("auraEnabled") === "on",
                  distance: Math.max(0, Number(fd.get("auraDistance")) || 0),
                  opacity: 1 - easyUrlPickerNumber(fd.get("auraOpacity") ?? 75, 75, 5, 95) / 100,
                  color: easyUrlPickerSafeColor(fd.get("auraColor"), "#eab308"),
                  borderColor: easyUrlPickerSafeColor(fd.get("auraBorderColor"), "#facc15")
                }
              };
            }
          },
          {
            action: "cancel",
            label: eupText("Cancel"),
            icon: "fas fa-times"
          }
        ],
        rejectClose: false
      });

      if (!result || result === "cancel") return;

      if (eupLocks.has(storageDoc.uuid || storageDoc.id)) return;
      await persistBaseline();
      if (targetSkin.isBase) {
        baseSkinConfig = { ...baseSkinConfig, ...result };
        await storageDoc.setFlag("world", "baseSkinConfig", baseSkinConfig);
        targetSkin = {...baseSkinConfig, src:baseImg,isBase:true,skinId:EUP_BASE};
      } else {
        const idx = extraSkins.findIndex((s) => s.skinId === targetSkin.skinId);
        if (idx !== -1) {
          extraSkins[idx] = { ...extraSkins[idx], ...result };
          await storageDoc.setFlag("world", "tokenSkins", extraSkins);
          targetSkin = extraSkins[idx];
        }
      }

      if (await applySkinToToken(targetSkin)) {
        renderSkinThumbnails();
        ui.notifications.info(eupText("Skin settings saved to the character sheet."));
      }
    });
  }
});

/**
 * ============================================================
 * 3. FILEPICKER EXTENSION: EASY URL PICKER
 * ============================================================
 */
// Resolve exclusivamente el documento relacionado con este selector. Las
// fichas de sistemas personalizados pueden proporcionar solo un callback.
function eupPickerDocument(value) {
  return value?.uuid && typeof value.getFlag === "function" && typeof value.setFlag === "function" ? value : null;
}
function eupPickerElement(value) {
  if (value instanceof HTMLElement) return value;
  return value?.[0] instanceof HTMLElement ? value[0] : null;
}
function eupComposedAncestors(element) {
  const result = [];
  for (let node = element; node; node = node.parentElement || node.getRootNode?.()?.host || null) {
    if (result.includes(node)) break;
    result.push(node);
  }
  return result;
}
function eupResolvePickerTarget(app, root) {
  const field = eupPickerElement(app.field) || eupPickerElement(app.options?.field);
  const button = eupPickerElement(app.button) || eupPickerElement(app.options?.button);
  let targetPath = app._isAddingNewSkin ? "token.skin" : String(field?.name || field?.getAttribute?.("name") || field?.dataset?.edit || field?.dataset?.field || button?.dataset?.target || (typeof app.options?.field === "string" ? app.options.field : "") || "");
  const direct = [app._skinTargetDoc, app.document, app.options?.document, app.object, app.actor,
    app.parent?.document, app.parent?.object, app.parent?.actor, app.options?.parent?.document, app.options?.parent?.object, app.options?.parent?.actor];
  let doc = direct.map(eupPickerDocument).find(Boolean) || null;
  if (!doc) {
    const anchors = [field, button].filter(Boolean);
    const ancestors = anchors.flatMap(eupComposedAncestors);
    const apps = [...Object.values(ui.windows || {})];
    // V14 ofrece instances(); en versiones anteriores puede no existir.
    const AppV2 = foundry.applications?.api?.ApplicationV2;
    if (typeof AppV2?.instances === "function") apps.push(...AppV2.instances());
    else if (foundry.applications?.instances instanceof Map) apps.push(...foundry.applications.instances.values());
    // Preferir la aplicación más cercana al control que abrió el selector.
    const candidates = apps.filter(a=>a && a !== app).map(a=>({
      doc:eupPickerDocument(a.document) || eupPickerDocument(a.object) || eupPickerDocument(a.actor),
      depth:ancestors.indexOf(eupPickerElement(a.element))
    })).filter(a=>a.doc && a.depth >= 0).sort((a,b)=>a.depth-b.depth);
    doc = candidates[0]?.doc || null;
    if (!doc) {
      for (const el of ancestors) {
        const registered = eupHtmlDocuments.get(el);
        if (registered) { doc = registered; break; }
      }
    }
    if (!doc) {
      for (const el of ancestors) {
        const id = el.id?.match(/^actor-([a-zA-Z0-9]+)$/)?.[1];
        if (id) { doc = eupPickerDocument(game.actors?.get(id)); if (doc) break; }
      }
    }
  }
  // When the native picker exposes the image element itself, infer its exact field.
  if (doc && field?.tagName === "IMG" && (!targetPath || /^(?:portrait|profile[-_]?image|token|token[-_]?image)$/i.test(targetPath))) {
    targetPath = eupPortraitSlot(field,doc) || targetPath;
  }
  const origin = eupClaimClassicPortrait(app,doc,field,button,targetPath) || eupRecoverGestureTarget(app,root,doc,field,button,targetPath);
  if (origin) { doc = origin.doc; targetPath = origin.slot; }
  // An explicitly supplied document is also sufficient when the requested image
  // identifies exactly one of its native image fields (never guess between two).
  if (!targetPath && !field && !button && doc?.isOwner && ["Actor","Item"].includes(doc.documentName)
      && (typeof app.callback === "function" || typeof app.options?.callback === "function")) {
    const source = eupRawSource(app.options?.current || app.current || app.request);
    const portrait = Boolean(source && source === eupRawSource(doc.img));
    const token = Boolean(source && doc.documentName === "Actor" && source === eupRawSource(doc.prototypeToken?.texture?.src));
    if (portrait !== token) targetPath = portrait ? "img" : "prototypeToken.texture.src";
  }
  return {doc,field,targetPath,boundSheet:Boolean(origin && !field && ["img","prototypeToken.texture.src"].includes(targetPath) && doc?.documentName==="Actor" && game.actors?.get(doc.id)===doc),portraitElement:targetPath === "img" ? (origin?.img || (field?.tagName === "IMG" ? field : null)) : null};
}

Hooks.on("renderFilePicker", async (app, html, data) => {
  eupRememberFilePicker(app);
  if (eupObservedFilePicker) eupBindPickerAtRender(eupObservedFilePicker);
  // The compatibility facade and actual implementation can differ in V13/V14.
  // Remember only actual picker classes; do not wrap ApplicationV2 globally.
  if (typeof app?.constructor === "function" && /FilePicker/i.test(app.constructor.name)) eupBindPickerAtRender(app.constructor);
  const root = eupPickerElement(html);
  if (!root) return;

  if (root.querySelector(".url-picker-container")) return;
  if (app.type && !["image","imagevideo","any"].includes(app.type)) return;

  const target = eupResolvePickerTarget(app,root);
  eupPendingGesture = null;
  const {doc, field, targetPath, portraitElement, boundSheet} = target;
  const isTokenField = app._isAddingNewSkin || /prototypeToken|token|texture\.src/i.test(targetPath) || doc?.documentName === "Token";
  const isConfirmedPortrait = !isTokenField && Boolean(doc && ["Actor","Item"].includes(doc.documentName) && targetPath === "img");
  const isActorBase = isTokenField && doc?.documentName === "Actor" && !app._isAddingNewSkin;
  const slot = isActorBase ? "base" : `field:${targetPath || "image"}`;
  const identifiedSlot = Boolean(doc && (targetPath || isActorBase));
  const configKey = `recipe_${eupPathPart(slot)}`;
  const currentImage = field?.value || (isConfirmedPortrait ? portraitElement?.getAttribute("src") || doc.img : "") || app.current || app.options?.current || app.request || "";
  const embedded = eupDecodeSource(currentImage);
  let savedConfig = app._isAddingNewSkin ? {} : (embedded || (identifiedSlot ? doc.getFlag(EUP_ID,configKey) || {} : {}));
  if (!app._isAddingNewSkin && doc?.documentName === "Token") savedConfig = eupMatchingRecipe(doc.getFlag(EUP_ID,"activeRecipe"),currentImage) || savedConfig;
  // Solo recuperar recetas antiguas si corresponden a la imagen del campo.
  const legacyName = doc?.uuid && game.world?.id ? `${eupPathPart(game.world.id)}-${eupPathPart(doc.uuid)}-${eupPathPart(slot)}.png` : "";
  const legacyMatches = legacyName && eupImageKey(currentImage).endsWith("/" + legacyName);
  if (!embedded && savedConfig.rawUrl && savedConfig.rawUrl !== currentImage && !legacyMatches) savedConfig = {};
  if (!savedConfig.rawUrl && !app._isAddingNewSkin) {
    const old = doc?.getFlag("world","easyUrlPickerConfig");
    if (old?.rawUrl && (old.rawUrl === currentImage || (old.isTok && typeof currentImage === "string" && currentImage.includes("/assets/actors/") && currentImage.includes(`/${old.fileName}.png`)))) savedConfig = old;
  }
  if (!savedConfig || typeof savedConfig !== "object" || Array.isArray(savedConfig)) savedConfig = {};

  // 3. Obtener la URL (si es una nueva skin desde el HUD, iniciar limpio para pegar la nueva URL)
  const isAddingNewSkin = targetPath === "token.skin";
  let rawUrl = isAddingNewSkin ? "" : (easyUrlPickerSafeImageSource(savedConfig.rawUrl) || "");

  if (!rawUrl && !isAddingNewSkin) rawUrl = easyUrlPickerSafeImageSource(currentImage) || "";

  // Restaurar estado guardado
  let offsetX = easyUrlPickerNumber(savedConfig.offX, 0, -4096, 4096);
  let offsetY = easyUrlPickerNumber(savedConfig.offY, 0, -4096, 4096);
  let scale = easyUrlPickerNumber(savedConfig.sc, 1.0, 0.5, 2.5);
  let borderWidth = easyUrlPickerNumber(savedConfig.bw, 10, 4, 22);
  let borderStyle = EASY_URL_PICKER_BORDER_STYLES.has(savedConfig.st) ? savedConfig.st : "monocle";
  let borderColor = easyUrlPickerSafeColor(savedConfig.col, "#eab308");
  let isTokenMode = savedConfig.isTok ?? isTokenField;

  let isDragging = false;
  let startX = 0;
  let startY = 0;

  const formGroup = document.createElement("div");
  formGroup.className = eupIsV12() ? "url-picker-container eup-v12" : "url-picker-container";
  formGroup.innerHTML = `
    <label class="url-picker-label">
      <i class="fas fa-images"></i> Easy URL Picker
      <span class="url-picker-target-badge"></span>
    </label>
    
    <div class="eup-storage-option">
      <div class="eup-storage-fields">
        <fieldset class="eup-source-modes">
          <legend>Image source</legend>
          <label><input type="radio" value="url" class="eup-source-choice" /><span class="eup-source-check" aria-hidden="true"></span><span>Use URL</span></label>
          <label><input type="radio" value="paste" class="eup-source-choice" /><span class="eup-source-check" aria-hidden="true"></span><span>Copied Image</span></label>
          <label><input type="radio" value="file" class="eup-source-choice" /><span class="eup-source-check" aria-hidden="true"></span><span>Local File</span></label>
        </fieldset>
        <div class="eup-source-panel" data-eup-source="url" hidden>
          <input type="text" class="eup-source-url" maxlength="4096" placeholder="https://example.com/image.webp" aria-label="Direct image URL" autocomplete="off" spellcheck="false" />
          <small>Use a direct HTTP or HTTPS image link. Compatible URLs do not create image files or embedded image data.</small>
        </div>
        <div class="eup-source-panel" data-eup-source="paste" hidden>
          <small>Copy the actual image (not its address) from a source you may use.</small>
          <textarea class="eup-storage-paste" rows="2" aria-label="Paste an image here" placeholder="Click here and press Ctrl+V / Cmd+V" spellcheck="false"></textarea>
        </div>
        <div class="eup-source-panel" data-eup-source="file" hidden>
          <small>Select a PNG, JPG or WebP image from your computer.</small>
          <div class="eup-storage-file-row">
            <input type="file" class="eup-storage-file" accept="image/png,image/jpeg,image/webp" aria-label="Choose a local image file" />
            <button type="button" class="eup-storage-file-btn">Import file</button>
          </div>
        </div>
        <small class="eup-storage-status" role="status" aria-live="polite"></small>
        <small class="eup-embedded-note">Copied and local images are saved as compressed WebP in document flags only when you select Apply. No image files are uploaded.</small>
      </div>
    </div>

    <div class="url-picker-token-options" style="display:flex;">
      <label class="url-picker-checkbox-label">
        <input type="checkbox" class="url-picker-as-token">
        <i class="fas fa-coins"></i> Format as Circular Token
      </label>

      <div class="url-picker-border-controls">
        <div class="url-picker-control-row">
          <label><i class="fas fa-shield-alt"></i> RPG Themed Designs:</label>
          <select class="url-picker-border-style">
            <option value="monocle">Monocle / High Society Gold</option>
            <option value="none">No Border</option>
            <option value="spikes">Iron Spikes / Thorns</option>
            <option value="fire">Fire / Flaming Aura</option>
            <option value="nature">Vines & Druidic Leaves</option>
            <option value="ice">Ice Crystal / Frost</option>
            <option value="stone">Stone / Ancient Rocks</option>
            <option value="rivets">Bronze Rivets / Plates</option>
            <option value="elven">Elven Filigree / Gold</option>
            <option value="water">Water / Fluid Waves</option>
            <option value="solid">Simple Classic Border</option>
            <option value="double">Double Astrological Ring</option>
            <option value="cogwheel">Arcane Cogwheel</option>
          </select>
        </div>

        <div class="url-picker-control-row">
          <label><i class="fas fa-palette"></i> Color Tone:</label>
          <div class="url-picker-color-group">
            <input type="color" class="url-picker-border-color" />
            <span class="url-picker-color-val"></span>
          </div>
        </div>

        <div class="url-picker-control-row">
          <label><i class="fas fa-arrows-alt-h"></i> Thickness / Relief:</label>
          <div class="url-picker-scale-group">
            <input type="range" class="url-picker-border-width" min="4" max="22" step="1" />
            <span class="url-picker-width-val"></span>
          </div>
        </div>

        <div class="url-picker-control-row">
          <label><i class="fas fa-search-plus"></i> Zoom / Scale:</label>
          <div class="url-picker-scale-group">
            <input type="range" class="url-picker-zoom" min="0.5" max="2.5" step="0.05" />
            <button type="button" class="url-picker-reset-pos" title="Center Position"><i class="fas fa-sync-alt"></i></button>
          </div>
        </div>
        <small class="url-picker-drag-hint"><i class="fas fa-hand-pointer"></i> Click and drag preview to position image</small>
      </div>
    </div>

    <div class="url-picker-preview-wrapper" style="display:flex; flex-direction:column; align-items:center;">
      <img class="url-picker-preview" alt="Preview" />
      <small class="eup-cors-note" role="status" aria-live="polite" hidden></small>
      <small class="eup-storage-note">Canvas and PIXI render in memory. Embedded images: maximum 1280 px / 256 KiB per image.</small>
    </div>
    <div class="url-picker-input-group eup-paste-actions">
      <button type="button" class="url-picker-clear-btn" title="Clear preview"><i class="fas fa-times"></i> Clear</button>
      <button type="button" class="url-picker-btn" title="Apply image"><i class="fas fa-check"></i> Apply</button>
    </div>
  `;

  eupLocalizeTree(formGroup);
  const targetContainer = root.querySelector(".filepicker-body") || root.querySelector("form") || root;
  targetContainer.insertBefore(formGroup, targetContainer.firstChild);

  const targetBadge = formGroup.querySelector(".url-picker-target-badge");
  let imageSource = rawUrl;
  // A draft belongs to this picker only. Closing or replacing it discards it.
  const draftObserver = new MutationObserver(() => {
    if (!formGroup.isConnected) { etmReleaseDraft(imageSource); draftObserver.disconnect(); }
  });
  draftObserver.observe(document.body,{childList:true,subtree:true});
  const btnClear = formGroup.querySelector(".url-picker-clear-btn");
  const btnApply = formGroup.querySelector(".url-picker-btn");
  const imgPreview = formGroup.querySelector(".url-picker-preview");
  const corsNote = formGroup.querySelector(".eup-cors-note");
  const storagePaste = formGroup.querySelector(".eup-storage-paste");
  const storageFile = formGroup.querySelector(".eup-storage-file");
  const storageFileBtn = formGroup.querySelector(".eup-storage-file-btn");
  const storageStatus = formGroup.querySelector(".eup-storage-status");
  let uploading = false;
  let applying = false;
  const sourceChoices = [...formGroup.querySelectorAll(".eup-source-choice")];
  const sourcePanels = [...formGroup.querySelectorAll(".eup-source-panel")];
  const sourceUrl = formGroup.querySelector(".eup-source-url");
  const embeddedNote = formGroup.querySelector(".eup-embedded-note");
  let sourceMode = /^https?:\/\//i.test(eupRawSource(imageSource)) || !imageSource ? "url" : "paste";
  let urlTimer = null;
  const groupName = `eup-source-${eupNewId()}`;
  for (const choice of sourceChoices) choice.name = groupName;
  function syncSourceMode() {
    for (const choice of sourceChoices) {
      choice.checked = choice.value === sourceMode;
      choice.disabled = uploading || applying;
    }
    for (const panel of sourcePanels) panel.hidden = panel.dataset.eupSource !== sourceMode;
    embeddedNote.hidden = sourceMode === "url";
    sourceUrl.disabled = uploading || applying || sourceMode !== "url";
    storagePaste.disabled = uploading || applying || sourceMode !== "paste";
    storageFile.disabled = uploading || applying || sourceMode !== "file";
    storageFileBtn.disabled = uploading || applying || sourceMode !== "file";
  }
  function resetSource() {
    clearTimeout(urlTimer); urlTimer = null;
    etmReleaseDraft(imageSource);
    imageSource = "";
    sourceUrl.value = "";
    storageFile.value = "";
    storageStatus.textContent = "";
    offsetX = 0; offsetY = 0; scale = 1; inputZoom.value = "1";
    void updatePreview("");
  }
  for (const choice of sourceChoices) choice.addEventListener("change", event => {
    event.stopPropagation();
    if (uploading || applying || !choice.checked || choice.value === sourceMode) return;
    resetSource();
    sourceMode = choice.value;
    syncSourceMode();
    if (sourceMode === "url") sourceUrl.focus();
    else if (sourceMode === "paste") storagePaste.focus();
  });
  if (sourceMode === "url") sourceUrl.value = eupRawSource(imageSource);
  function queueUrl() {
    if (sourceMode !== "url" || uploading || applying) return;
    clearTimeout(urlTimer); urlTimer = null;
    const entered = sourceUrl.value.trim();
    const raw = easyUrlPickerSafeImageSource(entered);
    const safe = /^https?:\/\//i.test(raw) ? raw : "";
    const previous = imageSource;
    if (previous === safe && safe && previewUrl === safe) return;
    etmReleaseDraft(previous);
    imageSource = safe;
    // Invalidate in-flight previews before the debounce. Apply stays disabled.
    void updatePreview("");
    storageStatus.textContent = "";
    if (!safe) {
      if (entered) setPreviewState("unavailable", eupText("Enter a valid direct HTTP or HTTPS image URL."));
      return;
    }
    if (previous !== safe) { offsetX = 0; offsetY = 0; scale = 1; inputZoom.value = "1"; }
    setPreviewState("checking");
    urlTimer = setTimeout(() => {
      urlTimer = null;
      if (formGroup.isConnected && sourceMode === "url" && imageSource === safe) void updatePreview(safe);
    }, 350);
  }
  sourceUrl.addEventListener("input", queueUrl);
  sourceUrl.addEventListener("keydown", event => {
    event.stopPropagation();
    if (event.key !== "Enter" || event.isComposing) return;
    event.preventDefault();
    if (!btnApply.disabled) btnApply.click();
    else if (urlTimer !== null) { clearTimeout(urlTimer); urlTimer = null; void updatePreview(imageSource); }
  });
  storagePaste.addEventListener("click", event => {
    event.stopPropagation();
    storagePaste.focus();
  });
  storagePaste.addEventListener("input", () => { storagePaste.value = ""; });
  storagePaste.addEventListener("keydown", event => {
    if (event.key === "Enter") event.preventDefault();
    event.stopPropagation();
  });
  storageFile?.addEventListener("click", event => event.stopPropagation());
  storageFile?.addEventListener("change", event => {
    event.stopPropagation();
    if (uploading || applying || sourceMode !== "file") return;
    storageStatus.textContent = "";
  });
  storageFileBtn?.addEventListener("click", event => {
    event.preventDefault();
    event.stopPropagation();
    if (uploading || applying || sourceMode !== "file") return;
    const file = storageFile?.files?.[0];
    if (!file) { storageStatus.textContent = eupText("Select a PNG, JPG or WebP image file first."); return; }
    void importStorageImage(file);
  });
  // Only handle an explicit paste of actual raster data, never clipboard URLs or HTML.
  storagePaste.addEventListener("paste", event => {
    event.preventDefault(); event.stopPropagation();
    if (uploading || applying || sourceMode !== "paste") return;
    const files = Array.from(event.clipboardData?.files || []);
    const file = files.find(f => ["image/png","image/jpeg","image/webp"].includes(f.type))
      || Array.from(event.clipboardData?.items || []).find(i => i.kind === "file" && ["image/png","image/jpeg","image/webp"].includes(i.type))?.getAsFile();
    if (!file) { storageStatus.textContent = eupText("No image pixels were pasted. Use Copy image, not Copy image address."); return; }
    void importStorageImage(file);
  });
  async function importStorageImage(file) {
    if (uploading || applying) return;
    // A known editable document is required even for an uncropped image.
    const importDoc = doc;
    if (!importDoc?.isOwner || (!isAddingNewSkin && !identifiedSlot)) {
      storageStatus.textContent = eupText("Open an identified editable portrait, token or Multi-Side editor first.");
      console.warn("Easy URL Image Picker | Import target not identified", {
        mode:sourceMode, documentFound:Boolean(importDoc), editable:Boolean(importDoc?.isOwner),
        fieldIdentified:identifiedSlot, originBound:eupClassicPickerOrigins.has(app),
        hasCallback:typeof app.callback === "function" || typeof app.options?.callback === "function",
        capturedGesture:eupPickerGestures.has(app), requestedPaths:eupPickerRequestedSources(app,root).length
      });
      return;
    }
    const previous = imageSource;
    uploading = true;
    storageStatus.textContent = eupText("Compressing image in memory…");
    syncSourceMode();
    btnApply.disabled = btnClear.disabled = true;
    try {
      const local = await etmPrepareImage(file,importDoc);
      if (!formGroup.isConnected || imageSource !== previous) { etmReleaseDraft(local); return; }
      if (local !== previous) etmReleaseDraft(previous);
      imageSource = local;
      requestedCircular = isTokenField || requestedCircular;
      // Reset position for a new image, preserving the chosen border style.
      if (local !== previous) { offsetX = 0; offsetY = 0; scale = 1; inputZoom.value = "1"; }
      await updatePreview(local);
      storageStatus.textContent = eupText("Image ready in memory. Select Apply to save it inside the document.");
      if (storageFile) storageFile.value = "";
    } catch (error) {
      storageStatus.textContent = error.message || eupText("Could not import the copied image.");
      ui.notifications.error(storageStatus.textContent);
    } finally {
      uploading = false;
      btnClear.disabled = false;
      syncApplyButton();
    }
  }
  const chkAsToken = formGroup.querySelector(".url-picker-as-token");
  const selectBorder = formGroup.querySelector(".url-picker-border-style");
  const inputColor = formGroup.querySelector(".url-picker-border-color");
  const colorValLabel = formGroup.querySelector(".url-picker-color-val");
  const inputBorderWidth = formGroup.querySelector(".url-picker-border-width");
  const widthValLabel = formGroup.querySelector(".url-picker-width-val");
  const borderControls = formGroup.querySelector(".url-picker-border-controls");
  const inputZoom = formGroup.querySelector(".url-picker-zoom");
  const btnResetPos = formGroup.querySelector(".url-picker-reset-pos");

  targetBadge.textContent = isAddingNewSkin ? eupText("NEW SKIN") : (isTokenField ? eupText("TOKEN") : eupText("PORTRAIT"));
  chkAsToken.checked = Boolean(isTokenMode);
  borderControls.style.display = isTokenMode ? "flex" : "none";
  selectBorder.value = borderStyle;
  inputColor.value = borderColor;
  colorValLabel.textContent = borderColor.toUpperCase();
  inputBorderWidth.value = String(borderWidth);
  widthValLabel.textContent = `${borderWidth}px`;
  inputZoom.value = String(scale);

  const setCorsNote = (message = "") => {
    if (!corsNote) return;
    const text = String(message || "").trim();
    corsNote.hidden = !text;
    corsNote.textContent = text;
  };

  let requestedCircular = chkAsToken.checked;
  let previewUrl = "";
  let previewState = "idle";
  const applyIcon = btnApply.querySelector("i");
  const applyLabel = document.createTextNode(" " + eupText("Apply"));
  btnApply.replaceChildren(...(applyIcon ? [applyIcon, applyLabel] : [applyLabel]));
  const borderInputs = [selectBorder,inputColor,inputBorderWidth,inputZoom,btnResetPos];
  function syncApplyButton() {
    syncSourceMode();
    btnApply.disabled = uploading || applying || urlTimer !== null || !previewUrl || previewUrl !== eupRawSource(imageSource) || ["checking","restricted","unavailable"].includes(previewState);
  }
  function setPreviewState(state, message = "") {
    previewState = state;
    const blocked = ["original","restricted","unavailable"].includes(state);
    chkAsToken.disabled = blocked;
    chkAsToken.checked = !blocked && requestedCircular;
    borderControls.style.display = chkAsToken.checked ? "flex" : "none";
    for (const input of borderInputs) input.disabled = blocked;
    if (blocked) isDragging = false;
    if (applyIcon) applyIcon.hidden = state === "original" || state === "restricted";
    applyLabel.textContent = state === "original" ? eupText("Use original") : state === "restricted" ? eupText("Unavailable") : " " + eupText("Apply");
    setCorsNote(message);
    syncApplyButton();
  }

  btnClear.addEventListener("click", () => {
    if (uploading || applying) return;
    resetSource();
    if (sourceMode === "url") sourceUrl.focus();
    else if (sourceMode === "paste") storagePaste.focus();
    else storageFile.focus();
  });

  chkAsToken.addEventListener("change", (e) => {
    requestedCircular = e.target.checked;
    borderControls.style.display = e.target.checked ? "flex" : "none";
    updatePreview(imageSource.trim());
  });

  imgPreview.addEventListener("pointerdown", (e) => {
    if (!chkAsToken.checked || e.button !== 0) return;
    e.preventDefault(); isDragging = true;
    const ratio = 512 / Math.max(1,imgPreview.getBoundingClientRect().width);
    startX = e.clientX * ratio - offsetX; startY = e.clientY * ratio - offsetY;
    imgPreview.setPointerCapture(e.pointerId); imgPreview.style.cursor = "grabbing";
  });
  imgPreview.addEventListener("pointermove", (e) => {
    if (!isDragging) return;
    const ratio = 512 / Math.max(1,imgPreview.getBoundingClientRect().width);
    offsetX = easyUrlPickerNumber(e.clientX * ratio - startX,0,-4096,4096);
    offsetY = easyUrlPickerNumber(e.clientY * ratio - startY,0,-4096,4096);
    updatePreview(imageSource.trim());
  });
  const stopDrag = () => {isDragging = false;imgPreview.style.cursor = chkAsToken.checked ? "grab" : "default";};
  imgPreview.addEventListener("pointerup",stopDrag);
  imgPreview.addEventListener("pointercancel",stopDrag);
  imgPreview.addEventListener("lostpointercapture",stopDrag);

  inputZoom.addEventListener("input", (e) => {
    scale = parseFloat(e.target.value);
    updatePreview(imageSource.trim());
  });

  inputBorderWidth.addEventListener("input", (e) => {
    borderWidth = parseInt(e.target.value, 10);
    widthValLabel.textContent = `${borderWidth}px`;
    updatePreview(imageSource.trim());
  });

  btnResetPos.addEventListener("click", () => {
    offsetX = 0;
    offsetY = 0;
    scale = 1.0;
    inputZoom.value = 1.0;
    updatePreview(imageSource.trim());
  });

  selectBorder.addEventListener("change", () => updatePreview(imageSource.trim()));
  
  inputColor.addEventListener("input", (e) => {
    colorValLabel.textContent = e.target.value.toUpperCase();
    updatePreview(imageSource.trim());
  });

  const processImageToken = (srcUrl, style, colorHex, bWidth) =>
    easyUrlPickerRender(srcUrl, style, colorHex, bWidth, scale, offsetX, offsetY);

  let previewRevision = 0;
  const updatePreview = async (url) => {
    if (urlTimer !== null && url) return;
    const revision = ++previewRevision;
    const safeUrl = eupDecodeSource(url)?.rawUrl || easyUrlPickerSafeImageSource(url);
    if (safeUrl !== previewUrl) {
      previewUrl = safeUrl;
      setPreviewState("idle");
    }
    if (!safeUrl || safeUrl.length <= 2) {
      previewUrl = "";
      setPreviewState("idle");
      imgPreview.classList.remove("visible", "token-style");
      imgPreview.removeAttribute("src");
      return;
    }
    // No volver a intentar el render de la misma URL bloqueada al mover controles.
    if (["original","restricted","unavailable"].includes(previewState)) return;
    const showOriginal = () => {
      imgPreview.classList.remove("token-style");
      imgPreview.style.cursor = "default";
      imgPreview.src = etmParseReference(safeUrl) ? (etmImageData(safeUrl) || EASY_URL_PICKER_FALLBACK_IMAGE) : safeUrl;
      imgPreview.classList.add("visible");
    };
    if (!requestedCircular) {
      if (isConfirmedPortrait) {
        setPreviewState("checking");
        const original = await eupLoadImage(safeUrl,false);
        if (revision !== previewRevision || !formGroup.isConnected) return;
        if (original) { setPreviewState("editable"); showOriginal(); }
        else { setPreviewState("unavailable", eupText("Could not load this image. ") + EUP_HOST_HELP()); imgPreview.classList.remove("visible","token-style"); imgPreview.removeAttribute("src"); }
        return;
      }
      // Raw token textures also require CORS; unknown targets are treated conservatively.
      setPreviewState("checking");
      const loaded = await eupLoadImage(safeUrl,true);
      if (revision !== previewRevision || !formGroup.isConnected) return;
      if (loaded) { setPreviewState("editable"); showOriginal(); return; }
      const original = await eupLoadImage(safeUrl,false);
      if (revision !== previewRevision || !formGroup.isConnected) return;
      if (original) { setPreviewState("restricted", EUP_TOKEN_ERROR() + " " + EUP_HOST_HELP()); showOriginal(); }
      else { setPreviewState("unavailable", eupText("Could not load this image. ") + EUP_HOST_HELP()); imgPreview.classList.remove("visible","token-style"); imgPreview.removeAttribute("src"); }
      return;
    }
    setPreviewState("checking");
    imgPreview.classList.add("token-style");
    imgPreview.style.cursor = "grab";
    const canvas = await processImageToken(safeUrl, selectBorder.value, inputColor.value, borderWidth);
    if (revision !== previewRevision || !formGroup.isConnected) return;
    if (canvas) {
      try {
        imgPreview.src = canvas.toDataURL("image/png");
        imgPreview.classList.add("visible");
        setPreviewState("editable");
        return;
      } catch { /* Comprobar si se puede mostrar la imagen original. */ }
    }
    const original = await eupLoadImage(safeUrl, false);
    if (revision !== previewRevision || !formGroup.isConnected) return;
    if (original) {
      if (isConfirmedPortrait) setPreviewState("original", eupText("Dynamic editing is unavailable (usually CORS). Only the original HTML portrait may be used. ") + EUP_HOST_HELP());
      else setPreviewState("restricted", EUP_TOKEN_ERROR() + " " + EUP_HOST_HELP());
      showOriginal();
    } else {
      setPreviewState("unavailable", eupText("Could not load this image. Copy and paste it again or try another image. ") + EUP_HOST_HELP());
      imgPreview.classList.remove("visible", "token-style");
      imgPreview.removeAttribute("src");
    }
  };

  syncApplyButton();
  if (imageSource) updatePreview(imageSource);

  btnApply.addEventListener("click", async (ev) => {
    ev.preventDefault(); ev.stopPropagation();
    if (btnApply.disabled) return;
    const raw = eupDecodeSource(imageSource.trim())?.rawUrl || imageSource.trim();
    if (raw === previewUrl && previewState === "unavailable") {ui.notifications.warn(eupText("Could not load this image. Copy and paste it again or try another image."));return;}
    const config = eupRecipe({rawUrl:raw,offX:offsetX,offY:offsetY,sc:scale,bw:borderWidth,st:selectBorder.value,col:inputColor.value,isTok:chkAsToken.checked});
    if (!config) {ui.notifications.warn(eupText("Choose an image first."));return;}
    if (boundSheet && sourceMode !== "url" && etmParseReference(raw)) {
      const actor = doc, path = targetPath;
      if (!actor || etmParseReference(raw)?.uuid !== actor.uuid) {
        ui.notifications.warn(eupText("The destination changed or is no longer editable. Import the image again.")); return;
      }
      applying = true; syncApplyButton();
      try {
        const resolved = await eupResolveOutput(config,true);
        if (resolved.blocked || resolved.finalUrl !== raw) throw new Error(eupText("Could not apply the image."));
        await eupValidateTokenSource(resolved.dynamic ? eupEncodeSource(config) : raw);
        if (!formGroup.isConnected || imageSource !== raw) return;
        await eupApplyBoundImage(actor,path,raw,resolved.dynamic ? config : {...config,isTok:false});
        ui.notifications.info(eupText("Image applied to the selected character."));
        app.close();
      } catch (error) {
        console.error("Easy URL Image Picker | Bound sheet:",error);
        ui.notifications.error(error.message || eupText("Could not apply the image."));
      } finally { applying = false; syncApplyButton(); }
      return;
    }
    const callback = typeof app.callback === "function" ? app.callback : app.options?.callback;
    const hasTarget = (field && "value" in field) || typeof callback === "function";
    if (!hasTarget) {ui.notifications.warn(eupText("This image picker has no target field or callback."));return;}
    if (doc && !doc.isOwner) {ui.notifications.warn(eupText("You do not have permission to edit this document."));return;}
    if (isAddingNewSkin && !doc?.isOwner) {ui.notifications.warn(eupText("Could not identify the editable actor for this skin."));return;}
    applying = true;
    syncApplyButton();
    try {
      const separate = isAddingNewSkin || (identifiedSlot && (isTokenField || isConfirmedPortrait || !/^https?:\/\//i.test(config.rawUrl)));
      if (config.isTok && !separate && !/^https?:\/\//i.test(config.rawUrl)) {
        throw new Error(eupText("This picker does not identify a document for circular local images. Open the actor's token configuration or add a skin through Multi-Side, or turn off circular formatting."));
      }
      const resolved = await eupResolveOutput(config,separate);
      const finalUrl = resolved.finalUrl;
      if ((eupDecodeSource(imageSource.trim())?.rawUrl || imageSource.trim()) !== raw || !formGroup.isConnected) return;
      if (resolved.blocked) {
        // Si Apply se pulsa antes de acabar la comprobación, no guardar una
        // apariencia diferente sin que el usuario confirme «Use original».
        if (imageSource.trim() === raw || eupDecodeSource(imageSource.trim())?.rawUrl === raw) await updatePreview(raw);
        return;
      }
      if (!finalUrl) throw new Error(eupText("Could not load the image. Copy and paste a usable image."));
      if (!isConfirmedPortrait) await eupValidateTokenSource(resolved.dynamic ? eupEncodeSource(config) : finalUrl);
      if ((eupDecodeSource(imageSource.trim())?.rawUrl || imageSource.trim()) !== raw || !formGroup.isConnected) return;
      if (etmParseReference(finalUrl)) await etmSaveDraft(finalUrl,doc);
      if (isAddingNewSkin) {
        app._eupPendingRecipe = resolved.dynamic ? config : null;
      } else {
        if (identifiedSlot && doc?.isOwner) {
          // Store even a plain recipe so a previous circular setting cannot leak into this source.
          const recipe = resolved.dynamic ? config : {...config,isTok:false};
          // A classic portrait callback may still need its original sheet element.
          // Avoid re-rendering that sheet before the native callback saves the image.
          if (isConfirmedPortrait) await doc.update({[`flags.${EUP_ID}.${configKey}`]:recipe},{render:false});
          else await doc.setFlag(EUP_ID,configKey,recipe);
          if (doc.documentName === "Token") await doc.setFlag(EUP_ID,"activeRecipe",recipe);
          if (isActorBase && eupRawSource(doc.prototypeToken?.texture?.src) === eupRawSource(finalUrl)
              && (!doc.getFlag(EUP_ID,"activeSkinId") || doc.getFlag(EUP_ID,"activeSkinId") === EUP_BASE)) {
            await doc.setFlag(EUP_ID,"activeRecipe",recipe);
            const base = doc.getFlag("world","baseSkinConfig") || {sizeDelta:0,aura:eupDefaultAura()};
            await doc.setFlag("world","baseSkinConfig",{...base,recipe});
          }
          if (isActorBase && !doc.getFlag(EUP_ID,"originalSize") && !doc.getFlag("world","baseTokenImg")) {
            await doc.setFlag(EUP_ID,"originalSize",eupBaseSize(doc));
          }
          // El hook updateActor actualiza la base cuando se guarda el formulario del prototipo.
        }
      }
      if (field && "value" in field) {
        field.value = finalUrl;
        field.dispatchEvent(new Event("change",{bubbles:true}));
      }
      if (typeof callback === "function") {
        // El callback clásico puede usar el selector como segundo argumento.
        if (eupIsV12()) await callback.call(app, finalUrl, app);
        else await callback.call(app, finalUrl);
      }
      if (isConfirmedPortrait && portraitElement?.isConnected && eupRawSource(portraitElement.getAttribute("src")) === eupRawSource(finalUrl)) {
        eupSetHtmlRecipe(portraitElement,resolved.dynamic ? config : null);
      }
      app.close();
    } catch(err) {
      console.error("Easy URL Image Picker | Apply:",err);
      ui.notifications.error(err.message || eupText("Could not apply the image."));
    } finally { applying = false; syncApplyButton(); }
  });
});


// Welcome once per world load (including browser refresh).
Hooks.once("ready", async () => {
  try {
    const DialogV2 = foundry.applications?.api?.DialogV2;
    if (!DialogV2?.wait) return;
    await DialogV2.wait({window:{title:eupText("Welcome to Easy URL Image Picker"),icon:"fas fa-images"},position:{width:480},
      content:eupLocalizedMarkup(`<section class="eup-welcome"><div class="eup-welcome-hero"><i class="fas fa-images"></i><h2>Easy URL Image Picker</h2><p>Version 1.2.0 · by Tostada-Chan</p></div><p>Create and personalize your characters and tokens directly in Foundry VTT.</p><div class="eup-welcome-feature"><i class="fas fa-paste"></i><div><strong>Choose an image source</strong><p>Use a direct image URL, paste a copied image with Ctrl+V or Cmd+V, or import a local PNG, JPG or WebP file. Customize portraits and circular tokens with 13 border options, colors, thickness, zoom and positioning.</p></div></div><div class="eup-welcome-feature"><i class="fas fa-masks-theater"></i><div><strong>Multi-Side skins</strong><p>Switch outfits and forms with a smooth fade. Set individual token sizes and auras, and return to the original appearance at any time.</p></div></div><div class="eup-welcome-feature"><i class="fas fa-shield-alt"></i><div><strong>Embedded images &amp; dynamic rendering</strong><p>Compatible URLs need no extra storage. Copied and local images are saved as compressed WebP in document flags on Apply. Canvas and PIXI render in memory without uploading image files. Embedded images require the module on every client.</p></div></div><p class="eup-welcome-footer">Thanks for using the module! <a href="https://github.com/malensaurio123/Easy-Url-Picker" target="_blank" rel="noopener noreferrer">GitHub &amp; documentation</a></p></section>`),
      buttons:[{action:"start",label:eupText("Get started"),icon:"fas fa-check",default:true}],rejectClose:false});
  } catch (error) { console.warn("Easy URL Image Picker | Welcome:",error); }
});
