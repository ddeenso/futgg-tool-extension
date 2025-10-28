// Extension FUTGG Ddeen - v3.0 - API VERSION

// ========================================
// CONFIGURATION SERVEUR
// ========================================

const SUPABASE_URL = "https://cvyfkdmjtffsdbyhfovy.supabase.co";
const SUPABASE_KEY =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImN2eWZrZG1qdGZmc2RieWhmb3Z5Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTg4OTQ2ODcsImV4cCI6MjA3NDQ3MDY4N30.qDV0ESPFv3n91IyET4r3HUm1FhsCrKQOazm-MRrc9hk";

const storageKey = "futgg_selected_players";
const filterKey = "futgg_filter_id";
const creatingKey = "futgg_creating_filter";

// Générer un ID unique pour cet onglet
let tabId = null;

function getTabId() {
  if (!tabId) {
    // Créer un ID unique basé sur timestamp + random
    tabId = `tab_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    console.log("🆔 Nouvel ID d'onglet généré:", tabId);
  }
  return tabId;
}

// Générer une clé unique pour cet onglet
function getTabStorageKey() {
  const tabId = getTabId();
  return `futgg_selected_players_${tabId}`;
}

// Mapping des ligues FUT.GG
const LEAGUE_MAPPING = {
  1: "3F Superliga",
  2: "Barclays Women's Super League",
  4: "1A Pro League",
  10: "Eredivisie",
  13: "Premier League",
  14: "EFL Championship",
  16: "Ligue 1 McDonalds",
  17: "Ligue 2 BKT",
  19: "Bundesliga",
  20: "Bundesliga 2",
  31: "Serie A",
  32: "Série BKT",
  39: "Major League Soccer",
  41: "Eliteserien",
  50: "Scottish Premiership",
  53: "La Liga EA Sports",
  54: "La Liga Hypermotion",
  56: "Allsvenskan",
  60: "EFL League One",
  61: "EFL League Two",
  63: "Hellas Liga",
  65: "SSE Airtricity Men's Premier Division",
  66: "PKO Bank Polski Ekstraklasa",
  68: "Trendyol Süper Lig",
  78: "Men's National",
  80: "Österreichische Fußball-Bundesliga",
  83: "K League 1",
  189: "Credit Suisse Super League",
  308: "Liga Portugal",
  317: "Liga Hrvatska",
  319: "Česká Liga",
  322: "Finnliiga",
  330: "SUPERLIGA",
  332: "Ukrayina Liha",
  350: "ROSHN Saudi League",
  351: "Isuzu UTE A League",
  353: "Liga Profesional de Fútbol",
  1003: "CONMEBOL Libertadores",
  1014: "CONMEBOL Sudamericana",
  2012: "Chinese Football Association Super League",
  2076: "3. Liga",
  2118: "Icons",
  2136: "Women's National",
  2149: "Indian Super League",
  2172: "United Emirates League",
  2209: "Liga Colombia",
  2210: "Liga Cyprus",
  2211: "Magyar Liga",
  2215: "Google Pixel Frauen-Bundesliga",
  2216: "Barclays Women's Super League",
  2218: "Arkema Première Ligue",
  2221: "National Women's Soccer League",
  2222: "Liga F",
  2228: "Liga Portugal Feminino",
  2229: "Nederland Vrouwen Liga",
  2230: "Ceska Liga Žen",
  2231: "Schweizer Damen Liga",
  2232: "Sverige Liga",
  2233: "Scottish Women's League",
  2236: "Calcio A Femminile",
  2244: "Liga Azerbaijan",
  2249: "Liga Chile",
};

// Mapping des positions
const POSITION_MAPPING = {
  1: "Gardiens",
  2: "Défenseurs droits",
  3: "Défenseurs centraux",
  5: "Défenseurs gauches",
  7: "Ailiers droits",
  8: "Défenseurs centraux droits",
  10: "Milieux centraux",
  12: "Milieux défensifs centraux",
  14: "Milieux centraux droits",
  16: "Milieux centraux gauches",
  18: "Milieux offensifs centraux",
  21: "Attaquants",
  23: "Ailiers gauches",
  25: "Ailiers droits",
  27: "Attaquants centraux",
  51: "Milieux",
};

// ========================================
// GESTION UTILISATEUR
// ========================================

// Générer un ID utilisateur unique
function generateUserId() {
  return (
    "usr_" + Math.random().toString(36).substr(2, 9) + Date.now().toString(36)
  );
}

// Envoyer des données au serveur Supabase
async function sendToSupabase(endpoint, data) {
  try {
    const response = await fetch(`${SUPABASE_URL}/rest/v1/${endpoint}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        apikey: SUPABASE_KEY,
        Authorization: `Bearer ${SUPABASE_KEY}`,
      },
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    // Vérifier si la réponse contient du JSON avant de parser
    const contentType = response.headers.get("content-type");
    if (contentType && contentType.includes("application/json")) {
      return await response.json();
    } else {
      // Réponse vide ou non-JSON de Supabase (normal)
      return null;
    }
  } catch (error) {
    console.warn("Erreur envoi serveur:", error);
    return null;
  }
}

// Générer un code secret unique
function generateSecretCode() {
  const prefix = "FUT";
  const randomPart1 = Math.random().toString(36).substr(2, 3).toUpperCase();
  const randomPart2 = Math.random().toString(36).substr(2, 3).toUpperCase();
  return `${prefix}-${randomPart1}-${randomPart2}`;
}

// Afficher l'écran de choix du type de compte
function showAccountChoiceScreen() {
  // Créer l'overlay
  const overlay = document.createElement("div");
  overlay.id = "futgg-account-choice-overlay";
  overlay.style.cssText = `
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: rgba(0, 0, 0, 0.8);
    z-index: 10000;
    display: flex;
    align-items: center;
    justify-content: center;
  `;

  // Créer la modal
  const modal = document.createElement("div");
  modal.style.cssText = `
    background: white;
    padding: 30px;
    border-radius: 10px;
    box-shadow: 0 10px 30px rgba(0,0,0,0.3);
    max-width: 450px;
    width: 90%;
    text-align: center;
  `;

  modal.innerHTML = `
    <h2 style="margin: 0 0 20px 0; color: #2c3e50;">🎯 New Futgg Tool</h2>
    <p style="margin: 0 0 30px 0; color: #666; font-size: 16px;">Choisissez votre situation :</p>
    
    <div style="display: flex; flex-direction: column; gap: 15px;">
      <button id="new-account-btn" style="background: #27ae60; color: white; border: none; padding: 15px 25px; border-radius: 8px; font-size: 16px; cursor: pointer; transition: all 0.2s;">
        🆕 Nouveau compte
      </button>
      <button id="existing-account-btn" style="background: #3498db; color: white; border: none; padding: 15px 25px; border-radius: 8px; font-size: 16px; cursor: pointer; transition: all 0.2s;">
        🔑 J'ai déjà un pseudo
      </button>
    </div>
    
    <p style="margin: 20px 0 0 0; color: #999; font-size: 12px;">
      💡 Avec un compte, vous pourrez récupérer vos filtres sur n'importe quel ordinateur !
    </p>
  `;

  overlay.appendChild(modal);
  document.body.appendChild(overlay);

  // Event listeners
  document.getElementById("new-account-btn").addEventListener("click", () => {
    overlay.remove();
    showNewAccountScreen();
  });

  document
    .getElementById("existing-account-btn")
    .addEventListener("click", () => {
      overlay.remove();
      showExistingAccountScreen();
    });

  // Effet hover
  const buttons = modal.querySelectorAll("button");
  buttons.forEach((btn) => {
    btn.addEventListener("mouseenter", () => {
      btn.style.transform = "translateY(-2px)";
      btn.style.boxShadow = "0 4px 12px rgba(0,0,0,0.2)";
    });
    btn.addEventListener("mouseleave", () => {
      btn.style.transform = "translateY(0)";
      btn.style.boxShadow = "none";
    });
  });
}

// Afficher l'écran de création de nouveau compte
function showNewAccountScreen() {
  // Créer l'overlay
  const overlay = document.createElement("div");
  overlay.id = "futgg-new-account-overlay";
  overlay.style.cssText = `
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: rgba(0, 0, 0, 0.8);
    z-index: 10000;
    display: flex;
    align-items: center;
    justify-content: center;
  `;

  // Créer la modal
  const modal = document.createElement("div");
  modal.style.cssText = `
    background: white;
    padding: 30px;
    border-radius: 10px;
    box-shadow: 0 10px 30px rgba(0,0,0,0.3);
    max-width: 450px;
    width: 90%;
    text-align: center;
  `;

  modal.innerHTML = `
    <h2 style="margin: 0 0 20px 0; color: #2c3e50;">🆕 Nouveau compte</h2>
    <p style="margin: 0 0 20px 0; color: #666;">Choisissez votre pseudo :</p>
    <input type="text" id="futgg-new-pseudo-input" placeholder="Votre pseudo" autocomplete="off" 
           style="width: 100% !important; padding: 12px !important; border: 2px solid #ddd !important; border-radius: 6px !important; font-size: 16px !important; margin-bottom: 20px !important; box-sizing: border-box !important; color: #333 !important; background: white !important; font-family: Arial, sans-serif !important; -webkit-text-security: none !important; text-security: none !important;">
    <div id="futgg-new-pseudo-error" style="color: red; margin-bottom: 15px; display: none;">Le pseudo est obligatoire !</div>
    <button id="futgg-new-pseudo-submit" style="background: #27ae60; color: white; border: none; padding: 12px 30px; border-radius: 6px; font-size: 16px; cursor: pointer;">
      ✅ Créer mon compte
    </button>
    <button id="futgg-back-to-choice" style="background: #95a5a6; color: white; border: none; padding: 12px 30px; border-radius: 6px; font-size: 16px; cursor: pointer; margin-top: 10px;">
      ← Retour
    </button>
  `;

  overlay.appendChild(modal);
  document.body.appendChild(overlay);

  // Focus sur l'input
  setTimeout(() => {
    const input = document.getElementById("futgg-new-pseudo-input");
    input.focus();
  }, 100);

  // Event listeners
  document
    .getElementById("futgg-new-pseudo-submit")
    .addEventListener("click", async () => {
      const pseudo = document
        .getElementById("futgg-new-pseudo-input")
        .value.trim();
      const errorDiv = document.getElementById("futgg-new-pseudo-error");
      const submitBtn = document.getElementById("futgg-new-pseudo-submit");

      if (!pseudo) {
        errorDiv.style.display = "block";
        return;
      }

      errorDiv.style.display = "none";
      submitBtn.textContent = "⏳ Création...";
      submitBtn.disabled = true;

      // Générer le code secret
      const secretCode = generateSecretCode();
      const userId = generateUserId();

      // Créer le profil utilisateur
      const userProfile = {
        userId: userId,
        pseudo: pseudo,
        secretCode: secretCode,
        createdAt: Date.now(),
        extensionVersion: "9.0",
      };

      // Sauvegarder localement
      await chrome.storage.local.set({ userProfile });

      // Envoyer au serveur
      await sendToSupabase("users", {
        user_id: userProfile.userId,
        pseudo: userProfile.pseudo,
        secret_code: userProfile.secretCode,
        extension_version: userProfile.extensionVersion,
      });

      // Afficher le code secret
      showSecretCodeScreen(secretCode, pseudo);
      overlay.remove();
    });

  document
    .getElementById("futgg-back-to-choice")
    .addEventListener("click", () => {
      overlay.remove();
      showAccountChoiceScreen();
    });
}

// Afficher l'écran de connexion avec compte existant
function showExistingAccountScreen() {
  // Créer l'overlay
  const overlay = document.createElement("div");
  overlay.id = "futgg-existing-account-overlay";
  overlay.style.cssText = `
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: rgba(0, 0, 0, 0.8);
    z-index: 10000;
    display: flex;
    align-items: center;
    justify-content: center;
  `;

  // Créer la modal
  const modal = document.createElement("div");
  modal.style.cssText = `
    background: white;
    padding: 30px;
    border-radius: 10px;
    box-shadow: 0 10px 30px rgba(0,0,0,0.3);
    max-width: 450px;
    width: 90%;
    text-align: center;
  `;

  modal.innerHTML = `
    <h2 style="margin: 0 0 20px 0; color: #2c3e50;">🔑 Connexion</h2>
    <p style="margin: 0 0 20px 0; color: #666;">Entrez vos identifiants :</p>
    
    <input type="text" id="futgg-existing-pseudo-input" placeholder="Votre pseudo" autocomplete="off" 
           style="width: 100% !important; padding: 12px !important; border: 2px solid #ddd !important; border-radius: 6px !important; font-size: 16px !important; margin-bottom: 15px !important; box-sizing: border-box !important; color: #333 !important; background: white !important; font-family: Arial, sans-serif !important;">
    
    <div style="position: relative; width: 100%; margin-bottom: 20px;">
      <input type="text" id="futgg-secret-code-input" placeholder="ABC-XYZ" autocomplete="off" 
             style="width: 100% !important; padding: 12px 12px 12px 50px !important; border: 2px solid #ddd !important; border-radius: 6px !important; font-size: 16px !important; box-sizing: border-box !important; color: #333 !important; background: white !important; font-family: Arial, sans-serif !important; text-transform: uppercase;">
      <span style="position: absolute; left: 12px; top: 50%; transform: translateY(-50%); color: #999; font-size: 16px; font-family: Arial, sans-serif; pointer-events: none; user-select: none;">FUT-</span>
    </div>
    
    <div id="futgg-existing-error" style="color: red; margin-bottom: 15px; display: none;">Pseudo et code obligatoires !</div>
    
    <button id="futgg-existing-submit" style="background: #3498db; color: white; border: none; padding: 12px 30px; border-radius: 6px; font-size: 16px; cursor: pointer;">
      ✅ Se connecter
    </button>
    
    <button id="futgg-back-to-choice-2" style="background: #95a5a6; color: white; border: none; padding: 12px 30px; border-radius: 6px; font-size: 16px; cursor: pointer; margin-top: 10px;">
      ← Retour
    </button>
  `;

  overlay.appendChild(modal);
  document.body.appendChild(overlay);

  // Focus sur le premier input
  setTimeout(() => {
    document.getElementById("futgg-existing-pseudo-input").focus();
  }, 100);

  // Event listeners
  document
    .getElementById("futgg-existing-submit")
    .addEventListener("click", async () => {
      const pseudo = document
        .getElementById("futgg-existing-pseudo-input")
        .value.trim();
      const secretCodeInput = document
        .getElementById("futgg-secret-code-input")
        .value.trim()
        .toUpperCase();
      const secretCode = `FUT-${secretCodeInput}`;
      const errorDiv = document.getElementById("futgg-existing-error");
      const submitBtn = document.getElementById("futgg-existing-submit");

      if (!pseudo || !secretCodeInput) {
        errorDiv.style.display = "block";
        return;
      }

      errorDiv.style.display = "none";
      submitBtn.textContent = "⏳ Connexion...";
      submitBtn.disabled = true;

      // Vérifier les identifiants avec Supabase
      try {
        const response = await fetch(
          `${SUPABASE_URL}/rest/v1/users?pseudo=eq.${encodeURIComponent(
            pseudo
          )}&secret_code=eq.${encodeURIComponent(secretCode)}`,
          {
            method: "GET",
            headers: {
              apikey: SUPABASE_KEY,
              Authorization: `Bearer ${SUPABASE_KEY}`,
            },
          }
        );

        if (!response.ok) {
          throw new Error(`Erreur de connexion: ${response.status}`);
        }

        const users = await response.json();

        if (users.length === 0) {
          errorDiv.textContent = "Pseudo ou code secret incorrect !";
          errorDiv.style.display = "block";
          submitBtn.textContent = "✅ Se connecter";
          submitBtn.disabled = false;
          return;
        }

        const user = users[0];
        const userProfile = {
          userId: user.user_id, // Utiliser l'ID existant de Supabase
          pseudo: user.pseudo,
          secretCode: user.secret_code,
          createdAt: user.created_at,
          extensionVersion: user.extension_version,
        };

        // Sauvegarder localement
        await chrome.storage.local.set({ userProfile });

        // Récupérer les filtres depuis Supabase
        await loadFiltersFromSupabase(user.user_id);

        // Fermer la modal
        overlay.remove();

        // Initialiser l'extension
        initializeExtension();
      } catch (error) {
        console.error("❌ Erreur de connexion:", error);
        errorDiv.textContent = "Erreur de connexion au serveur";
        errorDiv.style.display = "block";
        submitBtn.textContent = "✅ Se connecter";
        submitBtn.disabled = false;
      }
    });

  document
    .getElementById("futgg-back-to-choice-2")
    .addEventListener("click", () => {
      overlay.remove();
      showAccountChoiceScreen();
    });
}

// Afficher l'écran avec le code secret généré
function showSecretCodeScreen(secretCode, pseudo) {
  // Créer l'overlay
  const overlay = document.createElement("div");
  overlay.id = "futgg-secret-code-overlay";
  overlay.style.cssText = `
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: rgba(0, 0, 0, 0.8);
    z-index: 10000;
    display: flex;
    align-items: center;
    justify-content: center;
  `;

  // Créer la modal
  const modal = document.createElement("div");
  modal.style.cssText = `
    background: white;
    padding: 30px;
    border-radius: 10px;
    box-shadow: 0 10px 30px rgba(0,0,0,0.3);
    max-width: 500px;
    width: 90%;
    text-align: center;
  `;

  modal.innerHTML = `
    <h2 style="margin: 0 0 20px 0; color: #2c3e50;">🎉 Compte créé !</h2>
    <p style="margin: 0 0 20px 0; color: #666;">Bonjour <strong>${pseudo}</strong> !</p>
    
    <div style="background: #f8f9fa; border: 2px solid #28a745; border-radius: 8px; padding: 20px; margin: 20px 0;">
      <h3 style="margin: 0 0 10px 0; color: #28a745;">🔐 Votre code secret :</h3>
      <div style="background: white; border: 1px solid #ddd; border-radius: 6px; padding: 15px; font-family: monospace; font-size: 18px; font-weight: bold; color: #2c3e50; letter-spacing: 1px;">
        ${secretCode}
      </div>
    </div>
    
    <div style="background: #fff3cd; border: 1px solid #ffeaa7; border-radius: 6px; padding: 15px; margin: 20px 0; text-align: left;">
      <h4 style="margin: 0 0 10px 0; color: #856404;">⚠️ Important :</h4>
      <ul style="margin: 0; padding-left: 20px; color: #856404; font-size: 14px;">
        <li>Gardez ce code précieusement !</li>
        <li>Il vous permettra de récupérer vos filtres sur un autre ordinateur</li>
        <li>Notez-le quelque part de sûr</li>
      </ul>
    </div>
    
    <button id="futgg-continue-btn" style="background: #28a745; color: white; border: none; padding: 12px 30px; border-radius: 6px; font-size: 16px; cursor: pointer;">
      ✅ Continuer
    </button>
  `;

  overlay.appendChild(modal);
  document.body.appendChild(overlay);

  // Event listener
  document
    .getElementById("futgg-continue-btn")
    .addEventListener("click", () => {
      overlay.remove();
      initializeExtension();
    });
}

