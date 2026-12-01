/**
 * ============================================================
 * 1. RENDERIZADO DE AURA PERSONALIZADA EN EL CANVAS (PIXI)
 * ============================================================
 */
Hooks.on("refreshToken", (token) => {
  const baseActor = game.actors?.get(token.document?.actorId) || token.actor;
  const auraConfig = token.document?.getFlag("world", "activeSkinAura")
    || baseActor?.getFlag("world", "activeSkinAura");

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

  const fillColor = Color.from(auraConfig.color || "#38bdf8").valueOf();
  const fillAlpha = Math.max(0, Math.min(1, Number(auraConfig.opacity ?? 0.25)));
  const borderColor = Color.from(auraConfig.borderColor || "#38bdf8").valueOf();
  const borderAlpha = Math.min(1, fillAlpha + 0.35);

  g.lineStyle(3, borderColor, borderAlpha);
  g.beginFill(fillColor, fillAlpha);
  g.drawCircle(centerX, centerY, auraRadiusPx);
  g.endFill();
});

// Sincronizar aura y datos guardados en el Actor real al arrastrar la ficha a cualquier mapa
Hooks.on("createToken", async (tokenDoc) => {
  const baseActor = game.actors?.get(tokenDoc.actorId) || tokenDoc.actor;
  if (!baseActor || !tokenDoc.isOwner) return;

  const savedAura = baseActor.getFlag("world", "activeSkinAura");
  if (savedAura && !tokenDoc.getFlag("world", "activeSkinAura")) {
    await tokenDoc.setFlag("world", "activeSkinAura", savedAura);
  }
});

/**
 * ============================================================
 * 2. TOKEN HUD: SELECTOR DE SKINS + CONFIGURACIÓN POR SKIN
 * ============================================================
 */