// Vérifier si l'utilisateur est configuré
async function checkUserSetup() {
  const result = await chrome.storage.local.get("userProfile");

  if (!result.userProfile) {
    // Première utilisation - afficher l'écran de choix de compte
    showAccountChoiceScreen();
    return false;
  }

  return true;
}

// Mettre à jour un filtre dans Supabase
async function updateFilterInSupabase(filterId, filterData) {
  try {
    const userProfile = await chrome.storage.local.get("userProfile");
    if (!userProfile.userProfile) {
      throw new Error("Pas de profil utilisateur");
    }

    // D'abord, récupérer l'ID Supabase du filtre
    const response = await fetch(
      `${SUPABASE_URL}/rest/v1/filters?user_id=eq.${encodeURIComponent(
        userProfile.userProfile.userId
      )}&filter_name=eq.${encodeURIComponent(filterData.name)}`,
      {
        method: "GET",
        headers: {
          apikey: SUPABASE_KEY,
          Authorization: `Bearer ${SUPABASE_KEY}`,
        },
      }
    );

    if (!response.ok) {
      throw new Error(`Erreur récupération filtre: ${response.status}`);
    }

    const filters = await response.json();
    if (filters.length === 0) {
      throw new Error("Filtre non trouvé dans Supabase");
    }

    const supabaseFilterId = filters[0].id;

    // Mettre à jour le filtre
    const updateResponse = await fetch(
      `${SUPABASE_URL}/rest/v1/filters?id=eq.${supabaseFilterId}`,
      {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          apikey: SUPABASE_KEY,
          Authorization: `Bearer ${SUPABASE_KEY}`,
        },
        body: JSON.stringify({
          filter_name: filterData.name,
          filter_url: filterData.url,
          exclusions: filterData.exclusions,
          bot_settings: filterData.botSettings || {},
          last_used: new Date().toISOString(),
        }),
      }
    );

    if (!updateResponse.ok) {
      throw new Error(`Erreur mise à jour: ${updateResponse.status}`);
    }

    return true;
  } catch (error) {
    console.error("❌ Erreur mise à jour filtre Supabase:", error);
    return false;
  }
}

// Charger les données d'un filtre pour l'édition
async function loadFilterDataForEditing(filterId, nameInput, descriptionInput) {
  try {
    const localFilters = await chrome.storage.local.get("savedFilters");
    const filters = localFilters.savedFilters || {};
    const filterData = filters[filterId];

    if (filterData) {
      nameInput.value = filterData.name || "";
      descriptionInput.value = filterData.description || "";
    }
  } catch (error) {
    console.error("❌ Erreur chargement données filtre:", error);
  }
}

// Afficher la modal de sauvegarde de filtre
function showSaveFilterModal(editingFilterId = null, currentFilterData = null) {
  // Créer l'overlay
  const overlay = document.createElement("div");
  overlay.id = "futgg-save-filter-overlay";
  overlay.style.cssText = `
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: rgba(0, 0, 0, 0.8);
    z-index: 10000;
    display: flex;
    align-items: center;
    justify-content: center;
  `;

  // Créer la modal
  const modal = document.createElement("div");
  modal.style.cssText = `
    background: white;
    padding: 30px;
    border-radius: 10px;
    box-shadow: 0 10px 30px rgba(0,0,0,0.3);
    max-width: 500px;
    width: 90%;
    text-align: left;
  `;

  const isEditing = editingFilterId !== null;
  const modalTitle = isEditing
    ? "✏️ Mettre à jour le filtre"
    : "💾 Sauvegarder le filtre";
  const buttonText = isEditing ? "🔄 Mettre à jour" : "💾 Sauvegarder";

  modal.innerHTML = `
    <h2 style="margin: 0 0 20px 0; color: #2c3e50; text-align: center;">${modalTitle}</h2>
    
    <div style="margin-bottom: 15px;">
      <label style="display: block; margin-bottom: 5px; font-weight: bold; color: #333;">Nom du filtre :</label>
      <input type="text" id="filter-name-input" placeholder="Ex: Défenseurs Premier League" 
             style="width: 100%; padding: 10px; border: 2px solid #ddd; border-radius: 6px; font-size: 14px; box-sizing: border-box; color: #333; background: white;">
    </div>
    
    <div style="margin-bottom: 20px;">
      <label style="display: block; margin-bottom: 5px; font-weight: bold; color: #333;">Description (optionnel) :</label>
      <textarea id="filter-description-input" placeholder="Ex: DC/DG Premier League < 50K" 
                style="width: 100%; height: 60px; padding: 10px; border: 2px solid #ddd; border-radius: 6px; font-size: 14px; box-sizing: border-box; color: #333; background: white; resize: vertical;"></textarea>
    </div>
    
    <div id="filter-save-error" style="color: red; margin-bottom: 15px; display: none;">Le nom du filtre est obligatoire !</div>
    
    ${
      isEditing && currentFilterData
        ? `
    <div style="background: #e8f4fd; border: 1px solid #bee5eb; border-radius: 6px; padding: 12px; margin-bottom: 15px; font-size: 13px; color: #0c5460;">
      <strong>🔄 Mise à jour complète :</strong><br>
      • URL actuelle : <span style="font-family: monospace; background: rgba(0,0,0,0.1); padding: 2px 4px; border-radius: 3px;">${
        currentFilterData.url
          ? currentFilterData.url.substring(0, 50) + "..."
          : "N/A"
      }</span><br>
      • Exclusions : <span style="color: #28a745;">${
        currentFilterData.exclusions ? currentFilterData.exclusions.length : 0
      } carte(s)</span><br>
      • Paramètres bot : <span style="color: #17a2b8;">${
        currentFilterData.botSettings ? "Configurés" : "Par défaut"
      }</span>
    </div>
    `
        : ""
    }
    
    <div style="text-align: center;">
      <button id="filter-save-cancel" style="background: #95a5a6; color: white; border: none; padding: 10px 20px; border-radius: 6px; font-size: 14px; cursor: pointer; margin-right: 10px;">
        ❌ Annuler
      </button>
      <button id="filter-save-confirm" style="background: #27ae60; color: white; border: none; padding: 10px 20px; border-radius: 6px; font-size: 14px; cursor: pointer;">
        ${buttonText}
      </button>
    </div>
  `;

  overlay.appendChild(modal);
  document.body.appendChild(overlay);

  // Gérer les événements
  const nameInput = document.getElementById("filter-name-input");
  const descriptionInput = document.getElementById("filter-description-input");

  // Pré-remplir les champs si on est en mode édition
  if (isEditing) {
    if (currentFilterData) {
      // Utiliser les données actuelles capturées
      nameInput.value = currentFilterData.name || "";
      descriptionInput.value = currentFilterData.description || "";
    } else {
      // Utiliser les données stockées (mode édition simple)
      loadFilterDataForEditing(editingFilterId, nameInput, descriptionInput);
    }
  }

  // Focus sur l'input nom
  setTimeout(() => {
    document.getElementById("filter-name-input").focus();
  }, 100);
  const cancelBtn = document.getElementById("filter-save-cancel");
  const confirmBtn = document.getElementById("filter-save-confirm");
  const errorDiv = document.getElementById("filter-save-error");

  // Annuler
  cancelBtn.addEventListener("click", () => {
    overlay.remove();
  });

  // Fermer en cliquant sur l'overlay
  overlay.addEventListener("click", (e) => {
    if (e.target === overlay) {
      overlay.remove();
    }
  });

  // Sauvegarder
  const saveFilter = async () => {
    const filterName = nameInput.value.trim();

    if (!filterName) {
      errorDiv.style.display = "block";
      return;
    }

    errorDiv.style.display = "none";
    confirmBtn.textContent = "⏳ Sauvegarde...";
    confirmBtn.disabled = true;

    // Utiliser les données actuelles si disponibles, sinon capturer
    let filterData;
    if (isEditing && currentFilterData) {
      // Mode mise à jour avec données actuelles : utiliser les données capturées
      filterData = {
        ...currentFilterData,
        name: filterName,
        description: descriptionInput.value.trim(),
      };
    } else {
      // Mode création ou édition simple : capturer les données actuelles
      filterData = await captureCurrentFilter(
        filterName,
        descriptionInput.value.trim()
      );
    }

    if (filterData) {
      // Sauvegarder localement
      const localFilters = await chrome.storage.local.get("savedFilters");
      const filters = localFilters.savedFilters || {};

      let filterId;
      if (isEditing) {
        // Mode mise à jour : utiliser l'ID existant
        filterId = editingFilterId;
        filters[filterId] = filterData;
      } else {
        // Mode création : générer un nouvel ID
        filterId = `filter_${Date.now()}`;
        filters[filterId] = filterData;
      }

      await chrome.storage.local.set({ savedFilters: filters });

      // Envoyer au serveur
      const userProfile = await chrome.storage.local.get("userProfile");
      if (userProfile.userProfile) {
        try {
          if (isEditing) {
            // Mode mise à jour : utiliser PATCH
            const result = await updateFilterInSupabase(filterId, filterData);
            if (result) {
              console.log(
                "✅ Filtre mis à jour sur Supabase:",
                filterData.name
              );
            } else {
              console.warn(
                "⚠️ Échec mise à jour Supabase pour:",
                filterData.name
              );
            }
          } else {
            // Mode création : utiliser POST
            const result = await sendToSupabase("filters", {
              user_id: userProfile.userProfile.userId,
              pseudo: userProfile.userProfile.pseudo,
              filter_name: filterData.name,
              filter_url: filterData.url,
              exclusions: filterData.exclusions,
              bot_settings: filterData.botSettings || {},
            });

            if (result) {
              console.log(
                "✅ Filtre sauvegardé sur Supabase:",
                filterData.name
              );
            } else {
              console.warn(
                "⚠️ Échec sauvegarde Supabase pour:",
                filterData.name
              );
            }
          }
        } catch (error) {
          console.error("❌ Erreur sauvegarde Supabase:", error);
        }
      } else {
        console.warn(
          "⚠️ Pas de profil utilisateur pour sauvegarder sur Supabase"
        );
      }

      console.log("✅ Filtre sauvegardé:", filterData.name);
      overlay.remove();

      // Recharger la liste des filtres
      await loadSavedFiltersList();

      // Mettre à jour le compteur de filtres
      await updateFiltersCount();
    } else {
      confirmBtn.textContent = "💾 Sauvegarder";
      confirmBtn.disabled = false;
    }
  };

  confirmBtn.addEventListener("click", saveFilter);
  nameInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
      saveFilter();
    }
  });
}

// Capturer les données du filtre actuel
async function captureCurrentFilter(name, description) {
  try {
    // 1. URL actuelle avec paramètres de filtre
    const currentUrl = window.location.href;

    // 2. Exclusions manuelles
    const exclusions = Object.keys(loadStorage());

    // 3. Réglages bot (si disponibles)
    let botSettings = {};
    const botStatusMessage = document.getElementById("bot-status-message");
    if (botStatusMessage && botStatusMessage.innerHTML.includes("Prix MIN")) {
      // Extraire les réglages du message d'analyse
      const htmlContent = botStatusMessage.innerHTML;
      const minPriceMatch = htmlContent.match(/Prix MIN : (\d+)/);
      const maxPriceMatch = htmlContent.match(/Prix MAX : (\d+)/);

      if (minPriceMatch && maxPriceMatch) {
        botSettings = {
          minPrice: parseInt(minPriceMatch[1]),
          maxPrice: parseInt(maxPriceMatch[1]),
        };
      }
    }

    return {
      name: name,
      description: description,
      url: currentUrl,
      exclusions: exclusions,
      botSettings: botSettings,
      createdAt: Date.now(),
    };
  } catch (error) {
    console.error("❌ Erreur capture filtre:", error);
    return null;
  }
}

// Charger la liste des filtres sauvegardés
async function loadSavedFiltersList() {
  const select = document.getElementById("saved-filters-list");
  if (!select) return;

  // Vider les options existantes
  select.innerHTML = '<option value="">Sélectionner un filtre...</option>';

  try {
    // Charger les filtres locaux
    const localFilters = await chrome.storage.local.get("savedFilters");
    const filters = localFilters.savedFilters || {};

    Object.entries(filters).forEach(([filterId, filterData]) => {
      const option = document.createElement("option");
      option.value = filterId;
      option.textContent = `${filterData.name} ${
        filterData.description ? "- " + filterData.description : ""
      }`;
      select.appendChild(option);
    });

    if (Object.keys(filters).length === 0) {
      const option = document.createElement("option");
      option.value = "";
      option.textContent = "Aucun filtre sauvegardé";
      option.disabled = true;
      select.appendChild(option);
    }
  } catch (error) {
    console.error("❌ Erreur chargement filtres:", error);
  }

  // Mettre à jour le compteur de filtres
  await updateFiltersCount();

  // Sélectionner le filtre chargé s'il y en a un
  await selectLoadedFilter();

  // Mettre à jour l'interface utilisateur
  await updateFilterUI();
}

// Sélectionner le filtre chargé dans le menu déroulant
async function selectLoadedFilter() {
  const select = document.getElementById("saved-filters-list");
  if (!select) return;

  try {
    // Récupérer l'ID du filtre chargé depuis localStorage
    const loadedFilterId = localStorage.getItem("loadedFilterId");

    if (loadedFilterId) {
      // Vérifier que ce filtre existe dans la liste
      const option = select.querySelector(`option[value="${loadedFilterId}"]`);
      if (option) {
        select.value = loadedFilterId;
        // Définir l'ID du filtre chargé dans cet onglet
        currentLoadedFilterId = loadedFilterId;
        console.log(
          "✅ Filtre chargé sélectionné dans le menu:",
          option.textContent
        );
      } else {
        console.warn(
          "⚠️ Filtre chargé non trouvé dans la liste:",
          loadedFilterId
        );
      }

      // Nettoyer le localStorage
      localStorage.removeItem("loadedFilterId");
    }

    // Mettre à jour l'interface après la sélection
    await updateFilterUI();
  } catch (error) {
    console.error("❌ Erreur sélection filtre chargé:", error);
  }
}

// Variable globale pour tracker l'état du filtre chargé dans cet onglet
let currentLoadedFilterId = null;

// Réinitialiser l'état du filtre chargé
function resetLoadedFilterState() {
  currentLoadedFilterId = null;
  console.log("🔄 État du filtre réinitialisé");
}

// Mettre à jour l'interface utilisateur selon l'état du filtre
async function updateFilterUI() {
  console.log("🔄 updateFilterUI appelée");

  const select = document.getElementById("saved-filters-list");
  const saveButton = document.getElementById("futgg-save-filter");
  const actionsTitle = document.getElementById("actions-title");

  console.log("Éléments trouvés:", {
    select: !!select,
    saveButton: !!saveButton,
    actionsTitle: !!actionsTitle,
  });

  if (!select || !saveButton || !actionsTitle) {
    console.warn("⚠️ Éléments DOM non trouvés, abandon de updateFilterUI");
    return;
  }

  // Vérifier si on est sur une page de joueurs avec des paramètres de filtre
  const currentUrl = window.location.href;
  const isOnPlayersPage = currentUrl.includes("fut.gg/players");
  const hasFilterParams =
    currentUrl.includes("rarity_id") ||
    currentUrl.includes("positions") ||
    currentUrl.includes("league_id");

  console.log("État du filtre:", {
    currentLoadedFilterId,
    currentUrl,
    isOnPlayersPage,
    hasFilterParams,
  });

  if (currentLoadedFilterId && isOnPlayersPage) {
    // Un filtre est chargé dans cet onglet
    try {
      const localFilters = await chrome.storage.local.get("savedFilters");
      const filters = localFilters.savedFilters || {};
      const filterData = filters[currentLoadedFilterId];

      if (filterData) {
        // Mettre à jour le bouton
        saveButton.textContent = "🔄 Mettre à jour Filtre";
        saveButton.style.background = "#f39c12"; // Orange pour mise à jour

        // Mettre à jour le titre
        actionsTitle.textContent = `⚙️ Actions - ${filterData.name}`;

        // S'assurer que le bon filtre est sélectionné dans le menu
        select.value = currentLoadedFilterId;

        console.log(
          "✅ Interface mise à jour pour le filtre:",
          filterData.name
        );
      }
    } catch (error) {
      console.error("❌ Erreur mise à jour UI:", error);
    }
  } else {
    // Aucun filtre chargé ou pas sur une page de joueurs
    saveButton.textContent = "💾 Sauvegarder Filtre";
    saveButton.style.background = "#27ae60"; // Vert pour création
    actionsTitle.textContent = "⚙️ Actions";

    // Réinitialiser la sélection si pas de filtre chargé
    if (!select.value) {
      select.value = "";
    }

    console.log("✅ Interface réinitialisée (mode création)");
  }
}

// Gérer la sauvegarde ou mise à jour d'un filtre
async function handleSaveOrUpdateFilter() {
  // Vérifier si un filtre est actuellement chargé dans cet onglet
  const currentUrl = window.location.href;
  const isOnPlayersPage = currentUrl.includes("fut.gg/players");

  if (currentLoadedFilterId && isOnPlayersPage) {
    // Un filtre est chargé → mode mise à jour
    await editSelectedFilter();
  } else {
    // Aucun filtre chargé → mode création
    showSaveFilterModal();
  }
}

// Modifier un filtre sélectionné
async function editSelectedFilter() {
  // Utiliser l'ID du filtre chargé dans cet onglet
  const filterId = currentLoadedFilterId;

  if (!filterId) {
    console.warn("⚠️ Aucun filtre chargé pour modification");
    return;
  }

  try {
    const localFilters = await chrome.storage.local.get("savedFilters");
    const filters = localFilters.savedFilters || {};
    const filterData = filters[filterId];

    if (!filterData) {
      console.error("❌ Filtre non trouvé:", filterId);
      return;
    }

    console.log("✏️ Modification du filtre:", filterData.name);

    // Afficher une confirmation avant de capturer l'état actuel
    const confirmUpdate = confirm(
      `🔄 Mettre à jour le filtre "${filterData.name}" ?\n\n` +
        `Cela va capturer :\n` +
        `• L'URL actuelle de la page\n` +
        `• Les exclusions manuelles actuelles\n` +
        `• Les paramètres du bot actuels\n\n` +
        `Continuer ?`
    );

    if (!confirmUpdate) {
      console.log("❌ Mise à jour annulée par l'utilisateur");
      return;
    }

    // Capturer l'état actuel de la page
    const currentFilterData = await captureCurrentFilter(
      filterData.name, // Garder le nom existant
      filterData.description || "" // Garder la description existante
    );

    if (currentFilterData) {
      console.log(
        "✅ État actuel capturé, ouverture du modal de confirmation..."
      );

      // Ouvrir le modal en mode édition avec les données actuelles
      showSaveFilterModal(filterId, currentFilterData);
    } else {
      console.error("❌ Impossible de capturer l'état actuel");
    }
  } catch (error) {
    console.error("❌ Erreur modification filtre:", error);
  }
}

// Charger un filtre sélectionné
async function loadSelectedFilter() {
  const select = document.getElementById("saved-filters-list");
  const filterId = select.value;

  if (!filterId) {
    console.warn("⚠️ Aucun filtre sélectionné");
    return;
  }

  try {
    const localFilters = await chrome.storage.local.get("savedFilters");
    const filters = localFilters.savedFilters || {};
    const filterData = filters[filterId];

    if (!filterData) {
      console.error("❌ Filtre non trouvé:", filterId);
      return;
    }

    console.log("🔄 Chargement du filtre:", filterData.name);

    // 1. Stocker les données temporaires pour la redirection
    localStorage.setItem(
      "tempFilterExclusions",
      JSON.stringify(filterData.exclusions || [])
    );
    localStorage.setItem("tempFilterData", JSON.stringify(filterData));

    // 2. Définir l'ID du filtre chargé dans cet onglet
    currentLoadedFilterId = filterId;
    localStorage.setItem("loadedFilterId", filterId); // Garder pour la sélection du menu

    // 3. Rediriger vers l'URL du filtre
    window.location.href = filterData.url;
  } catch (error) {
    console.error("❌ Erreur chargement filtre:", error);
  }
}

// Supprimer un filtre sélectionné
async function deleteSelectedFilter() {
  const select = document.getElementById("saved-filters-list");
  const filterId = select.value;

  if (!filterId) {
    console.warn("⚠️ Aucun filtre sélectionné pour suppression");
    return;
  }

  try {
    const localFilters = await chrome.storage.local.get("savedFilters");
    const filters = localFilters.savedFilters || {};
    const filterData = filters[filterId];

    if (!filterData) {
      console.error("❌ Filtre non trouvé:", filterId);
      return;
    }

    // Supprimer du stockage local
    delete filters[filterId];
    await chrome.storage.local.set({ savedFilters: filters });

    console.log("🗑️ Filtre supprimé:", filterData.name);

    // Recharger la liste
    await loadSavedFiltersList();

    // Mettre à jour le compteur de filtres
    await updateFiltersCount();
  } catch (error) {
    console.error("❌ Erreur suppression filtre:", error);
  }
}

// Mettre à jour l'interface selon l'état du filtre chargé
function updateFilterInterface(filterData = null) {
  const title = document.getElementById("assistant-bot-title");
  const analyzeBtn = document.getElementById("analyze-and-configure");
  const excludedTitle = document.getElementById("excluded-cards-title");

  if (filterData) {
    // Filtre chargé - mettre à jour les titres et le bouton
    title.textContent = `🧠 Assistant Bot - ${filterData.name}`;
    analyzeBtn.textContent = "🔄 Vérifier la mise à jour de l'analyse";

    if (excludedTitle) {
      excludedTitle.textContent = `🚫 Carte(s) exclue(s) - ${filterData.name}`;
    }

    // Stocker les données du filtre pour référence
    localStorage.setItem("currentLoadedFilter", JSON.stringify(filterData));

    // Charger automatiquement les réglages bot si disponibles
    if (
      filterData.botSettings &&
      filterData.botSettings.minPrice &&
      filterData.botSettings.maxPrice
    ) {
      setTimeout(() => {
        autoLoadBotSettings(filterData.botSettings);
      }, 2000); // Délai pour laisser le temps à la page de se charger
    }
  } else {
    // Aucun filtre - état par défaut
    title.textContent = "🧠 Assistant Bot";
    analyzeBtn.textContent = "🎯 Analyser et configurer";

    if (excludedTitle) {
      excludedTitle.textContent = "🚫 Carte(s) exclue(s)";
    }

    localStorage.removeItem("currentLoadedFilter");
  }
}

// Mettre à jour toutes les listes d'exclusions
function updateAllExclusionLists() {
  // Mettre à jour les exclusions manuelles
  updateManualExclusionsList();

  // Mettre à jour les exclusions automatiques si disponibles
  updateAutomaticExclusionsList();

  // Mettre à jour la liste des cartes à exclure manuellement
  updateCardsToExcludeList();
}

// 🔴 Mettre à jour la liste des cartes à exclure manuellement
function updateCardsToExcludeList() {
  const section = document.getElementById("cards-to-exclude-section");
  const list = document.getElementById("cards-to-exclude-list");

  if (!section || !list) return;

  // Récupérer les données stockées globalement
  if (!window.lastBotAnalysis || !window.lastBotAnalysis.cardsToExcludeList) {
    section.style.display = "none";
    return;
  }

  const cardsToExclude = window.lastBotAnalysis.cardsToExcludeList;

  if (cardsToExclude.length === 0) {
    section.style.display = "none";
    return;
  }

  // Afficher la section
  section.style.display = "block";

  // Générer la liste HTML
  list.innerHTML = cardsToExclude
    .map((card) => {
      return `<div style="margin-bottom: 6px; padding: 6px; background: rgba(255,255,255,0.1); border-radius: 4px;">
      <strong>${card.name}</strong><br>
      <span style="font-size: 10px; color: #ffcccc;">
        fMax: ${formatPrice(card.fMax)} &lt; Prix MAX<br>
        ${card.reason}
      </span>
    </div>`;
    })
    .join("");
}

// Mettre à jour la liste des exclusions automatiques (cartes pièges avec fMax < Prix MIN)
function updateAutomaticExclusionsList() {
  const automaticExclusionsList = document.getElementById(
    "automatic-exclusions-list"
  );
  if (!automaticExclusionsList) return;

  // Récupérer les cartes dangereuses (pièges) depuis l'analyse
  if (!window.lastBotAnalysis || !window.lastBotAnalysis.dangerousCardsList) {
    automaticExclusionsList.textContent = "Aucune exclusion automatique";
    return;
  }

  const dangerousCards = window.lastBotAnalysis.dangerousCardsList;

  if (dangerousCards.length > 0) {
    automaticExclusionsList.innerHTML = dangerousCards
      .map((cardInfo) => `• ${cardInfo}`)
      .join("<br>");
  } else {
    automaticExclusionsList.textContent = "Aucune exclusion automatique";
  }
}

// Charger automatiquement les réglages bot d'un filtre
async function autoLoadBotSettings(botSettings) {
  console.log("🤖 Chargement automatique des réglages bot:", botSettings);

  try {
    // 1. Appliquer les réglages
    currentBotThreshold = botSettings.maxPrice;

    // 2. Faire un vrai recalcul pour avoir toutes les stats
    const result = await calculateOptimalBotSettings();

    if (result.success) {
      const { recommendations, analysis } = result;

      // Stocker les données pour la liste des cartes à exclure ET le Prix MIN pour le grisage
      window.lastBotAnalysis = {
        ...analysis,
        minPrice: recommendations.minPrice,
        maxPrice: recommendations.maxPrice,
      };

      // 3. Mettre à jour les listes d'exclusions
      // Note: Le grisage et les bordures sont déjà appliqués dans calculateOptimalBotSettings()
      setTimeout(() => {
        updateAllExclusionLists();
      }, 500);

      // 5. Afficher les réglages complets dans l'interface
      const botStatusMessage = document.getElementById("bot-status-message");
      const botStatus = document.getElementById("bot-status");

      if (botStatusMessage && botStatus) {
        botStatus.style.display = "block";

        let statusHTML = `
          <strong>✅ Réglages du filtre chargés automatiquement !</strong><br>
          Prix MIN : ${recommendations.minPrice}<br>
          Prix MAX : ${recommendations.maxPrice}<br>
          Bénéfice minimum : ${formatPrice(
            recommendations.guaranteedProfit
          )}<br>
          <br>
          📌 1ère carte snipable : ${
            recommendations.referenceCard?.playerName || "Inconnue"
          } (${formatPrice(
          recommendations.referenceCard?.marketPrice || 0
        )})<br>
          <br>
          📊 ${analysis.totalCards} cartes analysées<br>
          🎯 ${analysis.snipableCards} cartes snipables<br>
          🔴 ${analysis.dangerousCards} carte(s) grisée(s)<br>
          🚫 ${analysis.outOfRangeCards} carte(s) hors filtre
        `;

        // Ajouter la liste des cartes hors filtre si nécessaire
        if (analysis.outOfRangeCards > 0) {
          statusHTML += `<br><br><div style="background: rgba(158, 158, 158, 0.1); padding: 8px; border-radius: 4px; margin: 5px 0;">
            <strong>🚫 Cartes hors filtre :</strong><br>
            <small>• ${analysis.outOfRangeCardsList.join("<br>• ")}</small>
          </div>`;
        }

        statusHTML += `<br><br><small>💡 Cliquez sur "Vérifier la mise à jour" pour recalculer</small>`;

        botStatusMessage.innerHTML = statusHTML;
      }
    } else {
      // Fallback si le recalcul échoue
      const botStatusMessage = document.getElementById("bot-status-message");
      const botStatus = document.getElementById("bot-status");

      if (botStatusMessage && botStatus) {
        botStatus.style.display = "block";

        let statusHTML = `
          <strong>✅ Réglages du filtre chargés automatiquement !</strong><br>
          Prix MIN : ${botSettings.minPrice}<br>
          Prix MAX : ${botSettings.maxPrice}<br>
          <br>
          <small>⚠️ Recalcul complet en cours...</small>
        `;

        botStatusMessage.innerHTML = statusHTML;
      }
    }

    console.log(
      "✅ Réglages bot appliqués automatiquement avec stats complètes"
    );
  } catch (error) {
    console.error("❌ Erreur chargement auto réglages bot:", error);
  }
}

// Réappliquer les exclusions temporaires après chargement de page
function applyTempExclusions() {
  const tempExclusions = localStorage.getItem("tempFilterExclusions");
  const tempFilterData = localStorage.getItem("tempFilterData");

  if (tempExclusions) {
    try {
      const exclusions = JSON.parse(tempExclusions);
      const saved = loadStorage();

      // Ajouter les exclusions du filtre chargé
      exclusions.forEach((playerId) => {
        saved[playerId] = true;
      });

      saveToStorage(saved);
      localStorage.removeItem("tempFilterExclusions");

      console.log("✅ Exclusions du filtre appliquées:", exclusions.length);

      // Réinjecter les checkboxes pour appliquer visuellement
      setTimeout(() => {
        injectCheckboxes(false, false, true);
      }, 1000);
    } catch (error) {
      console.error("❌ Erreur application exclusions temporaires:", error);
      localStorage.removeItem("tempFilterExclusions");
    }
  }

  // Mettre à jour l'interface avec les données du filtre
  if (tempFilterData) {
    try {
      const filterData = JSON.parse(tempFilterData);
      setTimeout(() => {
        updateFilterInterface(filterData);
      }, 1500); // Délai pour laisser l'interface se charger
      localStorage.removeItem("tempFilterData");
    } catch (error) {
      console.error("❌ Erreur chargement données filtre:", error);
      localStorage.removeItem("tempFilterData");
    }
  }
}

// Vérifier s'il y a un filtre à charger depuis l'URL
async function checkForFilterInURL() {
  try {
    const urlParams = new URLSearchParams(window.location.search);
    const futggFilter = urlParams.get("futgg_filter");

    if (!futggFilter) {
      console.log("🔍 Aucun filtre à charger depuis l'URL");
      return;
    }

    console.log("🔗 Filtre détecté dans l'URL, chargement automatique...");

    // Décoder les paramètres du filtre
    const filterParams = new URLSearchParams(futggFilter);
    const filterId = filterParams.get("filterId");
    const filterName = filterParams.get("filterName");
    const filterUrl = filterParams.get("filterUrl");
    const exclusions = JSON.parse(filterParams.get("exclusions") || "[]");
    const botSettings = JSON.parse(filterParams.get("botSettings") || "{}");
    const manualExclusions = JSON.parse(
      filterParams.get("manualExclusions") || "{}"
    );

    console.log("📋 Données du filtre:", {
      filterId,
      filterName,
      filterUrl,
      exclusions: exclusions.length,
      botSettings: Object.keys(botSettings).length,
      manualExclusions: Object.keys(manualExclusions).length,
    });

    // Créer l'objet filtre
    const filterData = {
      id: filterId,
      name: filterName,
      url: filterUrl,
      exclusions: exclusions,
      botSettings: botSettings,
      manualExclusions: manualExclusions,
      createdAt: Date.now(),
    };

    // Charger le filtre automatiquement
    await loadFilterFromDashboard(filterData);

    // Nettoyer l'URL pour enlever les paramètres
    const cleanUrl = window.location.origin + window.location.pathname;
    window.history.replaceState({}, document.title, cleanUrl);
  } catch (error) {
    console.error("❌ Erreur chargement filtre depuis URL:", error);
  }
}

// Charger un filtre depuis le dashboard
async function loadFilterFromDashboard(filterData) {
  try {
    console.log("🔄 Chargement automatique du filtre:", filterData.name);

    // 1. Appliquer les exclusions manuelles
    if (
      filterData.manualExclusions &&
      Object.keys(filterData.manualExclusions).length > 0
    ) {
      const saved = loadStorage();
      Object.assign(saved, filterData.manualExclusions);
      saveToStorage(saved);
      console.log(
        "✅ Exclusions manuelles appliquées:",
        Object.keys(filterData.manualExclusions).length
      );
    }

    // 2. Appliquer les réglages du bot
    if (
      filterData.botSettings &&
      Object.keys(filterData.botSettings).length > 0
    ) {
      await autoLoadBotSettings(filterData.botSettings);
      console.log("✅ Réglages bot appliqués");
    }

    // 3. Définir le filtre comme chargé
    currentLoadedFilterId = filterData.id;
    localStorage.setItem("loadedFilterId", filterData.id);

    // 4. Mettre à jour l'interface
    setTimeout(() => {
      updateFilterUI();
      updateAllExclusionLists();
    }, 1000);

    console.log("✅ Filtre chargé avec succès depuis le dashboard !");
  } catch (error) {
    console.error("❌ Erreur chargement filtre dashboard:", error);
  }
}

// Initialiser l'extension après configuration
function initializeExtension() {
  const isInFilter = window.location.href.includes("/filters/");

  // Réinitialiser l'état du filtre chargé au démarrage
  resetLoadedFilterState();

  // Nettoyer les anciennes clés de stockage
  cleanupOldStorageKeys();

  // Afficher l'ID de l'onglet pour débogage
  console.log("🆔 Extension initialisée pour l'onglet:", getTabId());

  setTimeout(async () => {
    injectSidePanel(isInFilter);
    setupFilterObserver();

    // Appliquer les exclusions temporaires si présentes
    applyTempExclusions();

    // Vérifier s'il y a un filtre à charger depuis l'URL
    await checkForFilterInURL();

    // Charger la liste des filtres
    loadSavedFiltersList();

    // Mettre à jour l'interface utilisateur
    setTimeout(() => {
      updateFilterUI();
    }, 1500);
  }, 1000);
}

function waitForImages() {
  return new Promise((resolve) => {
    const check = setInterval(() => {
      const imgs = document.querySelectorAll(
        'img[src*="futgg-player-item-card"]'
      );
      if (imgs.length > 0) {
        clearInterval(check);
        resolve(imgs);
      }
    }, 500);
  });
}

// Cache pour stocker les fourchettes des joueurs
const priceRangeCache = {};

// 🎯 SYSTÈME DE GRISAGE PERSISTANT
const grayedCards = new Set(); // IDs des cartes grisées par fourchette
let currentBotThreshold = 10250; // Seuil actuel du bot

// Style de grisage unifié
const GRAYING_STYLE = {
  filter: "grayscale(80%) brightness(0.6)",
  opacity: "0.7",
};