Hooks.on("renderTokenHUD", (hud, html, data) => {
  const root = html instanceof HTMLElement ? html : html[0];
  if (!root) return;

  const tokenDoc = hud.document;
  if (!tokenDoc) return;

  // Obtener SIEMPRE el Actor real del directorio (game.actors) y no el sintético temporal del token
  const baseActor = game.actors?.get(tokenDoc.actorId) || tokenDoc.actor;
  const storageDoc = baseActor || tokenDoc;
  const canEdit = storageDoc.isOwner;

  if (root.querySelector(".token-skin-control")) return;

  const baseImg =
    storageDoc.getFlag("world", "baseTokenImg") ||
    baseActor?.prototypeToken?.texture?.src ||
    tokenDoc.texture?.src ||
    "icons/svg/mystery-man.svg";

  if (canEdit && !storageDoc.getFlag("world", "baseTokenImg")) {
    storageDoc.setFlag("world", "baseTokenImg", baseImg).catch(() => {});
  }

  const defaultSkinConfig = () => ({
    width: baseActor?.prototypeToken?.width ?? tokenDoc.width ?? 1,
    height: baseActor?.prototypeToken?.height ?? tokenDoc.height ?? 1,
    scale: baseActor?.prototypeToken?.texture?.scaleX ?? tokenDoc.texture?.scaleX ?? 1,
    aura: {
      enabled: false,
      distance: 2,
      color: "#eab308",
      opacity: 0.25,
      borderColor: "#facc15"
    }
  });

  let rawExtra = storageDoc.getFlag("world", "tokenSkins")
    || tokenDoc.getFlag("world", "tokenSkins")
    || [];
  if (!Array.isArray(rawExtra)) rawExtra = [];

  let extraSkins = rawExtra
    .filter(Boolean)
    .map((item) => typeof item === "string" ? { src: item, ...defaultSkinConfig() } : { ...defaultSkinConfig(), ...item });

  if (canEdit && baseActor && !baseActor.getFlag("world", "tokenSkins") && extraSkins.length > 0) {
    baseActor.setFlag("world", "tokenSkins", extraSkins).catch(() => {});
  }

  let baseSkinConfig = storageDoc.getFlag("world", "baseSkinConfig") || defaultSkinConfig();

  const getAllSkins = () => [
    { src: baseImg, isBase: true, ...baseSkinConfig },
    ...extraSkins.filter((s) => s.src && s.src !== baseImg)
  ];

  let allSkins = getAllSkins();
  const currentSrc = tokenDoc.texture?.src || baseImg;

  // Aplicar skin al token en escena Y persistir en el Actor real (prototypeToken + flags)
  const applySkinToToken = async (skinObj) => {
    const scaleVal = Number(skinObj.scale) || 1;
    const widthVal = Math.max(0.5, Number(skinObj.width) || 1);
    const heightVal = Math.max(0.5, Number(skinObj.height) || 1);
    const auraVal = skinObj.aura || { enabled: false };

    await tokenDoc.update({
      "texture.src": skinObj.src,
      "texture.scaleX": scaleVal,
      "texture.scaleY": scaleVal,
      "width": widthVal,
      "height": heightVal
    });

    await tokenDoc.setFlag("world", "activeSkinAura", auraVal);

    if (baseActor && baseActor.isOwner) {
      await baseActor.update({
        "prototypeToken.texture.src": skinObj.src,
        "prototypeToken.texture.scaleX": scaleVal,
        "prototypeToken.texture.scaleY": scaleVal,
        "prototypeToken.width": widthVal,
        "prototypeToken.height": heightVal
      });
      await baseActor.setFlag("world", "activeSkinAura", auraVal);
    }

    if (tokenDoc.object) {
      tokenDoc.object.refresh();
    }
  };

  const leftCol = root.querySelector(".col.left");
  if (!leftCol) return;

  const controlWrapper = document.createElement("div");
  controlWrapper.className = "control-icon token-skin-control";
  controlWrapper.title = canEdit ? "Cambiar Skin del Token" : "Ver Apariencia del Token";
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
      ${canEdit ? `
      <button type="button" class="token-skin-add-btn" title="Añadir nueva skin (URL / Archivo)" style="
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
      ` : ""}
      <button type="button" class="token-skin-show-btn" title="Abrir visor de imagen" style="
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
      ${canEdit ? `
      <button type="button" class="token-skin-config-btn" title="Configurar tamaño y aura de la skin activa" style="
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
      ` : ""}
    </div>
  `;

  leftCol.appendChild(controlWrapper);

  const drawer = controlWrapper.querySelector(".token-skin-drawer");
  const skinListContainer = controlWrapper.querySelector(".token-skin-list");
  const addBtn = controlWrapper.querySelector(".token-skin-add-btn");
  const showBtn = controlWrapper.querySelector(".token-skin-show-btn");
  const configBtn = controlWrapper.querySelector(".token-skin-config-btn");

  drawer.addEventListener("pointerdown", (ev) => ev.stopPropagation());
  drawer.addEventListener("mousedown", (ev) => ev.stopPropagation());

  const renderSkinThumbnails = () => {
    skinListContainer.innerHTML = "";
    allSkins = getAllSkins();

    allSkins.forEach((skinObj, idx) => {
      const cleanSkin = skinObj.src.split("?")[0];
      const cleanCurrent = (tokenDoc.texture?.src || "").split("?")[0];
      const isActive = cleanSkin === cleanCurrent;

      const thumbBtn = document.createElement("div");
      thumbBtn.className = "token-skin-thumb";
      thumbBtn.title = !canEdit
        ? "Apariencia del token"
        : (idx === 0
          ? "Skin Base (Clic para equipar)"
          : `Skin ${idx} (Clic para equipar | Clic derecho para eliminar)`);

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

      const auraBadge = skinObj.aura?.enabled
        ? `<span style="position:absolute; bottom:2px; right:2px; width:8px; height:8px; border-radius:50%; background:${skinObj.aura.color || "#38bdf8"}; border:1px solid #fff;"></span>`
        : "";

      thumbBtn.innerHTML = `
        <img src="${skinObj.src}" style="width: 100%; height: 100%; object-fit: cover; display: block; pointer-events: none;" />
        ${auraBadge}
      `;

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

            extraSkins = extraSkins.filter((s) => s.src !== skinObj.src);
            await storageDoc.setFlag("world", "tokenSkins", extraSkins);

            if (cleanSkin === cleanCurrent) {
              await applySkinToToken(getAllSkins()[0]);
            }

            renderSkinThumbnails();
            ui.notifications.info("Skin eliminada de la ficha.");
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

      const FilePickerClass = foundry.applications.apps.FilePicker.implementation;
      const picker = new FilePickerClass({
        type: "image",
        current: tokenDoc.texture?.src || currentSrc,
        document: storageDoc,
        callback: async (selectedPath) => {
          if (!selectedPath) return;

          const cleanNew = selectedPath.split("?")[0];
          const existingIdx = extraSkins.findIndex((s) => s.src.split("?")[0] === cleanNew);

          if (existingIdx === -1) {
            extraSkins.push({ src: selectedPath, ...defaultSkinConfig() });
          } else {
            extraSkins[existingIdx].src = selectedPath;
          }

          await storageDoc.setFlag("world", "tokenSkins", extraSkins);
          renderSkinThumbnails();
          ui.notifications.info("Nueva skin guardada en la ficha.");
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

    const activeTexture = tokenDoc.texture?.src || baseImg;
    const tokenTitle = tokenDoc.name || baseActor?.name || "Token";

    const popout = new foundry.applications.apps.ImagePopout({
      src: activeTexture,
      uuid: baseActor?.uuid || tokenDoc.uuid,
      window: { title: tokenTitle },
      shareable: true
    });

    popout.render(true);
  });

  // Botón Config: DialogV2 para configurar Tamaño, Escala y Aura de la Skin Activa
  if (configBtn) {
    configBtn.addEventListener("click", async (ev) => {
      ev.preventDefault();
      ev.stopPropagation();

      const cleanCurrent = (tokenDoc.texture?.src || "").split("?")[0];
      const currentList = getAllSkins();
      let targetSkin = currentList.find((s) => s.src.split("?")[0] === cleanCurrent) || currentList[0];

      const aura = targetSkin.aura || defaultSkinConfig().aura;
      const opacityPercent = Math.round((aura.opacity ?? 0.25) * 100);

      const content = `
        <form class="skin-config-form" style="display:flex; flex-direction:column; gap:12px; padding:4px 0;">
          <div style="display:flex; align-items:center; gap:10px; background:rgba(0,0,0,0.25); padding:8px; border-radius:6px; border:1px solid rgba(255,255,255,0.1);">
            <img src="${targetSkin.src}" style="width:44px; height:44px; border-radius:6px; object-fit:cover; border:1px solid #eab308;" />
            <div>
              <div style="font-weight:bold; font-size:13px;">${targetSkin.isBase ? "Skin Base" : "Skin Alternativa"}</div>
              <div style="font-size:11px; opacity:0.75;">Los cambios se guardan en la ficha y persisten entre mapas</div>
            </div>
          </div>

          <fieldset style="border:1px solid rgba(255,255,255,0.15); border-radius:6px; padding:8px 10px;">
            <legend style="font-size:12px; font-weight:bold; padding:0 6px; color:#facc15;"><i class="fas fa-expand-arrows-alt"></i> Tamaño y Escala del Token</legend>
            <div style="display:grid; grid-template-columns:1fr 1fr 1fr; gap:8px; margin-top:4px;">
              <div>
                <label style="font-size:11px; display:block; margin-bottom:2px;">Ancho (Casillas)</label>
                <input type="number" name="width" value="${targetSkin.width ?? 1}" min="0.5" max="10" step="0.5" style="width:100%;" />
              </div>
              <div>
                <label style="font-size:11px; display:block; margin-bottom:2px;">Alto (Casillas)</label>
                <input type="number" name="height" value="${targetSkin.height ?? 1}" min="0.5" max="10" step="0.5" style="width:100%;" />
              </div>
              <div>
                <label style="font-size:11px; display:block; margin-bottom:2px;">Escala Visual</label>
                <input type="number" name="scale" value="${targetSkin.scale ?? 1}" min="0.2" max="4" step="0.1" style="width:100%;" />
              </div>
            </div>
          </fieldset>

          <fieldset style="border:1px solid rgba(255,255,255,0.15); border-radius:6px; padding:8px 10px;">
            <legend style="font-size:12px; font-weight:bold; padding:0 6px; color:#c084fc;"><i class="fas fa-bahai"></i> Configuración de Aura</legend>
            
            <label style="display:flex; align-items:center; gap:8px; cursor:pointer; margin:4px 0 8px 0; font-size:12px;">
              <input type="checkbox" name="auraEnabled" ${aura.enabled ? "checked" : ""} />
              <span>Activar Aura en esta skin</span>
            </label>

            <div style="display:grid; grid-template-columns:1fr 1fr; gap:8px;">
              <div>
                <label style="font-size:11px; display:block; margin-bottom:2px;">Radio (Casillas)</label>
                <input type="number" name="auraDistance" value="${aura.distance ?? 2}" min="0" max="50" step="0.5" style="width:100%;" />
              </div>
              <div>
                <label class="aura-opacity-label" style="font-size:11px; display:block; margin-bottom:2px;">Transparencia (${opacityPercent}%)</label>
                <input type="range" name="auraOpacity" value="${opacityPercent}" min="5" max="90" step="5" style="width:100%;" />
              </div>
              <div>
                <label style="font-size:11px; display:block; margin-bottom:2px;">Color de Relleno</label>
                <input type="color" name="auraColor" value="${aura.color || "#eab308"}" style="width:100%; height:28px; padding:0; border:none;" />
              </div>
              <div>
                <label style="font-size:11px; display:block; margin-bottom:2px;">Color de Borde</label>
                <input type="color" name="auraBorderColor" value="${aura.borderColor || "#facc15"}" style="width:100%; height:28px; padding:0; border:none;" />
              </div>
            </div>
          </fieldset>
        </form>
      `;

      const result = await foundry.applications.api.DialogV2.wait({
        window: { title: "Configurar Apariencia y Aura", icon: "fas fa-sliders" },
        position: { width: 380 },
        content,
        render: (event, dialog) => {
          const el = dialog?.element || event?.target?.element;
          if (!el) return;
          const slider = el.querySelector('input[name="auraOpacity"]');
          const label = el.querySelector(".aura-opacity-label");
          if (slider && label) {
            slider.addEventListener("input", () => {
              label.textContent = `Transparencia (${slider.value}%)`;
            });
          }
        },
        buttons: [
          {
            action: "save",
            label: "Guardar y Aplicar",
            icon: "fas fa-check",
            default: true,
            callback: (event, button, dialog) => {
              const form = dialog.element.querySelector("form");
              const fd = new FormData(form);
              return {
                width: Math.max(0.5, Number(fd.get("width")) || 1),
                height: Math.max(0.5, Number(fd.get("height")) || 1),
                scale: Math.max(0.2, Number(fd.get("scale")) || 1),
                aura: {
                  enabled: fd.get("auraEnabled") === "on",
                  distance: Math.max(0, Number(fd.get("auraDistance")) || 0),
                  opacity: Math.max(0.05, Math.min(0.95, (Number(fd.get("auraOpacity")) || 25) / 100)),
                  color: fd.get("auraColor") || "#eab308",
                  borderColor: fd.get("auraBorderColor") || "#facc15"
                }
              };
            }
          },
          {
            action: "cancel",
            label: "Cancelar",
            icon: "fas fa-times"
          }
        ],
        rejectClose: false
      });

      if (!result || result === "cancel") return;

      if (targetSkin.isBase) {
        baseSkinConfig = { ...baseSkinConfig, ...result };
        await storageDoc.setFlag("world", "baseSkinConfig", baseSkinConfig);
        targetSkin = { src: baseImg, isBase: true, ...baseSkinConfig };
      } else {
        const idx = extraSkins.findIndex((s) => s.src.split("?")[0] === cleanCurrent);
        if (idx !== -1) {
          extraSkins[idx] = { ...extraSkins[idx], ...result };
          await storageDoc.setFlag("world", "tokenSkins", extraSkins);
          targetSkin = extraSkins[idx];
        }
      }

      await applySkinToToken(targetSkin);
      renderSkinThumbnails();
      ui.notifications.info("Configuración de skin guardada en la ficha.");
    });
  }
});

/**
 * ============================================================
 * 3. FILEPICKER EXTENSION: EASY URL PICKER
 * ============================================================
 */
Hooks.on("renderFilePicker", async (app, html, data) => {
  const root = html instanceof HTMLElement ? html : html[0];
  if (!root) return;

  if (root.querySelector(".url-picker-container")) return;

  const targetPath = app._isAddingNewSkin ? "token.skin" : (app.field?.name || app.options?.field || "");
  const isTokenField = targetPath.includes("prototypeToken") || targetPath.includes("token");

  // 1. Detección precisa del Actor/Token vinculado a ESTE FilePicker en particular
  let doc = app._skinTargetDoc || app.document || app.object || app.options?.document;

  if (!doc || typeof doc.setFlag !== "function") {
    const targetInput = app.field || (app.element ? app.element[0]?.querySelector("input") : null);
    const closestSheet = targetInput ? targetInput.closest(".sheet.actor") : document.querySelector(".sheet.actor:focus-within") || document.querySelector(".sheet.actor");

    if (closestSheet) {
      const actorId = closestSheet.id?.replace("actor-", "") || closestSheet.dataset?.appid;
      if (actorId && game.actors) {
        doc = game.actors.get(actorId) || game.actors.find(a => closestSheet.id.includes(a.id));
      }
    }
  }

  // 2. Leer la configuración ÚNICAMENTE si existe un documento identificado
  let savedConfig = {};
  if (doc && typeof doc.getFlag === "function") {
    savedConfig = doc.getFlag("world", "easyUrlPickerConfig") || {};
  }

  const storageKey = doc?.id ? `easyUrlPicker_${doc.id}` : null;
  if (storageKey && !savedConfig.rawUrl) {
    try {
      const localData = localStorage.getItem(storageKey);
      if (localData) savedConfig = JSON.parse(localData);
    } catch (e) {}
  }

  // 3. Obtener la URL (si es una nueva skin desde el HUD, iniciar limpio para pegar la nueva URL)
  const isAddingNewSkin = targetPath === "token.skin";
  let rawUrl = isAddingNewSkin ? "" : (savedConfig.rawUrl || "");

  if (!rawUrl && !isAddingNewSkin) {
    if (app.field?.value && typeof app.field.value === "string" && app.field.value.startsWith("http")) {
      rawUrl = app.field.value;
    } else if (app.options?.current && typeof app.options.current === "string" && app.options.current.startsWith("http")) {
      rawUrl = app.options.current;
    }
  }

  // Si estamos añadiendo una skin nueva, sugerir un nombre único para no sobrescribir el token base
  const baseDocName = doc?.name ? doc.name.toLowerCase().replace(/[^a-z0-9]/g, "-") : "token-base";
  const defaultFileName = isAddingNewSkin
    ? `${baseDocName}-skin-${Date.now().toString().slice(-4)}`
    : (savedConfig.fileName || baseDocName);

  // Restaurar estado guardado
  let offsetX = savedConfig.offX ?? 0;
  let offsetY = savedConfig.offY ?? 0;
  let scale = savedConfig.sc ?? 1.0;
  let borderWidth = savedConfig.bw ?? 10;
  let borderStyle = savedConfig.st || "monocle";
  let borderColor = savedConfig.col || "#eab308";
  let isTokenMode = savedConfig.isTok ?? true;

  let isDragging = false;
  let startX = 0;
  let startY = 0;

  const formGroup = document.createElement("div");
  formGroup.className = "url-picker-container";
  formGroup.innerHTML = `
    <label class="url-picker-label">
      <i class="fas fa-link"></i> Image Link (URL):
      <span class="url-picker-target-badge">${isAddingNewSkin ? "NEW SKIN" : (isTokenField ? "TOKEN" : "PORTRAIT")}</span>
    </label>
    
    <div class="url-picker-input-group">
      <input type="text" class="url-picker-input" placeholder="https://example.com/image.png" value="${rawUrl}" />
      <button type="button" class="url-picker-clear-btn" title="Clear URL" style="padding: 0 8px; margin-right: 4px;"><i class="fas fa-times"></i></button>
      <button type="button" class="url-picker-btn" title="Apply URL"><i class="fas fa-check"></i> Apply</button>
    </div>

    <!-- Token Options -->
    <div class="url-picker-token-options" style="display:flex;">
      <label class="url-picker-checkbox-label">
        <input type="checkbox" class="url-picker-as-token" ${isTokenMode ? 'checked' : ''}>
        <i class="fas fa-coins"></i> Format as Circular Token
      </label>

      <div class="url-picker-border-controls" style="${isTokenMode ? 'display:flex;' : 'display:none;'}">
        <div class="url-picker-control-row">
          <label><i class="fas fa-shield-alt"></i> RPG Themed Designs:</label>
          <select class="url-picker-border-style">
            <option value="monocle" ${borderStyle === "monocle" ? "selected" : ""}>Monocle / High Society Gold</option>
            <option value="none" ${borderStyle === "none" ? "selected" : ""}>No Border</option>
            <option value="spikes" ${borderStyle === "spikes" ? "selected" : ""}>Iron Spikes / Thorns</option>
            <option value="fire" ${borderStyle === "fire" ? "selected" : ""}>Fire / Flaming Aura</option>
            <option value="nature" ${borderStyle === "nature" ? "selected" : ""}>Vines & Druidic Leaves</option>
            <option value="ice" ${borderStyle === "ice" ? "selected" : ""}>Ice Crystal / Frost</option>
            <option value="stone" ${borderStyle === "stone" ? "selected" : ""}>Stone / Ancient Rocks</option>
            <option value="rivets" ${borderStyle === "rivets" ? "selected" : ""}>Bronze Rivets / Plates</option>
            <option value="elven" ${borderStyle === "elven" ? "selected" : ""}>Elven Filigree / Gold</option>
            <option value="water" ${borderStyle === "water" ? "selected" : ""}>Water / Fluid Waves</option>
            <option value="solid" ${borderStyle === "solid" ? "selected" : ""}>Simple Classic Border</option>
            <option value="double" ${borderStyle === "double" ? "selected" : ""}>Double Astrological Ring</option>
            <option value="cogwheel" ${borderStyle === "cogwheel" ? "selected" : ""}>Arcane Cogwheel</option>
          </select>
        </div>

        <div class="url-picker-control-row">
          <label><i class="fas fa-palette"></i> Color Tone:</label>
          <div class="url-picker-color-group">
            <input type="color" class="url-picker-border-color" value="${borderColor}" />
            <span class="url-picker-color-val">${borderColor.toUpperCase()}</span>
          </div>
        </div>

        <div class="url-picker-control-row">
          <label><i class="fas fa-arrows-alt-h"></i> Thickness / Relief:</label>
          <div class="url-picker-scale-group">
            <input type="range" class="url-picker-border-width" min="4" max="22" step="1" value="${borderWidth}" />
            <span class="url-picker-width-val">${borderWidth}px</span>
          </div>
        </div>

        <div class="url-picker-control-row">
          <label><i class="fas fa-search-plus"></i> Zoom / Scale:</label>
          <div class="url-picker-scale-group">
            <input type="range" class="url-picker-zoom" min="0.5" max="2.5" step="0.05" value="${scale}" />
            <button type="button" class="url-picker-reset-pos" title="Center Position"><i class="fas fa-sync-alt"></i></button>
          </div>
        </div>
        <small class="url-picker-drag-hint"><i class="fas fa-hand-pointer"></i> Click and drag preview to position image</small>
      </div>
    </div>

    <!-- Previsualizador y Nombre de Archivo -->
    <div class="url-picker-preview-wrapper" style="display:flex; flex-direction:column; align-items:center;">
      <img class="url-picker-preview" alt="Preview" />
      
      <div class="url-picker-filename-group" style="margin-top: 10px; display: flex; align-items: center; gap: 6px; width: 100%; max-width: 320px;">
        <label style="font-size: 12px; white-space: nowrap;"><i class="fas fa-file-signature"></i> File Name:</label>
        <input type="text" class="url-picker-filename-input" value="${defaultFileName}" placeholder="token-name" style="flex: 1; height: 26px; font-size: 12px;" />
        <span style="font-size: 12px; color: #888;">.png</span>
      </div>
    </div>
  `;

  const targetContainer = root.querySelector(".filepicker-body") || root.querySelector("form") || root;
  targetContainer.insertBefore(formGroup, targetContainer.firstChild);

  const inputUrl = formGroup.querySelector(".url-picker-input");
  const inputFileName = formGroup.querySelector(".url-picker-filename-input");
  const btnClear = formGroup.querySelector(".url-picker-clear-btn");
  const btnApply = formGroup.querySelector(".url-picker-btn");
  const imgPreview = formGroup.querySelector(".url-picker-preview");
  const chkAsToken = formGroup.querySelector(".url-picker-as-token");
  const selectBorder = formGroup.querySelector(".url-picker-border-style");
  const inputColor = formGroup.querySelector(".url-picker-border-color");
  const colorValLabel = formGroup.querySelector(".url-picker-color-val");
  const inputBorderWidth = formGroup.querySelector(".url-picker-border-width");
  const widthValLabel = formGroup.querySelector(".url-picker-width-val");
  const borderControls = formGroup.querySelector(".url-picker-border-controls");
  const inputZoom = formGroup.querySelector(".url-picker-zoom");
  const btnResetPos = formGroup.querySelector(".url-picker-reset-pos");

  inputUrl.addEventListener("click", () => inputUrl.select());
  inputFileName.addEventListener("click", () => inputFileName.select());

  btnClear.addEventListener("click", () => {
    inputUrl.value = "";
    updatePreview("");
    inputUrl.focus();
  });

  chkAsToken.addEventListener("change", (e) => {
    borderControls.style.display = e.target.checked ? "flex" : "none";
    updatePreview(inputUrl.value.trim());
  });

  imgPreview.addEventListener("mousedown", (e) => {
    if (!chkAsToken.checked) return;
    isDragging = true;
    startX = e.clientX - offsetX;
    startY = e.clientY - offsetY;
    imgPreview.style.cursor = "grabbing";
  });

  window.addEventListener("mousemove", (e) => {
    if (!isDragging) return;
    offsetX = e.clientX - startX;
    offsetY = e.clientY - startY;
    updatePreview(inputUrl.value.trim());
  });

  window.addEventListener("mouseup", () => {
    if (isDragging) {
      isDragging = false;
      imgPreview.style.cursor = "grab";
    }
  });

  inputZoom.addEventListener("input", (e) => {
    scale = parseFloat(e.target.value);
    updatePreview(inputUrl.value.trim());
  });

  inputBorderWidth.addEventListener("input", (e) => {
    borderWidth = parseInt(e.target.value, 10);
    widthValLabel.textContent = `${borderWidth}px`;
    updatePreview(inputUrl.value.trim());
  });

  btnResetPos.addEventListener("click", () => {
    offsetX = 0;
    offsetY = 0;
    scale = 1.0;
    inputZoom.value = 1.0;
    updatePreview(inputUrl.value.trim());
  });

  selectBorder.addEventListener("change", () => updatePreview(inputUrl.value.trim()));
  
  inputColor.addEventListener("input", (e) => {
    colorValLabel.textContent = e.target.value.toUpperCase();
    updatePreview(inputUrl.value.trim());
  });

  const processImageToken = (srcUrl, style, colorHex, bWidth) => {
    return new Promise((resolve) => {
      const img = new Image();
      img.crossOrigin = "Anonymous";
      img.onload = () => {
        const canvas = document.createElement("canvas");
        const ctx = canvas.getContext("2d");
        const size = 512;
        canvas.width = size;
        canvas.height = size;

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

        resolve(canvas);
      };
      img.onerror = () => resolve(null);
      img.src = srcUrl;
    });
  };

  const saveAndOverwriteTokenFile = (canvasObj, customFileName) => {
    return new Promise((resolve) => {
      canvasObj.toBlob(async (blob) => {
        if (!blob) return resolve(null);

        const worldId = game.world.id;
        const folder = `worlds/${worldId}/assets/actors`;
        const cleanName = customFileName.trim().toLowerCase().replace(/[^a-z0-9_-]/g, "-") || "token-base";
        const fileName = `${cleanName}.png`;
        const file = new File([blob], fileName, { type: "image/png" });

        const pickerApp = foundry.applications?.apps?.FilePicker || globalThis.FilePicker;

        try {
          try {
            await pickerApp.createDirectory("data", `worlds/${worldId}/assets`, {}, { notify: false });
          } catch (e1) {}
          try {
            await pickerApp.createDirectory("data", folder, {}, { notify: false });
          } catch (e2) {}

          const uploaded = await pickerApp.upload("data", folder, file, {}, { notify: false });
          const finalPath = (uploaded.path || `${folder}/${fileName}`) + `?t=${Date.now()}`;
          resolve(finalPath);
        } catch (err) {
          console.error("Easy URL Picker | Upload error:", err);
          resolve(null);
        }
      }, "image/png");
    });
  };

  const updatePreview = async (url) => {
    if (url && url.length > 2) {
      if (chkAsToken.checked) {
        imgPreview.classList.add("token-style");
        imgPreview.style.cursor = "grab";
        const canvas = await processImageToken(url, selectBorder.value, inputColor.value, borderWidth);
        if (canvas) imgPreview.src = canvas.toDataURL("image/png");
      } else {
        imgPreview.classList.remove("token-style");
        imgPreview.style.cursor = "default";
        imgPreview.src = url;
      }
      imgPreview.classList.add("visible");
    } else {
      imgPreview.classList.remove("visible");
      imgPreview.src = "";
    }
  };

  if (rawUrl) {
    updatePreview(rawUrl);
  }

  inputUrl.addEventListener("input", (ev) => {
    updatePreview(ev.target.value.trim());
  });

  btnApply.addEventListener("click", async (ev) => {
    ev.preventDefault();
    ev.stopPropagation();

    const typedUrl = inputUrl.value.trim();
    const typedFileName = inputFileName.value.trim() || defaultFileName;

    if (!typedUrl) {
      ui.notifications.warn("Please enter a valid URL.");
      return;
    }

    const configToSave = {
      rawUrl: typedUrl,
      fileName: typedFileName,
      offX: offsetX,
      offY: offsetY,
      sc: scale,
      bw: borderWidth,
      st: selectBorder.value,
      col: inputColor.value,
      isTok: chkAsToken.checked
    };

    if (!isAddingNewSkin && doc && typeof doc.setFlag === "function") {
      try {
        await doc.setFlag("world", "easyUrlPickerConfig", configToSave);
      } catch (err) {
        console.warn("Easy URL Picker | Error saving flags:", err);
      }
    }

    if (!isAddingNewSkin && storageKey) {
      try {
        localStorage.setItem(storageKey, JSON.stringify(configToSave));
      } catch (e) {}
    }

    let finalUrl = typedUrl;
    if (chkAsToken.checked) {
      const canvas = await processImageToken(typedUrl, selectBorder.value, inputColor.value, borderWidth);
      if (canvas) {
        const savedFilePath = await saveAndOverwriteTokenFile(canvas, typedFileName);
        if (savedFilePath) {
          finalUrl = savedFilePath;
        }
      }
    }

    if (app.field && typeof app.field === "object") {
      app.field.value = finalUrl;
      app.field.dispatchEvent(new Event("change", { bubbles: true }));
    }

    if (typeof app.callback === "function") {
      try {
        await app.callback(finalUrl);
      } catch (err) {
        console.warn("Easy URL Picker | Callback exception:", err);
      }
    } else if (app.options && typeof app.options.callback === "function") {
      try {
        await app.options.callback(finalUrl);
      } catch (err) {
        console.warn("Easy URL Picker | options.callback exception:", err);
      }
    }

    app.close();
  });
});