// 🚀 NOUVELLE FONCTION ULTRA-SIMPLE avec l'API fut.gg
async function getPlayerPriceRange(playerId, playerName) {
  // Vérifier le cache d'abord
  if (priceRangeCache[playerId]) {
    return priceRangeCache[playerId];
  }

  try {
    // 🎯 UTILISER L'API OFFICIELLE fut.gg avec timeout
    const apiUrl = `https://www.fut.gg/api/fut/player-prices/26/${playerId}/`;

    // 🛡️ TIMEOUT CONTROLLER pour éviter les blocages
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 5000); // 5 secondes max

    const response = await fetch(apiUrl, {
      method: "GET",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
        Referer: `https://www.fut.gg/players/${playerId}/26-${playerId}/`,
        "User-Agent":
          "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0.0.0 Safari/537.36",
      },
      mode: "cors",
      credentials: "include",
      signal: controller.signal, // Ajout du signal d'abort
    });

    clearTimeout(timeoutId); // Annuler le timeout si succès

    if (!response.ok) {
      throw new Error(`API Error: ${response.status} ${response.statusText}`);
    }

    // Vérifier si la réponse contient du JSON avant de parser
    const contentType = response.headers.get("content-type");
    if (!contentType || !contentType.includes("application/json")) {
      throw new Error(`Réponse non-JSON reçue de l'API fut.gg: ${contentType}`);
    }

    const response_data = await response.json();

    // L'API retourne {data: {priceRange: ..., currentPrice: ...}}
    const data = response_data.data || response_data;

    // 🎯 EXTRACTION ROBUSTE - Gérer toutes les structures possibles
    let priceRange = null;
    let marketPrice = null;

    // Méthode 1: Structure standard
    if (
      data &&
      data.priceRange &&
      data.priceRange.minPrice &&
      data.priceRange.maxPrice
    ) {
      priceRange = {
        min: data.priceRange.minPrice.toString(),
        max: data.priceRange.maxPrice.toString(),
      };

      // Extraire aussi le prix marché si disponible
      if (data.currentPrice) {
        // Vérifier si la carte est EXTINCT
        if (data.currentPrice.isExtinct || data.currentPrice.price === null) {
          console.log(`⏭️ Carte EXTINCT (API) pour ${playerId}`);
          priceRange.isExtinct = true;
        } else if (data.currentPrice.price) {
          marketPrice = parseInt(data.currentPrice.price);
          console.log(`✅ ${playerName} : ${formatPrice(marketPrice)} (API)`);
        }
      } else if (data.price) {
        marketPrice = parseInt(data.price);
        console.log(`✅ ${playerName} : ${formatPrice(marketPrice)} (API)`);
      }
    }

    // Méthode 2: Chercher dans toute la structure
    else if (data) {
      const searchForPrices = (obj, path = "") => {
        if (typeof obj !== "object" || obj === null) return null;

        // Chercher minPrice/maxPrice
        if (obj.minPrice && obj.maxPrice) {
          return { min: obj.minPrice.toString(), max: obj.maxPrice.toString() };
        }

        // Chercher min/max
        if (obj.min && obj.max) {
          return { min: obj.min.toString(), max: obj.max.toString() };
        }

        // Chercher récursivement
        for (const [key, value] of Object.entries(obj)) {
          const result = searchForPrices(value, `${path}.${key}`);
          if (result) return result;
        }

        return null;
      };

      priceRange = searchForPrices(data);
    }

    // Méthode 3: Gérer les cartes EXTINCT
    if (!priceRange && data) {
      // Si la carte est EXTINCT, pas de fourchette
      if (data.status === "extinct" || data.extinct === true) {
        priceRange = {
          min: "EXTINCT",
          max: "EXTINCT",
        };
      }
      // Fallback avec prix actuel si disponible
      else if (data.currentPrice) {
        const currentPrice = parseInt(data.currentPrice);
        if (currentPrice > 0) {
          priceRange = {
            min: Math.floor(currentPrice * 0.8).toString(), // -20%
            max: Math.floor(currentPrice * 1.2).toString(), // +20%
          };
        }
      }
    }

    if (priceRange) {
      // Ajouter le prix marché à l'objet priceRange
      if (marketPrice && marketPrice > 0) {
        priceRange.marketPrice = marketPrice;
      }

      priceRangeCache[playerId] = priceRange;
      savePriceCache();
      return priceRange;
    } else {
      throw new Error("Aucune fourchette trouvée");
    }
  } catch (error) {
    // 🛡️ GESTION ROBUSTE DES ERREURS
    // 🔄 STRATÉGIE DE FALLBACK : ne pas mettre en cache les erreurs temporaires
    if (error.name === "AbortError") {
      return { min: "TIMEOUT", max: "TIMEOUT" };
    }

    // Erreurs réseau temporaires - pas de cache
    if (
      error.message.includes("NetworkError") ||
      error.message.includes("fetch")
    ) {
      return { min: "RÉSEAU", max: "RÉSEAU" };
    }

    // Autres erreurs - cache pour éviter les requêtes répétées
    const defaultRange = { min: "N/A", max: "N/A" };
    priceRangeCache[playerId] = defaultRange;
    return defaultRange;
  }
}

// Fonction pour sauvegarder le cache dans localStorage
function savePriceCache() {
  try {
    // Limiter la taille du cache (garder seulement les 100 derniers)
    const cacheEntries = Object.entries(priceRangeCache);
    if (cacheEntries.length > 100) {
      // Garder seulement les 100 plus récents
      const recent = cacheEntries.slice(-100);
      Object.assign(priceRangeCache, Object.fromEntries(recent));
    }

    localStorage.setItem("futgg_price_cache", JSON.stringify(priceRangeCache));
  } catch (e) {
    // Erreur sauvegarde cache
  }
}

// Fonction pour charger le cache depuis localStorage
function loadPriceCache() {
  try {
    const saved = localStorage.getItem("futgg_price_cache");
    if (saved) {
      Object.assign(priceRangeCache, JSON.parse(saved));
      // Cache chargé
    }
  } catch (e) {
    // Erreur chargement cache
  }
}

// Charger le cache au démarrage
loadPriceCache();

// 💰 Fonction pour extraire les données de prix d'un joueur (prix moyen)
function extractCurrentPrice(playerContainer) {
  const priceData = {
    current: null,
    formatted: "N/A",
  };

  try {
    // Chercher le prix actuel affiché sur la carte
    const possiblePriceSelectors = [
      ".price",
      ".player-price",
      ".current-price",
      ".market-price",
      '[class*="price"]',
      '[class*="coins"]',
      "[data-price]",
      ".mock-price", // Pour les tests
      "span",
      "div",
    ];

    let priceElement = null;
    let priceText = null;

    // Essayer de trouver le prix dans le container
    for (const selector of possiblePriceSelectors) {
      priceElement = playerContainer.querySelector(selector);
      if (priceElement) {
        priceText = priceElement.textContent?.trim();
        if (priceText && /\d/.test(priceText)) {
          break;
        }
      }
    }

    if (priceText) {
      // Extraire le nombre du texte (supprimer les espaces, virgules, etc.)
      const priceMatch = priceText.match(/(\d{1,3}(?:\s\d{3})*)/);
      if (priceMatch) {
        const priceStr = priceMatch[1].replace(/\s/g, "");
        const price = parseInt(priceStr);
        if (price && price > 0) {
          priceData.current = price;
          priceData.formatted = formatPrice(price);
        }
      }
    }
  } catch (error) {
    // Erreur extraction prix
  }

  return priceData;
}

// Ancienne fonction injectPriceRange supprimée - remplacée par displayPriceRange

function displayPriceRange(container, priceRange) {
  // Supprimer l'ancien élément s'il existe
  const existingRange = container.querySelector(".futgg-price-range");
  if (existingRange) existingRange.remove();

  // 🎨 NOUVEAU DESIGN ÉLÉGANT
  const priceContainer = document.createElement("div");
  priceContainer.className = "futgg-price-range";

  // Récupérer le prix marché de la carte
  const priceData = extractPriceData(container);
  const marketPrice = priceData.current;

  if (priceRange.min === "N/A" || priceRange.min === "EXTINCT") {
    // ❌ Cas d'erreur ou EXTINCT - Design minimaliste
    const displayText = priceRange.min === "EXTINCT" ? "EXTINCT" : "N/A";
    const bgColor = priceRange.min === "EXTINCT" ? "#9C27B0" : "#ff4444";

    priceContainer.innerHTML = `
      <div style="
        position: absolute;
        top: 4px;
        right: 4px;
        background: linear-gradient(135deg, ${bgColor}, ${
      priceRange.min === "EXTINCT" ? "#7B1FA2" : "#cc0000"
    });
        color: white;
        padding: 2px 6px;
        border-radius: 8px;
        font-size: 10px;
        font-weight: 600;
        text-shadow: 0 1px 2px rgba(0,0,0,0.5);
        box-shadow: 0 1px 3px rgba(0,0,0,0.3);
        z-index: 20;
      ">${displayText}</div>
    `;
  } else {
    // ✨ Design moderne avec coins séparés
    const minFormatted = formatPrice(parseInt(priceRange.min));
    const maxFormatted = formatPrice(parseInt(priceRange.max));

    priceContainer.innerHTML = `
      <!-- 💰 Prix minimum (coin bas-gauche) -->
      <div class="futgg-min-price" style="
        position: absolute;
        bottom: 0px;
        left: 2px;
        background: linear-gradient(135deg, #4CAF50, #45a049);
        color: white;
        padding: 3px 6px;
        border-radius: 6px 6px 0px 6px;
        font-size: 10px;
        font-weight: 700;
        text-shadow: 0 1px 1px rgba(0,0,0,0.4);
        box-shadow: 0 1px 3px rgba(0,0,0,0.2);
        border-top: 1px solid rgba(255,255,255,0.3);
        min-width: 32px;
        text-align: center;
        z-index: 15;
      ">${minFormatted}</div>

      <!-- 💎 Prix maximum (coin bas-droite) -->
      <div class="futgg-max-price" style="
        position: absolute;
        bottom: 0px;
        right: 2px;
        background: linear-gradient(135deg, #FF5722, #d84315);
        color: white;
        padding: 3px 6px;
        border-radius: 6px 6px 6px 0px;
        font-size: 10px;
        font-weight: 700;
        text-shadow: 0 1px 1px rgba(0,0,0,0.4);
        box-shadow: 0 1px 3px rgba(0,0,0,0.2);
        border-top: 1px solid rgba(255,255,255,0.3);
        min-width: 32px;
        text-align: center;
        z-index: 15;
      ">${maxFormatted}</div>

      <!-- ⚡ Barre de fourchette (bas centre) -->
      <div style="
        position: absolute;
        bottom: 0px;
        left: 32px;
        right: 32px;
        height: 3px;
        background: linear-gradient(90deg, #4CAF50 0%, #FFC107 50%, #FF5722 100%);
        border-radius: 1.5px;
        opacity: 0.8;
        z-index: 10;
      "></div>
      
       ${
         marketPrice > 0
           ? `
       <!-- 🎯 Marqueur du prix marché (réglette) -->
       <div style="
         position: absolute;
         bottom: -3px;
         left: calc(32px + (100% - 64px) * ${
           (marketPrice - parseInt(priceRange.min)) /
           (parseInt(priceRange.max) - parseInt(priceRange.min))
         });
         width: 3px;
         height: 9px;
         background: white;
         border: 1px solid #333;
         border-radius: 1px;
         box-shadow: 0 1px 3px rgba(0,0,0,0.4);
         z-index: 20;
         transform: translateX(-50%);
       "></div>
       `
           : ""
       }
    `;
  }

  // Style du conteneur principal
  Object.assign(priceContainer.style, {
    position: "absolute",
    top: "0",
    left: "0",
    right: "0",
    bottom: "0",
    pointerEvents: "none", // Ne pas interférer avec les clics
    zIndex: "10",
  });

  // 🎨 AJOUTER MARGE EN BAS DE LA CARTE PARENTE
  const parentCard = container.closest('[class*="card"], [class*="item"], div');
  if (parentCard && !parentCard.classList.contains("futgg-margin-added")) {
    parentCard.style.marginBottom = "25px"; // Marge pour éviter les chevauchements
    parentCard.classList.add("futgg-margin-added"); // Éviter les doublons
  }

  container.appendChild(priceContainer);
}

// Configuration du bot
let botConfig = {
  minPrice: 11000, // 11K
  maxPrice: 100000, // 100K
  safetyMargin: 20, // 20% de marge de sécurité
  enabled: false,
};

// 🤖 SYSTÈME D'ASSISTANT BOT
let botAnalysis = {
  opportunities: [],
  traps: [],
  recommendations: {
    minPrice: 0,
    maxPrice: 0,
    reasoning: "",
  },
};

// 🎨 FONCTION : APPLIQUER LES BORDURES COLORÉES SUR LES CARTES
async function applyColoredBorders(
  cardsToExclude,
  snipableCards,
  outOfRangeCards,
  allCards
) {
  console.log("🎨 Début de l'application des bordures colorées...");

  // Réinitialiser les bordures et badges SANS toucher au grisage
  const playerImages = document.querySelectorAll(
    'img[src*="futgg-player-item-card"]'
  );
  for (const img of playerImages) {
    const container = img.closest("div");
    if (container) {
      // NE PAS reset le grisage (filter et opacity) car géré par grayDangerousCards()
      container.style.border = "";
      container.style.borderRadius = "";
      container.style.boxShadow = "";
      container.style.backgroundColor = "";

      // Ne reset le title que si ce n'est pas un piège ou une carte cochée
      const isGrayed =
        container.style.filter && container.style.filter.includes("grayscale");
      if (!isGrayed) {
        container.title = "";
      }

      // Supprimer les anciens badges
      const oldBadge = container.querySelector(".futgg-danger-badge");
      if (oldBadge) {
        oldBadge.remove();
      }
    }
  }

  for (const card of allCards) {
    const playerImg = document.querySelector(
      `img[src*="futgg-player-item-card"][src*="${card.playerId}"]`
    );

    if (!playerImg) continue;

    const container = playerImg.closest("div");
    if (!container) continue;

    // Vérifier si la carte est cochée (vraiment exclue)
    const checkbox = container.querySelector(".futgg-id-checkbox");
    const isManuallyExcluded = checkbox?.checked;

    // Déterminer la couleur de la bordure
    let borderColor = "";
    let borderWidth = "0px";
    let cardTitle = "";
    let backgroundColor = "";

    // Vérifier si la carte est déjà grisée (piège ou cochée)
    const isGrayed =
      container.style.filter && container.style.filter.includes("grayscale");

    if (isManuallyExcluded) {
      // Cartes cochées : ne pas toucher
      console.log(`   ⏭️ ${card.playerName} : cochée, on skip`);
      continue;
    }

    if (isGrayed) {
      // Cartes pièges : ne pas toucher
      console.log(`   ⏭️ ${card.playerName} : grisée (piège), on skip`);
      continue;
    }

    if (cardsToExclude.some((c) => c.playerId === card.playerId)) {
      // 🔴 Cartes à exclure : Bordure ROUGE ÉPAISSE (DANGER)
      console.log(
        `   🔴 ${
          card.playerName
        } : APPLICATION BORDURE ROUGE (fMax ${formatPrice(
          card.priceRange.max
        )})`
      );

      borderColor = "#FF3333";
      borderWidth = "4px";
      backgroundColor = "rgba(255, 51, 51, 0.1)";
      cardTitle = `🔴 DANGER : À EXCLURE MANUELLEMENT - fMax ${formatPrice(
        card.priceRange.max
      )} < Prix MAX (risque d'achat trop cher !)`;

      // Ajouter un badge rouge visible
      let badge = container.querySelector(".futgg-danger-badge");
      if (!badge) {
        badge = document.createElement("div");
        badge.className = "futgg-danger-badge";
        badge.style.cssText = `
          position: absolute;
          top: 5px;
          right: 5px;
          background: #FF3333;
          color: white;
          padding: 4px 8px;
          border-radius: 4px;
          font-weight: bold;
          font-size: 11px;
          z-index: 10;
          box-shadow: 0 2px 4px rgba(0,0,0,0.3);
        `;
        badge.textContent = "À EXCLURE";
        container.style.position = "relative";
        container.appendChild(badge);
      }
    } else if (snipableCards.some((c) => c.playerId === card.playerId)) {
      // 🟢 Cartes snipables : Bordure VERTE
      borderColor = "#4CAF50";
      borderWidth = "3px";
      backgroundColor = "rgba(76, 175, 80, 0.1)";
      cardTitle = `🟢 SNIPABLE - Prix marché ${formatPrice(
        card.marketPrice
      )} > Prix MAX (bonne opportunité)`;
    } else if (outOfRangeCards.some((c) => c.playerId === card.playerId)) {
      // 🟡 Cartes hors filtre : Bordure ORANGE
      borderColor = "#FF9800";
      borderWidth = "2px";
      backgroundColor = "rgba(255, 152, 0, 0.1)";
      cardTitle = `🟡 HORS FILTRE - Prix MAX < fMin ${formatPrice(
        card.priceRange.min
      )} (ne sera pas trouvée)`;
    }

    // Appliquer la bordure
    if (borderWidth !== "0px") {
      container.style.border = `${borderWidth} solid ${borderColor}`;
      container.style.borderRadius = "8px";
      container.style.boxShadow = `0 0 10px ${borderColor}`;
      container.style.backgroundColor = backgroundColor;
      container.title = cardTitle;

      console.log(`   ${cardTitle.split(" - ")[0]} ${card.playerName}`);
    }
  }

  console.log("✅ Bordures colorées appliquées");
}

// 🎯 NOUVELLE FONCTION : CALCUL DES RÉGLAGES OPTIMAUX (LOGIQUE CORRECTE)
async function calculateOptimalBotSettings(recursionDepth = 0) {
  // Protection contre la boucle infinie (max 10 exclusions automatiques)
  if (recursionDepth > 10) {
    return {
      success: false,
      error:
        "Trop de conflits détectés (10+ cartes exclues automatiquement). Vérifiez vos filtres.",
    };
  }

  const playerImages = document.querySelectorAll(
    'img[src*="futgg-player-item-card"]'
  );

  if (playerImages.length === 0) {
    return {
      success: false,
      error: "Aucune carte détectée sur la page",
    };
  }

  const cardData = [];

  // 📊 ÉTAPE 1 : Analyser toutes les cartes (EXCLURE LES CARTES COCHÉES)
  const excludedCards = loadStorage(); // Cartes cochées (exclues manuellement)

  for (const img of playerImages) {
    const container = img.closest("div");
    if (!container) continue;

    const match = img.src.match(/futgg-player-item-card\/\d+-(\d+)/);
    const playerId = match?.[1];
    const playerName = img.alt || "Inconnu";

    if (!playerId) continue;

    // 🚫 EXCLURE LES CARTES COCHÉES DU CALCUL
    if (excludedCards[playerId]) {
      console.log(
        `⏭️ CARTE EXCLUE DU CALCUL: ${playerName} (cochée manuellement)`
      );
      continue;
    }

    // Récupérer la fourchette ET le prix marché depuis l'API
    let priceRange;
    try {
      priceRange = await getPlayerPriceRange(playerId, playerName);
    } catch (error) {
      console.warn(`Fourchette inaccessible pour ${playerName}:`, error);
      continue;
    }

    if (
      !priceRange ||
      priceRange.min === "N/A" ||
      priceRange.max === "N/A" ||
      priceRange.isExtinct
    )
      continue;

    // Utiliser le prix marché de l'API (plus fiable que le parsing DOM)
    let marketPrice = priceRange.marketPrice;

    if (marketPrice && marketPrice > 0) {
      console.log(
        `✅ ${playerName} : Prix ${formatPrice(marketPrice)} (depuis API)`
      );
    } else {
      // Fallback : parser le DOM si l'API ne retourne pas le prix
      console.log(
        `⚠️ ${playerName} : API ne retourne pas de prix, fallback DOM...`
      );
      const priceData = extractPriceData(container);
      marketPrice = priceData.current;
    }

    // Si toujours pas de prix valide, on skip la carte
    if (!marketPrice || marketPrice <= 0) {
      console.warn(
        `❌ Prix marché introuvable pour ${playerName}, carte ignorée`
      );
      continue;
    }

    const maxPrice = parseInt(priceRange.max);

    cardData.push({
      playerId,
      playerName,
      marketPrice,
      priceRange: { min: parseInt(priceRange.min), max: maxPrice },
    });
  }

  if (cardData.length === 0) {
    return {
      success: false,
      error: "Aucune donnée de prix récupérée",
    };
  }

  // ═══════════════════════════════════════════════════════════
  // 🔍 ÉTAPE 2 : DÉTECTION DES VRAIS PIÈGES (SEUIL BAS)
  // ═══════════════════════════════════════════════════════════

  console.log("🔍 DÉTECTION DES PIÈGES - ANALYSE DES FOURCHETTES");
  console.log(`📊 ${cardData.length} cartes à analyser`);

  // Extraire toutes les fourchettes MAX et les trier
  const maxPrices = cardData
    .map((c) => parseInt(c.priceRange.max))
    .filter((p) => p > 0)
    .sort((a, b) => a - b);

  // Calculer la médiane des fourchettes MAX
  const medianMax = maxPrices[Math.floor(maxPrices.length / 2)];
  console.log(`📈 Médiane des fourchettes MAX : ${formatPrice(medianMax)}`);

  // NOUVEAU : Seuil fixe pour différencier vrais pièges (grisés) vs faux pièges (liseret rouge)
  const STRICT_TRAP_THRESHOLD = 30000; // 30K = seuil fixe pour les vrais pièges
  const TRAP_DETECTION_RATIO = 0.05; // OU 5% de la médiane (très bas)

  const trapThresholdMedian = medianMax * TRAP_DETECTION_RATIO;
  const trapThreshold = Math.max(STRICT_TRAP_THRESHOLD, trapThresholdMedian);

  console.log(`⚙️ Seuil fixe (30K) : ${formatPrice(STRICT_TRAP_THRESHOLD)}`);
  console.log(`⚙️ Seuil médiane (5%) : ${formatPrice(trapThresholdMedian)}`);
  console.log(
    `⚙️ Seuil final de détection : ${formatPrice(
      trapThreshold
    )} (le plus élevé des deux)`
  );

  // Identifier les VRAIS pièges (fourchette MAX < seuil)
  const trapCards = cardData.filter(
    (card) => parseInt(card.priceRange.max) < trapThreshold
  );

  console.log(
    `🎯 ${trapCards.length} VRAI(S) piège(s) détecté(s) (seront grisés)`
  );
  if (trapCards.length > 0) {
    trapCards.forEach((card) => {
      console.log(
        `   🔴 PIÈGE : ${card.playerName} - Fourchette max ${formatPrice(
          card.priceRange.max
        )}`
      );
    });
  } else {
    console.log(`   ✅ Aucun piège détecté`);
  }

  // ═══════════════════════════════════════════════════════════
  // 💰 ÉTAPE 3 : CALCUL DU PRIX MIN
  // ═══════════════════════════════════════════════════════════

  let optimalMinPrice = 0;

  if (trapCards.length > 0) {
    // Trouver la fourchette MAX la plus élevée parmi les pièges
    const highestTrapMax = Math.max(
      ...trapCards.map((c) => parseInt(c.priceRange.max))
    );

    // Ajouter une marge de sécurité de 500 et arrondir au 250 supérieur
    optimalMinPrice = Math.ceil((highestTrapMax + 500) / 250) * 250;

    console.log(`💰 PRIX MIN CALCULÉ : ${formatPrice(optimalMinPrice)}`);
    console.log(
      `   (Fourchette max piège la plus haute : ${formatPrice(
        highestTrapMax
      )} + 500 de marge)`
    );
  } else {
    console.log(`💰 PRIX MIN : 0 (aucun piège détecté)`);
  }

  // ═══════════════════════════════════════════════════════════
  // ✅ ÉTAPE 4 : FILTRER LES CARTES SÛRES
  // ═══════════════════════════════════════════════════════════

  const safeCards = cardData.filter((card) => !trapCards.includes(card));

  console.log(`✅ CARTES SÛRES : ${safeCards.length}/${cardData.length}`);
  safeCards.forEach((card) => {
    console.log(
      `   ✓ ${card.playerName} : Prix ${formatPrice(
        card.marketPrice
      )}, Fourchette ${formatPrice(card.priceRange.min)}-${formatPrice(
        card.priceRange.max
      )}`
    );
  });

  if (safeCards.length === 0) {
    return {
      success: false,
      error: "Aucune carte sûre détectée après exclusion des pièges",
    };
  }

  // ═══════════════════════════════════════════════════════════
  // 🎯 ÉTAPE 5 : CALCUL DU PRIX MAX ET DÉTECTION DES CARTES À EXCLURE
  // ═══════════════════════════════════════════════════════════

  // Trier les cartes sûres par prix de marché (de la moins chère à la plus chère)
  const sortedSafeCards = [...safeCards].sort(
    (a, b) => parseInt(a.marketPrice) - parseInt(b.marketPrice)
  );

  console.log(`🔍 CALCUL INITIAL (1ère carte la moins chère)...`);

  // MÉTHODE CLASSIQUE : Prendre la 1ère carte la moins chère
  const profitPercentage = 0.12;

  const lowestSafeMarketPrice = Math.min(
    ...safeCards.map((c) => parseInt(c.marketPrice))
  );
  const referenceCard = safeCards.find(
    (c) => parseInt(c.marketPrice) === lowestSafeMarketPrice
  );

  console.log(`🎯 CARTE DE RÉFÉRENCE INITIALE :`);
  console.log(
    `   ${referenceCard.playerName} - Prix marché : ${formatPrice(
      lowestSafeMarketPrice
    )}`
  );

  if (!referenceCard) {
    return {
      success: false,
      error: "Aucune carte de référence valide trouvée",
    };
  }

  // 2. Calculer Prix MAX avec 12% de marge (profitPercentage déjà défini plus haut)
  let rawOptimalMaxPrice = lowestSafeMarketPrice * (1 - profitPercentage);
  let optimalMaxPrice = Math.floor(rawOptimalMaxPrice / 250) * 250; // Arrondir au 250 inférieur

  console.log(`📊 CALCUL PRIX MAX :`);
  console.log(
    `   ${formatPrice(lowestSafeMarketPrice)} × (1 - 0.12) = ${formatPrice(
      rawOptimalMaxPrice
    )}`
  );
  console.log(`   Arrondi au 250 inférieur : ${formatPrice(optimalMaxPrice)}`);

  // 3. EDGE CASE : Si Prix MAX <= Prix MIN, EXCLURE LA CARTE AUTOMATIQUEMENT
  if (optimalMaxPrice <= optimalMinPrice) {
    console.log(
      `⚠️ CONFLIT : Prix MAX (${formatPrice(
        optimalMaxPrice
      )}) <= Prix MIN (${formatPrice(optimalMinPrice)})`
    );
    console.log(
      `🔄 EXCLUSION AUTOMATIQUE de ${referenceCard.playerName} (ID: ${referenceCard.playerId})`
    );

    // ═══════════════════════════════════════════════════════════
    // 🚀 EXCLURE AUTOMATIQUEMENT LA CARTE CONFLICTUELLE
    // ═══════════════════════════════════════════════════════════

    // 1. Ajouter la carte au storage (comme une exclusion manuelle)
    const saved = loadStorage();
    saved[referenceCard.playerId] = referenceCard.playerName;
    saveToStorage(saved);

    console.log(`✅ Carte ajoutée aux exclusions manuelles`);

    // 2. Cocher visuellement la checkbox et griser la carte
    const playerImg = document.querySelector(
      `img[src*="futgg-player-item-card"][src*="${referenceCard.playerId}"]`
    );
    if (playerImg) {
      const container = playerImg.closest("div");
      if (container) {
        // Trouver et cocher la checkbox
        const checkbox = container.querySelector(".futgg-id-checkbox");
        if (checkbox) {
          checkbox.checked = true;
          console.log(`✅ Checkbox cochée pour ${referenceCard.playerName}`);
        }

        // Griser la carte visuellement
        container.style.filter = "grayscale(80%) brightness(0.6)";
        container.style.opacity = "0.7";
        container.title =
          "⚠️ Carte exclue automatiquement (conflit Prix MIN/MAX)";

        console.log(`✅ Carte grisée visuellement`);
      }
    }

    // 3. Mettre à jour la liste des exclusions manuelles dans l'interface
    updateManualExclusionsList();

    // 4. RELANCER LE CALCUL sans cette carte (récursion)
    console.log(`🔄 RECALCUL AUTOMATIQUE sans ${referenceCard.playerName}...`);
    console.log(`📊 Profondeur de récursion : ${recursionDepth + 1}/10`);

    return await calculateOptimalBotSettings(recursionDepth + 1);
  }

  // 4. Calculer le bénéfice final garanti
  const actualProfit = lowestSafeMarketPrice - optimalMaxPrice;
  console.log(
    `💰 BÉNÉFICE FINAL : ${formatPrice(lowestSafeMarketPrice)} - ${formatPrice(
      optimalMaxPrice
    )} = ${formatPrice(actualProfit)}`
  );

  // ═══════════════════════════════════════════════════════════
  // 📊 ÉTAPE 6 : CALCUL DES STATISTIQUES FINALES
  // ═══════════════════════════════════════════════════════════

  // Cartes snipables : prix marché > Prix MAX ET dans la fourchette du bot
  const snipableCards = safeCards.filter(
    (card) =>
      card.marketPrice > optimalMaxPrice &&
      optimalMaxPrice >= card.priceRange.min &&
      optimalMaxPrice <= card.priceRange.max
  );

  // Cartes hors filtre : Prix MAX < fourchette min
  const outOfRangeCards = safeCards.filter(
    (card) => optimalMaxPrice < card.priceRange.min
  );

  // Les cartes dangereuses sont les pièges détectés
  const dangerousCards = trapCards;

  // ═══════════════════════════════════════════════════════════
  // 🔴 ÉTAPE 6 : DÉTECTION INTELLIGENTE DES CARTES À EXCLURE
  // ═══════════════════════════════════════════════════════════

  const amplitude = optimalMaxPrice - optimalMinPrice;
  const MIN_AMPLITUDE = 50000; // 50K minimum pour une bonne amplitude

  console.log(`\n📏 ANALYSE DE L'AMPLITUDE :`);
  console.log(`   Prix MIN : ${formatPrice(optimalMinPrice)}`);
  console.log(`   Prix MAX : ${formatPrice(optimalMaxPrice)}`);
  console.log(`   Amplitude : ${formatPrice(amplitude)}`);

  const cardsToExclude = [];

  // NOUVELLE LOGIQUE SIMPLE :
  // Cartes avec pMarché trop proche du Prix MIN = à exclure (liseret rouge)
  // Seuil : Prix MIN + 50K (ou Prix MIN × 1.5, on prend le plus grand)
  const PROXIMITY_THRESHOLD_FLAT = 50000; // 50K
  const PROXIMITY_THRESHOLD_RATIO = 1.5; // 150% du Prix MIN

  const proximityThreshold = Math.max(
    optimalMinPrice + PROXIMITY_THRESHOLD_FLAT,
    optimalMinPrice * PROXIMITY_THRESHOLD_RATIO
  );

  console.log(`   🎯 Seuil de proximité : ${formatPrice(proximityThreshold)}`);
  console.log(
    `   🔍 Cartes avec pMarché < ${formatPrice(
      proximityThreshold
    )} seront marquées à exclure`
  );

  for (const card of safeCards) {
    const marketPrice = parseInt(card.marketPrice);

    if (marketPrice < proximityThreshold) {
      console.log(
        `      🔴 ${card.playerName} - pMarché ${formatPrice(
          marketPrice
        )} < Seuil ${formatPrice(proximityThreshold)} → À EXCLURE`
      );
      cardsToExclude.push(card);
    }
  }

  if (cardsToExclude.length === 0) {
    console.log(
      `   ✅ Aucune carte trop proche du Prix MIN, pas de liseret rouge`
    );
  } else {
    console.log(
      `   🔴 ${cardsToExclude.length} carte(s) à exclure manuellement détectée(s)`
    );
  }

  console.log(`📊 STATISTIQUES FINALES :`);
  console.log(`   Total cartes analysées : ${cardData.length}`);
  console.log(`   Cartes snipables : ${snipableCards.length}`);
  console.log(`   Cartes dangereuses (pièges) : ${dangerousCards.length}`);
  console.log(`   Cartes hors filtre : ${outOfRangeCards.length}`);
  console.log(`   🔴 Cartes à exclure manuellement : ${cardsToExclude.length}`);

  if (cardsToExclude.length > 0) {
    console.log(`\n⚠️ CARTES À EXCLURE MANUELLEMENT :`);
    cardsToExclude.forEach((card) => {
      console.log(
        `   🔴 ${card.playerName} - fMax ${formatPrice(
          card.priceRange.max
        )} < Prix MAX ${formatPrice(optimalMaxPrice)}`
      );
    });
  }

  // ═══════════════════════════════════════════════════════════
  // 🎁 ÉTAPE 7 : PRÉPARER LES RÉSULTATS
  // ═══════════════════════════════════════════════════════════

  const recommendations = {
    minPrice: optimalMinPrice,
    maxPrice: optimalMaxPrice,
    guaranteedProfit: actualProfit,
    lowestMarketPrice: lowestSafeMarketPrice,
    referenceCard: referenceCard,
  };

  const analysis = {
    totalCards: cardData.length,
    snipableCards: snipableCards.length,
    dangerousCards: dangerousCards.length,
    outOfRangeCards: outOfRangeCards.length,
    cardsToExclude: cardsToExclude.length,
    dangerousCardsList: dangerousCards.map(
      (c) => `${c.playerName} (max: ${formatPrice(c.priceRange.max)})`
    ),
    snipableCardsList: snipableCards.map(
      (c) => `${c.playerName} (${formatPrice(c.marketPrice)})`
    ),
    outOfRangeCardsList: outOfRangeCards.map(
      (c) => `${c.playerName} (min: ${formatPrice(c.priceRange.min)})`
    ),
    cardsToExcludeList: cardsToExclude.map((c) => ({
      id: c.playerId,
      name: c.playerName,
      marketPrice: c.marketPrice,
      fMax: c.priceRange.max,
      reason: `pMarché ${formatPrice(
        c.marketPrice
      )} trop proche du Prix MIN ${formatPrice(optimalMinPrice)}`,
    })),
  };

  // ═══════════════════════════════════════════════════════════
  // 🎨 ÉTAPE 8 : STOCKER LES DONNÉES PUIS APPLIQUER LE VISUEL
  // ═══════════════════════════════════════════════════════════

  // IMPORTANT : Stocker AVANT d'appeler grayDangerousCards() !
  window.lastBotAnalysis = {
    ...analysis,
    minPrice: recommendations.minPrice,
    maxPrice: recommendations.maxPrice,
  };

  console.log(`✅ Données stockées dans window.lastBotAnalysis`);

  // D'abord griser les pièges et cartes cochées
  await grayDangerousCards();

  // Ensuite appliquer les bordures colorées (sans toucher au grisage)
  await applyColoredBorders(
    cardsToExclude,
    snipableCards,
    outOfRangeCards,
    cardData
  );

  // ═══════════════════════════════════════════════════════════
  // 🎁 ÉTAPE 9 : RETOURNER LES RÉSULTATS
  // ═══════════════════════════════════════════════════════════

  return {
    success: true,
    recommendations,
    analysis,
  };
}

// 🤖 FONCTION D'ANALYSE BASÉE SUR LES FOURCHETTES (ANCIENNE VERSION)
async function analyzeBotSafety() {
  const currentThreshold =
    parseInt(document.getElementById("bot-min-threshold")?.value) || 10250;
  const playerImages = document.querySelectorAll(
    'img[src*="futgg-player-item-card"]'
  );

  const safeCards = [];
  const dangerousCards = [];
  const unknownCards = [];

  // Analyser toutes les cartes
  for (const img of playerImages) {
    const container = img.closest("div");
    if (!container) continue;

    const match = img.src.match(/futgg-player-item-card\/\d+-(\d+)/);
    const playerId = match?.[1];
    const playerName = img.alt || "Inconnu";

    if (!playerId) continue;

    // Récupérer la Price Range
    let priceRange = priceRangeCache[playerId];
    if (!priceRange) {
      try {
        priceRange = await getPlayerPriceRange(playerId, playerName);
      } catch (error) {
        unknownCards.push({
          playerId,
          playerName,
          reason: "Fourchette inaccessible",
        });
        continue;
      }
    }

    const analysis = {
      playerId,
      playerName,
      priceRange,
    };

    if (priceRange.min === "N/A" || priceRange.max === "N/A") {
      unknownCards.push({ ...analysis, reason: "Données indisponibles" });
    } else if (priceRange.min === "EXTINCT" || priceRange.max === "EXTINCT") {
      unknownCards.push({ ...analysis, reason: "Carte extinctée" });
    } else {
      const maxPrice = parseInt(priceRange.max);

      if (maxPrice < currentThreshold) {
        // 🔴 DANGEREUX : Fourchette max < seuil
        dangerousCards.push({
          ...analysis,
          maxPrice,
          risk: currentThreshold - maxPrice,
          reasoning: `Fourchette max ${formatPrice(
            maxPrice
          )} < Seuil ${formatPrice(currentThreshold)}`,
        });
      } else {
        // 🟢 SÛR : Fourchette max >= seuil
        safeCards.push({
          ...analysis,
          maxPrice,
          margin: maxPrice - currentThreshold,
          reasoning: `Fourchette max ${formatPrice(
            maxPrice
          )} ≥ Seuil ${formatPrice(currentThreshold)}`,
        });
      }
    }
  }

  // Générer des recommandations intelligentes
  let recommendedThreshold = currentThreshold;
  let reasoning = "";

  if (dangerousCards.length > 0) {
    // Suggérer un seuil optimal
    const maxDangerousPrice = Math.max(
      ...dangerousCards.map((c) => c.maxPrice)
    );
    recommendedThreshold = Math.ceil((maxDangerousPrice + 500) / 250) * 250; // +500 marge, arrondi à 250

    reasoning = `${dangerousCards.length} carte(s) dangereuse(s) détectée(s). `;
    reasoning += `Seuil recommandé: ${formatPrice(recommendedThreshold)} `;
    reasoning += `(évite ${dangerousCards.length} piège(s) + marge de sécurité)`;
  } else if (safeCards.length > 0) {
    reasoning = `✅ Toutes les ${safeCards.length} carte(s) sont sûres avec le seuil actuel.`;

    // Suggérer d'optimiser le seuil vers le bas si possible
    if (safeCards.length > 0) {
      const minSafePrice = Math.min(...safeCards.map((c) => c.maxPrice));
      const optimizedThreshold = Math.floor((minSafePrice - 250) / 250) * 250;

      if (optimizedThreshold > 0 && optimizedThreshold < currentThreshold) {
        recommendedThreshold = optimizedThreshold;
        reasoning += ` Optimisation possible: ${formatPrice(
          optimizedThreshold
        )} (plus de flexibilité)`;
      }
    }
  } else {
    reasoning = "Aucune carte analysable trouvée.";
  }

  return {
    currentThreshold,
    safeCards,
    dangerousCards,
    unknownCards,
    recommendations: {
      threshold: recommendedThreshold,
      reasoning,
    },
  };
}

// Fonction pour analyser le risque bot
function analyzeBotRisk(currentPrice, priceRange, playerId, playerName) {
  const risk = {
    level: "unknown",
    borderColor: "#6c757d",
    icon: "❓",
    reason: "Analyse non disponible",
    potentialLoss: 0,
  };

  if (!botConfig.enabled) {
    risk.reason = "Analyse bot désactivée";
    return risk;
  }

  if (!currentPrice || !priceRange || priceRange.min === "N/A") {
    risk.reason = "Données de prix manquantes";
    return risk;
  }

  const minPrice = parseInt(priceRange.min);
  const maxPrice = parseInt(priceRange.max);
  const avgPrice = (minPrice + maxPrice) / 2;

  // Calculer la perte potentielle si le bot achète à son prix max
  const potentialLoss = botConfig.maxPrice - avgPrice;

  if (avgPrice <= botConfig.maxPrice) {
    // Joueur dans la fourchette du bot - DANGER
    risk.level = "danger";
    risk.borderColor = "#dc3545";
    risk.icon = "⚠️";
    risk.potentialLoss = potentialLoss;
    risk.reason = `Bot peut acheter à ${formatPrice(
      botConfig.maxPrice
    )} (perte: ${formatPrice(potentialLoss)})`;
  } else if (
    avgPrice <=
    botConfig.maxPrice * (1 + botConfig.safetyMargin / 100)
  ) {
    // Joueur proche de la fourchette - ATTENTION
    risk.level = "caution";
    risk.borderColor = "#ffc107";
    risk.icon = "⚡";
    risk.potentialLoss = 0;
    risk.reason = `Prix proche de la fourchette bot (${formatPrice(avgPrice)})`;
  } else {
    // Joueur hors fourchette - SÉCURISÉ
    risk.level = "safe";
    risk.borderColor = "#28a745";
    risk.icon = "✅";
    risk.potentialLoss = 0;
    risk.reason = `Prix sûr (${formatPrice(avgPrice)})`;
  }

  return risk;
}

// Fonction pour formater les prix
function formatPrice(price) {
  if (price >= 1000000) {
    return `${(price / 1000000).toFixed(1)}M`;
  } else if (price >= 1000) {
    return `${(price / 1000).toFixed(0)}K`;
  }
  return price.toString();
}

// Fonction pour extraire le prix du marché affiché sur une carte
function extractPriceData(playerContainer) {
  const priceData = {
    current: 0,
    formatted: "0",
  };

  try {
    // Chercher l'icône coin et le prix qui suit
    const coinImg = playerContainer.querySelector(
      'img[alt="coin"], img[src*="coin"]'
    );

    if (coinImg) {
      // Le prix est dans le texte qui suit l'icône
      let priceText = null;
      let currentElement = coinImg;

      // Chercher dans les éléments suivants
      while (currentElement) {
        if (currentElement.nextSibling) {
          const nextNode = currentElement.nextSibling;
          if (nextNode.nodeType === Node.TEXT_NODE) {
            priceText = nextNode.textContent?.trim();
            if (priceText && priceText.match(/\d/)) {
              break;
            }
          } else if (nextNode.textContent) {
            priceText = nextNode.textContent?.trim();
            if (priceText && priceText.match(/\d/)) {
              break;
            }
          }
        }
        currentElement = currentElement.parentElement;
        if (currentElement && currentElement.textContent) {
          const fullText = currentElement.textContent;
          const coinIndex = fullText.indexOf("coin");
          if (coinIndex !== -1) {
            priceText = fullText.substring(coinIndex + 4).trim();
            break;
          }
        }
      }

      if (priceText) {
        // Vérifier si la carte est EXTINCT
        if (priceText.includes("EXTINCT")) {
          console.log(`⏭️ CARTE EXTINCT - Prix ignoré`);
          return priceData;
        }

        // Chercher UNIQUEMENT les prix avec K ou M (ignorer les ratings, postes, etc.)
        // Format attendu : "15.5K", "1.2M", etc.
        const priceMatch = priceText.match(/(\d+\.?\d*)\s*([KM])\b/);

        if (priceMatch) {
          const numValue = parseFloat(priceMatch[1]);
          const unit = priceMatch[2];

          if (unit === "M") {
            priceData.current = numValue * 1000000;
          } else if (unit === "K") {
            priceData.current = numValue * 1000;
          }

          if (priceData.current > 0) {
            priceData.formatted = formatPrice(priceData.current);
            // Log supprimé pour ne pas polluer la console
          }
        } else {
          console.log(
            `⚠️ Aucun prix valide trouvé (format attendu: XXK ou XXM)`
          );
        }
      }
    }
  } catch (error) {
    console.error("Erreur extraction prix:", error);
  }

  return priceData;
}

// Fonctions de sauvegarde/chargement
function saveBotConfig(config) {
  localStorage.setItem("futgg_bot_config", JSON.stringify(config));
}

function loadBotConfig() {
  const saved = localStorage.getItem("futgg_bot_config");
  if (saved) {
    botConfig = { ...botConfig, ...JSON.parse(saved) };
  }
  return botConfig;
}

async function injectCheckboxes(
  forceShow = false,
  showPriceRanges = false,
  preserveGraying = true
) {
  const imgs = await waitForImages();
  const saved = loadStorage();
  loadBotConfig(); // Charger la config du bot

  imgs.forEach((img) => {
    const container = img.closest("div");
    if (!container) return;

    const match = img.src.match(/futgg-player-item-card\/\d+-(\d+)/);
    const playerId = match?.[1];
    const playerName = img.alt || "Inconnu";
    if (!playerId) return;

    let checkbox = container.querySelector(".futgg-id-checkbox");
    if (!checkbox) {
      checkbox = document.createElement("input");
      checkbox.type = "checkbox";
      checkbox.className = "futgg-id-checkbox";
      checkbox.dataset.playerId = playerId;
      checkbox.dataset.playerName = playerName;

      Object.assign(checkbox.style, {
        position: "absolute",
        top: "12px",
        left: "12px",
        transform: "scale(1.5)",
        accentColor: "#1e90ff",
        cursor: "pointer",
        display: forceShow ? "block" : "none",
        zIndex: 100,
      });

      checkbox.addEventListener("click", async () => {
        const updated = loadStorage();
        checkbox.checked
          ? (updated[playerId] = playerName)
          : delete updated[playerId];
        saveToStorage(updated);
        applyExclusionStyle(container, checkbox.checked);

        // Mettre à jour la liste des exclusions manuelles
        updateManualExclusionsList();

        // 🔄 RECALCUL AUTOMATIQUE DU BOT
        await triggerAutoRecalculation();
      });

      container.appendChild(checkbox);
    }

    checkbox.checked = !!saved[playerId];
    checkbox.style.display = forceShow ? "block" : "none";
    container.style.position = "relative";
    applyExclusionStyle(container, !!saved[playerId]);

    // 🆕 AJOUTER LE PRICE RANGE SEULEMENT SI DEMANDÉ
    if (showPriceRanges) {
      // Utiliser le nouveau système d'affichage des fourchettes
      if (priceRangeCache[playerId]) {
        displayPriceRange(container, priceRangeCache[playerId]);
      } else {
        // Charger la fourchette en arrière-plan et l'afficher
        getPlayerPriceRange(playerId, playerName).then((priceRange) => {
          displayPriceRange(container, priceRange);
        });
      }
    }

    // 🎯 PRÉSERVER LE GRISAGE SI DEMANDÉ
    if (preserveGraying) {
      // Ré-appliquer le grisage fourchette si la carte était grisée
      if (grayedCards.has(playerId)) {
        container.style.filter = GRAYING_STYLE.filter;
        container.style.opacity = GRAYING_STYLE.opacity;
        container.title = `⚠️ DANGEREUX: Fourchette max < Seuil bot (${formatPrice(
          currentBotThreshold
        )})`;
      }

      // Ré-appliquer le grisage exclusion manuelle si la carte est cochée
      if (saved[playerId]) {
        container.style.filter = GRAYING_STYLE.filter;
        container.style.opacity = GRAYING_STYLE.opacity;
        // Garder le titre existant ou en ajouter un
        if (!container.title) {
          container.title = "❌ Exclu manuellement";
        }
      }
    }
  });
}

function loadStorage() {
  try {
    const tabKey = getTabStorageKey();
    const data = JSON.parse(localStorage.getItem(tabKey) || "{}");
    console.log(
      "🔑 Clé de stockage utilisée:",
      tabKey,
      "Données:",
      Object.keys(data).length,
      "exclusions"
    );
    return data;
  } catch {
    return {};
  }
}

function saveToStorage(data) {
  const tabKey = getTabStorageKey();
  localStorage.setItem(tabKey, JSON.stringify(data));
}

// Nettoyer les anciennes clés de stockage (optionnel)
function cleanupOldStorageKeys() {
  try {
    const currentTabKey = getTabStorageKey();
    const keysToRemove = [];

    // Parcourir toutes les clés du localStorage
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (
        key &&
        key.startsWith("futgg_selected_players_") &&
        key !== currentTabKey
      ) {
        keysToRemove.push(key);
      }
    }

    // Supprimer les anciennes clés (garder seulement les 10 plus récentes)
    if (keysToRemove.length > 10) {
      keysToRemove.slice(0, -10).forEach((key) => {
        localStorage.removeItem(key);
        console.log("🧹 Clé de stockage nettoyée:", key);
      });
    }
  } catch (error) {
    console.error("❌ Erreur nettoyage stockage:", error);
  }
}

function applyExclusionStyle(container, isExcluded) {
  if (isExcluded) {
    // 🎯 UTILISER LE STYLE DE GRISAGE UNIFIÉ
    container.style.filter = GRAYING_STYLE.filter;
    container.style.opacity = GRAYING_STYLE.opacity;
    container.title = "❌ Exclu manuellement";
  } else {
    // Remettre normal SEULEMENT si pas grisé par fourchette
    const playerId = extractPlayerIdFromContainer(container);
    if (!grayedCards.has(playerId)) {
      container.style.opacity = "1";
      container.style.filter = "none";
      container.title = "";
    }
  }
}

// Fonction utilitaire pour extraire l'ID d'un container
function extractPlayerIdFromContainer(container) {
  const img = container.querySelector('img[src*="futgg-player-item-card"]');
  if (img) {
    const match = img.src.match(/futgg-player-item-card\/\d+-(\d+)/);
    return match?.[1] || null;
  }
  return null;
}

// Injection du panneau latéral
function injectSidePanel(isInFilter) {
  // Supprimer l'ancien panneau s'il existe
  const existingPanel = document.getElementById("futgg-side-panel");
  if (existingPanel) {
    existingPanel.remove();
  }

  const panel = document.createElement("div");
  panel.id = "futgg-side-panel";
  panel.innerHTML = `
    <div class="futgg-panel-header">
      <h3>🎮 New Futgg Tool v3.0</h3>
      <button id="futgg-panel-close">×</button>
    </div>
    
    <div class="futgg-panel-content">
      <!-- 🎨 Carte utilisateur élégante -->
      <div id="futgg-user-card" style="background: linear-gradient(135deg, rgba(255,255,255,0.15), rgba(255,255,255,0.05)); border: 1px solid rgba(255,255,255,0.2); border-radius: 12px; padding: 15px; margin-bottom: 15px; backdrop-filter: blur(10px);">
        <div style="display: flex; align-items: center; gap: 12px;">
          <div style="width: 40px; height: 40px; background: linear-gradient(135deg, #667eea, #764ba2); border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 18px; color: white; font-weight: bold; text-shadow: 0 1px 2px rgba(0,0,0,0.3);">
            <span id="futgg-user-avatar">👤</span>
          </div>
          <div style="flex: 1;">
            <div style="font-size: 14px; font-weight: bold; color: white; margin-bottom: 2px;">
              <span id="futgg-user-pseudo">...</span>
            </div>
            <div style="font-size: 11px; color: rgba(255,255,255,0.7); margin-bottom: 2px;">
              Utilisateur connecté
            </div>
            <div style="font-size: 10px; color: rgba(255,255,255,0.6);">
              📁 <span id="futgg-filters-count">Chargement...</span>
            </div>
          </div>
        </div>
      </div>

      <div class="futgg-panel-section" style="margin-bottom: 8px;">
        <h4 style="margin-bottom: 6px;">📊 Statistiques</h4>
        <div id="futgg-stats" style="margin-bottom: 4px;">
          <p style="margin: 0;">Joueurs visibles: <span id="futgg-visible-count">0</span></p>
        </div>
      </div>


      <!-- 🗂️ Mes Filtres -->
      <div class="futgg-panel-section">
        <h4>🗂️ Mes Filtres</h4>
        <div style="margin-bottom: 10px;">
          <select id="saved-filters-list" style="width: 100%; padding: 8px; border: 1px solid #ddd; border-radius: 4px; font-size: 12px;">
            <option value="">Sélectionner un filtre...</option>
          </select>
        </div>
        <div class="futgg-button-group">
          <button id="load-filter">🔄 Charger</button>
          <button id="delete-filter">🗑️ Supprimer</button>
        </div>
      </div>

      <div class="futgg-panel-section">
        <h4 id="assistant-bot-title">🧠 Assistant Bot</h4>
        <div class="futgg-button-group">
          <button id="analyze-and-configure">🎯 Analyser et configurer</button>
        </div>
        <div id="bot-status" style="margin-top: 10px; display: none;">
          <div class="futgg-analysis-summary">
            <p id="bot-status-message">Configuration en cours...</p>
          </div>
        </div>
      </div>

      <!-- 🔴 NOUVELLE SECTION : Cartes à exclure manuellement -->
      <div class="futgg-panel-section" id="cards-to-exclude-section" style="display: none; background: rgba(255, 51, 51, 0.15); border: 2px solid #FF3333;">
        <h4 style="color: #FF3333; margin-bottom: 10px;">⚠️ Cartes à exclure manuellement</h4>
        <p style="font-size: 11px; color: #ffcccc; margin-bottom: 10px;">
          Ces cartes ont une fourchette max inférieure au Prix MAX. Le bot pourrait les acheter trop cher !
        </p>
        <div id="cards-to-exclude-list" style="font-size: 11px; color: #fff; background: rgba(0,0,0,0.3); padding: 8px; border-radius: 4px; margin-bottom: 10px; max-height: 150px; overflow-y: auto;">
          Aucune carte à exclure
        </div>
        <button id="check-all-cards-to-exclude" style="width: 100%; padding: 8px; font-size: 12px; background: #FF3333; border: none; border-radius: 4px; color: #fff; font-weight: bold; cursor: pointer;">
          ✅ Cocher toutes ces cartes
        </button>
      </div>

      <div class="futgg-panel-section">
        <h4 id="excluded-cards-title">✅ Exclusions actives</h4>
        
        <div id="automatic-exclusions">
          <h5 style="font-size: 12px; color: #ccc; margin: 5px 0;">🤖 Exclusions automatiques :</h5>
          <div id="automatic-exclusions-list" style="font-size: 11px; color: #999; margin: 5px 0; background: rgba(0,0,0,0.3); padding: 8px; border-radius: 4px; min-height: 20px;">
            Aucune exclusion automatique
          </div>
          <label style="display: flex; align-items: center; gap: 6px; margin-top: 8px; font-size: 10px; color: #ccc; cursor: pointer;">
            <input type="checkbox" id="include-auto-in-copy" style="transform: scale(0.8);">
            Inclure les auto dans la copie
          </label>
        </div>

        <div id="manual-exclusions" style="display: none;">
          <h5 style="font-size: 12px; color: #ccc; margin: 10px 0 5px 0;">✋ Exclusions manuelles :</h5>
          <div id="manual-exclusions-list" style="font-size: 11px; color: #999; margin: 5px 0; background: rgba(0,0,0,0.3); padding: 8px; border-radius: 4px; word-break: break-all;">
          </div>
          <button id="copy-selected-ids" style="margin-top: 8px; padding: 4px 8px; font-size: 10px; background: rgba(100,100,100,0.3); border: 1px solid #666; border-radius: 3px; color: #ccc; cursor: pointer;">
            📋 Copier les IDs
          </button>
        </div>
      </div>

       <div class="futgg-panel-section" id="bot-settings-section" style="display: none;">
         <h4>🤖 Réglages Bot</h4>
         <div class="futgg-toggle-group">
           <label>
             <input type="checkbox" id="bot-graying-enabled" checked>
             Activer le grisage des cartes dangereuses
           </label>
         </div>
         
         <div id="bot-graying-settings" style="margin-top: 10px;">
           <div class="futgg-input-group">
             <label>Fourchette min (seuil de sécurité):</label>
             <input 
               type="number" 
               id="bot-min-threshold" 
               placeholder="10250" 
               value="10250"
               min="0"
               step="250"
               style="width: 100%;"
             >
             <small style="color: #ccc; font-size: 11px;">
               ⚡ Utilisez les flèches pour incrémenter par 250<br>
               🔴 Les cartes avec fourchette max < ce seuil seront grisées
             </small>
           </div>
           <div class="futgg-button-group">
             <button id="update-display">🔄 Mettre à jour l'affichage</button>
             <button id="reset-display">🔄 Réinitialiser</button>
           </div>
         </div>
       </div>

      <div class="futgg-panel-section">
        <h4 id="actions-title">⚙️ Actions</h4>
        <div class="futgg-button-group">
          <button id="futgg-toggle-edit">${
            isInFilter ? "👁️ Mode Vue" : "✏️ Mode Édition"
          }</button>
          <button id="futgg-save-filter">💾 Sauvegarder Filtre</button>
          <button id="futgg-clear-selection">🗑️ Vider Sélection</button>
        </div>
      </div>

      <!-- ☕ Support Ko-fi (discret) -->
      <div style="text-align: center; padding: 15px 10px; margin-top: 10px; border-top: 1px solid rgba(255,255,255,0.1);">
        <p style="font-size: 10px; color: rgba(255,255,255,0.5); margin: 0 0 8px 0;">
          Cette extension est 100% gratuite
        </p>
        <a href="https://ko-fi.com/futggtool" target="_blank" style="display: inline-flex; align-items: center; gap: 6px; padding: 6px 12px; background: rgba(255, 95, 95, 0.15); border: 1px solid rgba(255, 95, 95, 0.3); border-radius: 6px; color: #ff5f5f; text-decoration: none; font-size: 11px; transition: all 0.2s;">
          <span>☕</span>
          <span>Me soutenir sur Ko-fi</span>
        </a>
      </div>
    </div>
  `;

  // Styles du panneau
  Object.assign(panel.style, {
    position: "fixed",
    top: "0",
    right: "-400px",
    width: "400px",
    height: "100vh",
    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    color: "#fff",
    zIndex: 10000,
    transition: "right 0.3s ease",
    boxShadow: "-5px 0 15px rgba(0,0,0,0.3)",
    overflowY: "auto",
  });

  // Styles CSS pour les éléments du panneau
  const style = document.createElement("style");
  style.textContent = `
    #futgg-side-panel * {
      box-sizing: border-box;
    }
    
    .futgg-panel-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 20px;
      background: rgba(0,0,0,0.2);
      border-bottom: 1px solid rgba(255,255,255,0.1);
    }
    
    .futgg-panel-header h3 {
      margin: 0;
      font-size: 18px;
      font-weight: bold;
    }
    
    #futgg-panel-close {
      background: none;
      border: none;
      color: #fff;
      font-size: 24px;
      cursor: pointer;
      padding: 0;
      width: 30px;
      height: 30px;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    
    .futgg-panel-content {
      padding: 20px;
    }
    
    .futgg-panel-section {
      margin-bottom: 25px;
      padding: 15px;
      background: rgba(255,255,255,0.1);
      border-radius: 8px;
      backdrop-filter: blur(10px);
    }
    
    .futgg-panel-section h4 {
      margin: 0 0 15px 0;
      font-size: 14px;
      font-weight: bold;
      color: #fff;
    }
    
    .futgg-panel-section p {
      margin: 8px 0;
      font-size: 13px;
      color: #e0e0e0;
    }
    
    .futgg-toggle-group {
      margin-bottom: 15px;
    }
    
    .futgg-toggle-group label {
      display: flex;
      align-items: center;
      cursor: pointer;
      font-size: 13px;
    }
    
    .futgg-toggle-group input[type="checkbox"] {
      margin-right: 8px;
      transform: scale(1.2);
    }
    
    .futgg-input-group {
      margin-bottom: 12px;
    }
    
    .futgg-input-group label {
      display: block;
      margin-bottom: 5px;
      font-size: 12px;
      color: #e0e0e0;
    }
    
    .futgg-input-group input {
      width: 100%;
      padding: 8px;
      border: 1px solid rgba(255,255,255,0.3);
      border-radius: 4px;
      background: rgba(255,255,255,0.1);
      color: #fff;
      font-size: 12px;
    }
    
    .futgg-input-group input::placeholder {
      color: rgba(255,255,255,0.5);
    }
    
    .futgg-button-group {
      display: flex;
      gap: 8px;
      flex-wrap: wrap;
    }
    
    .futgg-button-group button {
      flex: 1;
      min-width: 80px;
      padding: 8px 12px;
      border: none;
      border-radius: 6px;
      background: rgba(255,255,255,0.2);
      color: #fff;
      font-size: 11px;
      font-weight: bold;
      cursor: pointer;
      transition: all 0.2s ease;
      backdrop-filter: blur(5px);
    }
    
    .futgg-button-group button:hover {
      background: rgba(255,255,255,0.3);
      transform: translateY(-1px);
    }
    
    .futgg-button-group button:active {
      transform: translateY(0);
    }
    
    #futgg-panel-toggle {
      position: fixed;
      top: 50%;
      right: 20px;
      transform: translateY(-50%);
      width: 50px;
      height: 50px;
      border-radius: 50%;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      border: none;
      color: white;
      font-size: 20px;
      cursor: pointer;
      z-index: 9999;
      box-shadow: 0 4px 15px rgba(0,0,0,0.3);
      transition: all 0.3s ease;
    }
    
    #futgg-panel-toggle:hover {
      transform: translateY(-50%) scale(1.1);
      box-shadow: 0 6px 20px rgba(0,0,0,0.4);
    }
    
    .futgg-status {
      position: fixed;
      top: 20px;
      left: 20px;
      background: rgba(0,0,0,0.8);
      color: #2c3e50;
      padding: 10px 15px;
      border-radius: 5px;
      font-size: 14px;
      font-weight: bold;
      z-index: 9998;
      display: none;
    }
  `;

  document.head.appendChild(style);
  document.body.appendChild(panel);

  // Bouton toggle pour ouvrir/fermer le panneau
  const toggleBtn = document.createElement("button");
  toggleBtn.id = "futgg-panel-toggle";
  toggleBtn.textContent = "🎮";
  toggleBtn.title = "Ouvrir le panneau Futgg";
  document.body.appendChild(toggleBtn);

  // Indicateur de statut
  const statusDiv = document.createElement("div");
  statusDiv.className = "futgg-status";
  statusDiv.textContent = "Mode édition actif";
  document.body.appendChild(statusDiv);

  // Event listeners
  toggleBtn.addEventListener("click", async () => {
    const wasOpen = panel.style.right === "0px";
    panel.style.right = wasOpen ? "-400px" : "0px";
    toggleBtn.style.right = panel.style.right === "0px" ? "420px" : "20px";

    // 🎯 GESTION DES FOOTERS ADTHRIVE GÊNANTS (desktop + mobile)
    const adThriveFooters = [
      "AdThrive_Footer_1_desktop",
      "AdThrive_Footer_1_phone",
    ];

    adThriveFooters.forEach((footerId) => {
      const footer = document.getElementById(footerId);
      if (footer) {
        if (!wasOpen) {
          footer.style.display = "none";
          console.log(`🎯 Footer AdThrive caché: ${footerId}`);
        } else {
          footer.style.display = "";
        }
      }
    });

    // 🎯 CALCULS À LA DEMANDE : Seulement à l'ouverture du panneau
    if (!wasOpen) {
      console.log("🚀 Panneau ouvert - Calculs à la demande démarrés");

      // 1. Injecter les checkboxes avec fourchettes
      injectCheckboxes(false, true, true); // forceShow=false, showPriceRanges=true, preserveGraying=true

      // 2. Mettre à jour les statistiques (cartes actuellement visibles)
      await updateStats();

      // 3. Mettre à jour toutes les listes d'exclusions
      setTimeout(() => {
        updateAllExclusionLists();
      }, 800);

      console.log("✅ Calculs terminés - Stats synchronisées avec les filtres");
    }
  });

  document.getElementById("futgg-panel-close").addEventListener("click", () => {
    panel.style.right = "-400px";
    toggleBtn.style.right = "20px";

    // 🎯 REMETTRE LES FOOTERS À LA FERMETURE
    const adThriveFooters = [
      "AdThrive_Footer_1_desktop",
      "AdThrive_Footer_1_phone",
    ];

    adThriveFooters.forEach((footerId) => {
      const footer = document.getElementById(footerId);
      if (footer) {
        footer.style.display = "";
      }
    });
  });

  document.getElementById("futgg-toggle-edit").addEventListener("click", () => {
    const isCurrentlyEditing = statusDiv.style.display === "block";
    if (isCurrentlyEditing) {
      statusDiv.style.display = "none";
      injectCheckboxes(false, false, true);
    } else {
      statusDiv.style.display = "block";
      injectCheckboxes(true, true, true);
    }

    // Mettre à jour la liste des exclusions manuelles
    updateManualExclusionsList();
  });

  document
    .getElementById("futgg-save-filter")
    .addEventListener("click", async () => {
      await handleSaveOrUpdateFilter();
    });

  // Event listeners pour la gestion des filtres
  document.getElementById("load-filter").addEventListener("click", () => {
    loadSelectedFilter();
  });

  document.getElementById("delete-filter").addEventListener("click", () => {
    deleteSelectedFilter();
  });

  document
    .getElementById("futgg-clear-selection")
    .addEventListener("click", async () => {
      // Vider directement sans confirmation
      console.log("🗑️ Vidage de la sélection");
      saveToStorage({});
      injectCheckboxes(false, false, true); // Pas de fourchettes en mode vue
      await updateStats();

      // Mettre à jour la liste des exclusions manuelles
      updateManualExclusionsList();
    });

  // 🔄 EVENT LISTENER TOGGLE INCLURE AUTO
  document
    .getElementById("include-auto-in-copy")
    .addEventListener("change", (e) => {
      updateCopyButtonText();
    });

  // 📋 EVENT LISTENER BOUTON COPIER IDS
  document
    .getElementById("copy-selected-ids")
    .addEventListener("click", async () => {
      const saved = loadStorage();
      const manualIds = Object.keys(saved);

      // Récupérer les IDs des exclusions automatiques si le toggle est activé
      const includeAuto = document.getElementById(
        "include-auto-in-copy"
      ).checked;
      let allIds = [...manualIds];

      if (includeAuto) {
        // Récupérer les IDs des cartes grisées automatiquement
        const grayedCards = document.querySelectorAll(
          '[style*="grayscale(80%)"][style*="brightness(0.6)"]'
        );
        grayedCards.forEach((container) => {
          const img = container.querySelector(
            'img[src*="futgg-player-item-card"]'
          );
          if (img) {
            const match = img.src.match(/futgg-player-item-card\/\d+-(\d+)/);
            if (match && !manualIds.includes(match[1])) {
              allIds.push(match[1]);
            }
          }
        });
      }

      if (allIds.length === 0) {
        console.warn("⚠️ Aucune carte sélectionnée à copier");
        return;
      }

      try {
        // Copier les IDs dans le presse-papier (format: xxxxx,xxxxx,xxxxx)
        const idsText = allIds.join(",");
        await navigator.clipboard.writeText(idsText);

        // Feedback visuel temporaire
        const btn = document.getElementById("copy-selected-ids");
        const originalText = btn.textContent;
        btn.textContent = "✅ Copié !";
        btn.style.background = "rgba(0,150,0,0.3)";

        setTimeout(() => {
          btn.textContent = originalText;
          btn.style.background = "rgba(100,100,100,0.3)";
        }, 1500);

        console.log(`📋 IDs copiés: ${idsText}`);
      } catch (error) {
        console.error("❌ Erreur copie presse-papier:", error);

        // Fallback: afficher les IDs dans la console
        console.log("📋 IDs à copier manuellement:", allIds.join(","));
      }
    });

  // 🤖 EVENT LISTENERS RÉGLAGES BOT

  // Toggle pour activer/désactiver le grisage
  document
    .getElementById("bot-graying-enabled")
    .addEventListener("change", (e) => {
      const settings = document.getElementById("bot-graying-settings");
      const isEnabled = e.target.checked;

      settings.style.display = isEnabled ? "block" : "none";

      // Si désactivé, réinitialiser l'affichage
      if (!isEnabled) {
        resetCardDisplay();
      }
    });

  // Validation de l'input pour empêcher les valeurs négatives
  document
    .getElementById("bot-min-threshold")
    .addEventListener("input", (e) => {
      let value = parseInt(e.target.value);

      // Empêcher les valeurs négatives
      if (value < 0) {
        e.target.value = 0;
      }

      // Arrondir au multiple de 250 le plus proche
      if (value > 0) {
        const rounded = Math.round(value / 250) * 250;
        if (rounded !== value) {
          e.target.value = rounded;
        }
      }
    });

  // Bouton mettre à jour
  document
    .getElementById("update-display")
    .addEventListener("click", async () => {
      const btn = document.getElementById("update-display");
      const originalText = btn.textContent;
      btn.textContent = "🔄 Analyse en cours...";
      btn.disabled = true;

      try {
        await grayDangerousCards();
      } catch (error) {
        console.error("❌ Erreur grayDangerousCards:", error);
      } finally {
        btn.textContent = originalText;
        btn.disabled = false;
      }
    });

  // Bouton réinitialiser
  document.getElementById("reset-display").addEventListener("click", () => {
    resetCardDisplay();
  });

  // 🧠 EVENT LISTENER POUR LE BOUTON UNIQUE
  document
    .getElementById("analyze-and-configure")
    .addEventListener("click", async () => {
      const btn = document.getElementById("analyze-and-configure");
      const originalText = btn.textContent;

      // Vérifier si un filtre est chargé
      const loadedFilter = localStorage.getItem("currentLoadedFilter");
      const isFilterLoaded = loadedFilter !== null;

      if (isFilterLoaded) {
        btn.textContent = "🔄 Vérification en cours...";
      } else {
        btn.textContent = "🔄 Configuration en cours...";
      }
      btn.disabled = true;

      // Afficher le statut
      document.getElementById("bot-status").style.display = "block";

      if (isFilterLoaded) {
        document.getElementById("bot-status-message").textContent =
          "Vérification de la mise à jour de l'analyse...";
      } else {
        document.getElementById("bot-status-message").textContent =
          "Analyse des cartes en cours...";
      }

      try {
        // 1. CALCULER LES RÉGLAGES OPTIMAUX
        const result = await calculateOptimalBotSettings();

        if (!result.success) {
          document.getElementById(
            "bot-status-message"
          ).innerHTML = `❌ ${result.error}`;
          return;
        }

        const { recommendations, analysis } = result;

        // Stocker les données pour la liste des cartes à exclure ET le Prix MIN pour le grisage
        window.lastBotAnalysis = {
          ...analysis,
          minPrice: recommendations.minPrice,
          maxPrice: recommendations.maxPrice,
        };

        console.log("🎯 window.lastBotAnalysis défini:", {
          minPrice: window.lastBotAnalysis.minPrice,
          maxPrice: window.lastBotAnalysis.maxPrice,
          cardsToExclude: window.lastBotAnalysis.cardsToExclude,
          cardsToExcludeList: window.lastBotAnalysis.cardsToExcludeList?.length,
        });

        // 2. APPLIQUER AUTOMATIQUEMENT LES RÉGLAGES
        document.getElementById("bot-status-message").textContent =
          "Application des réglages...";

        // Activer les réglages bot (éléments cachés)
        const botEnabledCheckbox = document.getElementById(
          "bot-graying-enabled"
        );
        if (botEnabledCheckbox) {
          botEnabledCheckbox.checked = true;
        }

        // Appliquer le prix MIN (élément caché)
        const minInput = document.getElementById("bot-min-threshold");
        if (minInput) {
          minInput.value = recommendations.minPrice;
        }

        // 3. AFFICHER LE RÉSUMÉ FINAL
        // Note: Le grisage et les bordures sont déjà appliqués dans calculateOptimalBotSettings()
        let statusHTML = `
          <strong>✅ ${
            isFilterLoaded
              ? "Analyse mise à jour !"
              : "Bot configuré automatiquement !"
          }</strong><br>
          Prix MIN : ${recommendations.minPrice}<br>
          Prix MAX : ${recommendations.maxPrice}<br>
          Bénéfice minimum : ${formatPrice(
            recommendations.guaranteedProfit
          )}<br>
          <br>
          📌 1ère carte snipable : ${
            recommendations.referenceCard?.playerName || "Inconnue"
          } (${formatPrice(
          recommendations.referenceCard?.marketPrice || 0
        )})<br>
          <br>
          📊 ${analysis.totalCards} cartes analysées<br>
          🎯 ${analysis.snipableCards} cartes snipables<br>
          🔴 ${analysis.dangerousCards} carte(s) grisée(s)<br>
          🚫 ${analysis.outOfRangeCards} carte(s) hors filtre
        `;

        // 5. AFFICHER LA LISTE DES CARTES HORS FILTRE SI IL Y EN A
        if (analysis.outOfRangeCards > 0) {
          statusHTML += `<br><br><div style="background: rgba(158, 158, 158, 0.1); padding: 8px; border-radius: 4px; margin: 5px 0;">
            <strong>🚫 Cartes hors filtre :</strong><br>
            <small>• ${analysis.outOfRangeCardsList.join("<br>• ")}</small>
          </div>`;
        }

        document.getElementById("bot-status-message").innerHTML = statusHTML;

        // 6. METTRE À JOUR LA LISTE DES EXCLUSIONS AUTOMATIQUES
        // Mettre à jour toutes les listes d'exclusions
        updateAllExclusionLists();
      } catch (error) {
        console.error("Erreur configuration bot:", error);
        document.getElementById("bot-status-message").innerHTML =
          "❌ Erreur lors de la configuration";
      } finally {
        btn.textContent = originalText;
        btn.disabled = false;
      }
    });

  // 🔴 Event listener pour le bouton "Cocher toutes les cartes à exclure"
  document
    .getElementById("check-all-cards-to-exclude")
    ?.addEventListener("click", async () => {
      if (
        !window.lastBotAnalysis ||
        !window.lastBotAnalysis.cardsToExcludeList
      ) {
        return;
      }

      const cardsToExclude = window.lastBotAnalysis.cardsToExcludeList;
      const saved = loadStorage();

      // Cocher toutes les cartes à exclure
      for (const card of cardsToExclude) {
        saved[card.id] = card.name;

        // Cocher visuellement la checkbox
        const playerImg = document.querySelector(
          `img[src*="futgg-player-item-card"][src*="${card.id}"]`
        );
        if (playerImg) {
          const container = playerImg.closest("div");
          if (container) {
            const checkbox = container.querySelector(".futgg-id-checkbox");
            if (checkbox) {
              checkbox.checked = true;
            }
            // Appliquer le style d'exclusion
            applyExclusionStyle(container, true);
          }
        }
      }

      // Sauvegarder
      saveToStorage(saved);

      // Mettre à jour les listes
      updateAllExclusionLists();

      // Recalculer automatiquement
      await triggerAutoRecalculation();

      console.log(
        `✅ ${cardsToExclude.length} carte(s) cochée(s) automatiquement`
      );
    });

  // 💰 Les checkboxes et stats seront chargés uniquement à l'ouverture du panneau
}

// Fonction pour griser les cartes pièges (fMax < Prix MIN) ET les cartes cochées
async function grayDangerousCards() {
  const threshold = currentBotThreshold || 10250; // Prix MAX du bot

  console.log(
    `🔍 Grisage des cartes pièges (fMax < Prix MIN) et cartes cochées...`
  );

  const playerImages = document.querySelectorAll(
    'img[src*="futgg-player-item-card"]'
  );
  const saved = loadStorage(); // Cartes exclues manuellement (cochées)

  // Vider et reconstruire la liste des cartes grisées
  grayedCards.clear();

  let grayedCountTraps = 0;
  let grayedCountManual = 0;

  // Récupérer le Prix MIN depuis l'analyse
  const minPrice = window.lastBotAnalysis?.minPrice || 0;

  console.log(`📊 Prix MIN utilisé pour le grisage : ${formatPrice(minPrice)}`);
  console.log(`📊 window.lastBotAnalysis :`, window.lastBotAnalysis);

  for (const img of playerImages) {
    const container = img.closest("div");
    if (!container) continue;

    const match = img.src.match(/futgg-player-item-card\/\d+-(\d+)/);
    const playerId = match?.[1];
    const playerName = img.alt || "Inconnu";

    if (!playerId) continue;

    // Récupérer la Price Range
    let priceRange = priceRangeCache[playerId];
    if (!priceRange) {
      try {
        priceRange = await getPlayerPriceRange(playerId, playerName);
      } catch (error) {
        continue;
      }
    }

    // Vérifier si la carte est cochée (exclue manuellement)
    const isExcludedManually = !!saved[playerId];

    // Vérifier si la carte est un piège (fMax < Prix MIN)
    let isTrap = false;
    if (
      priceRange &&
      priceRange.max !== "N/A" &&
      priceRange.max !== "EXTINCT" &&
      minPrice > 0
    ) {
      const maxPrice = parseInt(priceRange.max);
      isTrap = maxPrice < minPrice;
    }

    if (isTrap || isExcludedManually) {
      // 🔴 CARTE À GRISER (piège OU cochée manuellement)
      container.style.filter = GRAYING_STYLE.filter;
      container.style.opacity = GRAYING_STYLE.opacity;

      if (isTrap && isExcludedManually) {
        container.title = `⚠️❌ PIÈGE (fMax ${formatPrice(
          parseInt(priceRange.max)
        )} < Prix MIN ${formatPrice(minPrice)}) + Exclu manuellement`;
        grayedCards.add(playerId);
        grayedCountTraps++;
      } else if (isTrap) {
        container.title = `⚠️ PIÈGE : fMax ${formatPrice(
          parseInt(priceRange.max)
        )} < Prix MIN ${formatPrice(minPrice)} (exclu automatiquement)`;
        grayedCards.add(playerId);
        grayedCountTraps++;
      } else {
        container.title = `❌ Exclu manuellement (cochée)`;
        grayedCountManual++;
      }
    } else {
      // ✅ CARTE SÛRE - Enlever le grisage si présent (pour garder les bordures colorées visibles)
      const currentFilter = container.style.filter;
      if (currentFilter && currentFilter.includes("grayscale")) {
        console.log(`🟢 Dégrisage de ${playerName}`);
        container.style.filter = "";
        container.style.opacity = "";
        container.title = "";
      }
    }
  }

  // Feedback utilisateur en console
  console.log(
    `✅ Grisage terminé : ${grayedCountTraps} carte(s) piège(s) + ${grayedCountManual} carte(s) cochée(s)`
  );
}

// Fonction pour réinitialiser l'affichage (dé-griser toutes les cartes)
function resetCardDisplay() {
  const playerImages = document.querySelectorAll(
    'img[src*="futgg-player-item-card"]'
  );
  const saved = loadStorage(); // Cartes exclues manuellement
  let resetCount = 0;

  // Vider la mémoire des cartes grisées par fourchette
  grayedCards.clear();
  currentBotThreshold = 10250;

  playerImages.forEach((img) => {
    const container = img.closest("div");
    if (container) {
      const playerId = extractPlayerIdFromContainer(container);

      // Remettre normal SAUF si exclu manuellement
      if (playerId && saved[playerId]) {
        // Garder le grisage pour exclusion manuelle
        container.style.filter = GRAYING_STYLE.filter;
        container.style.opacity = GRAYING_STYLE.opacity;
        container.title = "❌ Exclu manuellement";
      } else {
        // Remettre complètement normal
        container.style.filter = "";
        container.style.opacity = "";
        container.title = "";
        resetCount++;
      }
    }
  });

  console.log(
    `🔄 Grisage fourchette réinitialisé ! ${resetCount} cartes remises à la normale (Exclusions manuelles conservées)`
  );
}

// Fonction pour charger les filtres depuis Supabase
async function loadFiltersFromSupabase(userId) {
  try {
    const response = await fetch(
      `${SUPABASE_URL}/rest/v1/filters?user_id=eq.${encodeURIComponent(
        userId
      )}`,
      {
        method: "GET",
        headers: {
          apikey: SUPABASE_KEY,
          Authorization: `Bearer ${SUPABASE_KEY}`,
        },
      }
    );

    if (!response.ok) {
      throw new Error(`Erreur récupération filtres: ${response.status}`);
    }

    const filters = await response.json();

    if (filters.length > 0) {
      // Convertir les filtres Supabase au format local
      const localFilters = {};
      filters.forEach((filter, index) => {
        const filterId = `filter_${filter.created_at}_${index}`;
        localFilters[filterId] = {
          name: filter.filter_name,
          description: "", // Pas de description dans Supabase pour l'instant
          url: filter.filter_url,
          exclusions: filter.exclusions || [],
          botSettings: filter.bot_settings || {},
          createdAt: new Date(filter.created_at).getTime(),
        };
      });

      // Sauvegarder localement
      await chrome.storage.local.set({ savedFilters: localFilters });
      console.log(`✅ ${filters.length} filtre(s) récupéré(s) depuis Supabase`);
    } else {
      console.log("ℹ️ Aucun filtre trouvé sur Supabase pour cet utilisateur");
    }
  } catch (error) {
    console.error("❌ Erreur récupération filtres Supabase:", error);
  }
}

// Fonction pour mettre à jour le compteur de filtres
async function updateFiltersCount() {
  const filtersCountElement = document.getElementById("futgg-filters-count");
  if (!filtersCountElement) return;

  try {
    const localFilters = await chrome.storage.local.get("savedFilters");
    const filters = localFilters.savedFilters || {};
    const filtersCount = Object.keys(filters).length;

    if (filtersCount === 0) {
      filtersCountElement.textContent = "Aucun filtre trouvé";
    } else if (filtersCount === 1) {
      filtersCountElement.textContent = "1 filtre enregistré";
    } else {
      filtersCountElement.textContent = `${filtersCount} filtres enregistrés`;
    }
  } catch (error) {
    filtersCountElement.textContent = "Erreur de chargement";
  }
}

async function updateStats() {
  const imgs = document.querySelectorAll('img[src*="futgg-player-item-card"]');
  const visibleCount = imgs.length;

  document.getElementById("futgg-visible-count").textContent = visibleCount;

  // Mettre à jour l'affichage du pseudo et de l'avatar
  const pseudoElement = document.getElementById("futgg-user-pseudo");
  const avatarElement = document.getElementById("futgg-user-avatar");

  if (pseudoElement && pseudoElement.textContent === "...") {
    const result = await chrome.storage.local.get("userProfile");
    if (result.userProfile && result.userProfile.pseudo) {
      const pseudo = result.userProfile.pseudo;
      pseudoElement.textContent = pseudo;

      // Générer une initiale stylée pour l'avatar
      if (avatarElement) {
        const initial = pseudo.charAt(0).toUpperCase();
        avatarElement.textContent = initial;
        avatarElement.style.fontSize = "16px";
        avatarElement.style.fontWeight = "bold";
      }
    }
  }

  // Mettre à jour le compteur de filtres
  await updateFiltersCount();
}

// 🔄 FONCTION POUR RECALCUL AUTOMATIQUE DU BOT
async function triggerAutoRecalculation() {
  // Vérifier si le panneau est ouvert et si une analyse a déjà été faite
  const panel = document.getElementById("futgg-side-panel");
  const botStatusMessage = document.getElementById("bot-status-message");

  if (!panel || panel.style.right !== "0px") {
    // Panneau fermé, pas de recalcul nécessaire
    return;
  }

  if (
    !botStatusMessage ||
    botStatusMessage.innerHTML === "Configuration en cours..."
  ) {
    // Pas d'analyse précédente, pas de recalcul
    return;
  }

  console.log("🔄 Recalcul automatique déclenché par coche/décoche");

  try {
    // Recalculer les réglages optimaux
    const result = await calculateOptimalBotSettings();

    if (result.success) {
      const { recommendations, analysis } = result;

      // Stocker les données pour la liste des cartes à exclure ET le Prix MIN pour le grisage
      window.lastBotAnalysis = {
        ...analysis,
        minPrice: recommendations.minPrice,
        maxPrice: recommendations.maxPrice,
      };

      // 1. APPLIQUER LES NOUVEAUX RÉGLAGES
      currentBotThreshold = recommendations.maxPrice;

      // 2. METTRE À JOUR L'AFFICHAGE (sans bouton visible)
      // Note: Le grisage et les bordures sont déjà appliqués dans calculateOptimalBotSettings()
      let statusHTML = `
        <strong>✅ Bot reconfiguré automatiquement !</strong><br>
        Prix MIN : ${recommendations.minPrice}<br>
        Prix MAX : ${recommendations.maxPrice}<br>
        Bénéfice minimum : ${formatPrice(recommendations.guaranteedProfit)}<br>
        <br>
        📌 1ère carte snipable : ${
          recommendations.referenceCard?.playerName || "Inconnue"
        } (${formatPrice(recommendations.referenceCard?.marketPrice || 0)})<br>
        <br>
        📊 ${analysis.totalCards} cartes analysées<br>
        🎯 ${analysis.snipableCards} cartes snipables<br>
        🔴 ${analysis.dangerousCards} carte(s) grisée(s)<br>
        🚫 ${analysis.outOfRangeCards} carte(s) hors filtre
      `;

      // Ajouter la liste des cartes hors filtre si nécessaire
      if (analysis.outOfRangeCards > 0) {
        statusHTML += `<br><br><div style="background: rgba(158, 158, 158, 0.1); padding: 8px; border-radius: 4px; margin: 5px 0;">
          <strong>🚫 Cartes hors filtre :</strong><br>
          <small>• ${analysis.outOfRangeCardsList.join("<br>• ")}</small>
        </div>`;
      }

      botStatusMessage.innerHTML = statusHTML;

      // 4. METTRE À JOUR TOUTES LES LISTES D'EXCLUSIONS
      updateAllExclusionLists();

      console.log("✅ Recalcul automatique terminé");
    }
  } catch (error) {
    console.error("❌ Erreur lors du recalcul automatique:", error);
  }
}

// Fonction pour mettre à jour le texte du bouton de copie
function updateCopyButtonText() {
  const copyBtn = document.getElementById("copy-selected-ids");
  const includeAuto = document.getElementById("include-auto-in-copy");

  if (includeAuto && copyBtn) {
    if (includeAuto.checked) {
      copyBtn.textContent = "📋 Copier les IDs + exclues auto";
    } else {
      copyBtn.textContent = "📋 Copier les IDs";
    }
  }
}

// Fonction pour mettre à jour la liste des exclusions manuelles
function updateManualExclusionsList() {
  const saved = loadStorage();
  const manualExclusionsDiv = document.getElementById("manual-exclusions");
  const manualExclusionsList = document.getElementById(
    "manual-exclusions-list"
  );

  const excludedIds = Object.keys(saved);

  if (excludedIds.length > 0) {
    // Afficher la section des exclusions manuelles
    manualExclusionsDiv.style.display = "block";

    // 🎯 RÉCUPÉRER LES NOMS DES CARTES AU LIEU DES IDS
    const playerNames = [];
    excludedIds.forEach((playerId) => {
      // Chercher la carte correspondante dans le DOM
      const playerImg = document.querySelector(
        `img[src*="futgg-player-item-card"][src*="${playerId}"]`
      );
      if (playerImg && playerImg.alt) {
        playerNames.push(playerImg.alt);
      } else {
        // Chercher dans les données stockées (fallback)
        const playerName = saved[playerId];
        if (playerName && typeof playerName === "string") {
          playerNames.push(playerName);
        } else {
          // Dernier fallback
          playerNames.push(`Joueur ${playerId}`);
        }
      }
    });

    // Afficher les noms avec des puces (format similaire aux exclusions auto)
    manualExclusionsList.innerHTML = playerNames
      .map((name) => `• ${name}`)
      .join("<br>");
  } else {
    // Cacher la section si aucune exclusion manuelle
    manualExclusionsDiv.style.display = "none";
  }

  // Mettre à jour le texte du bouton de copie
  updateCopyButtonText();
}

// 🔍 OBSERVER POUR DÉTECTER LES CHANGEMENTS DE FILTRES
let filterObserver = null;
let lastCardCount = 0;

function setupFilterObserver() {
  // Observer les changements dans la liste des cartes
  const targetNode = document.body;

  if (filterObserver) {
    filterObserver.disconnect();
  }

  filterObserver = new MutationObserver((mutations) => {
    // Compter les cartes actuelles
    const currentCards = document.querySelectorAll(
      'img[src*="futgg-player-item-card"]'
    );
    const currentCount = currentCards.length;

    // Si le nombre de cartes a changé (filtre appliqué)
    if (currentCount !== lastCardCount && currentCount > 0) {
      console.log(
        `🔄 Filtre détecté: ${lastCardCount} → ${currentCount} cartes`
      );
      lastCardCount = currentCount;

      // Si le panneau est ouvert, recalculer les stats
      const panel = document.getElementById("futgg-side-panel");
      if (panel && panel.style.right === "0px") {
        console.log("🔄 Recalcul des stats après filtrage");
        setTimeout(async () => {
          await updateStats();
        }, 500); // Délai pour laisser le DOM se stabiliser
      }
    }
  });

  filterObserver.observe(targetNode, {
    childList: true,
    subtree: true,
  });

  // Initialiser le compteur
  lastCardCount = document.querySelectorAll(
    'img[src*="futgg-player-item-card"]'
  ).length;
}

// Initialisation
if (window.location.href.includes("fut.gg")) {
  // Attendre que la page soit chargée et vérifier la configuration utilisateur
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", async () => {
      const userConfigured = await checkUserSetup();
      if (userConfigured) {
        initializeExtension();
      }
    });
  } else {
    (async () => {
      const userConfigured = await checkUserSetup();
      if (userConfigured) {
        initializeExtension();
      }
    })();
  }
}
