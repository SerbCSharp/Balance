import { BaseView } from "./BaseView.js";
import { t, getLanguage } from "../../infrastructure/i18n.js";

export class SettingsMenuView extends BaseView {
  constructor({
    settings,
    onUpdateSettings,
    onLanguageChanged,
    onOpenControls,
    onExportFile,
    onImportFile,
    onReset,
    onNotify,
    onOpenMenu,
  } = {}) {
    super("div", "", "settings-wrap");
    this.settings = { offlineProgress: false, ...(settings || {}) };
    this.onUpdateSettings = onUpdateSettings;
    this.onLanguageChanged = onLanguageChanged;
    this.onOpenControls = onOpenControls;
    this.onExportFile = onExportFile;
    this.onImportFile = onImportFile;
    this.onReset = onReset;
    this.onNotify = onNotify;
    this.onOpenMenu = onOpenMenu;
    this.isOpen = false;

    this.#buildScaffold();
    this.#bindOutsideClick();
  }

  toggle(forceState) {
    const next = forceState !== undefined ? forceState : !this.isOpen;
    if (next && !this.isOpen && this.onOpenMenu) {
      this.onOpenMenu();
    }
    this.isOpen = next;
    this.popoverEl.classList.toggle("hidden", !this.isOpen);
    this.btnEl.classList.toggle("active", this.isOpen);
  }

  #buildScaffold() {
    this.btnEl = document.createElement("button");
    this.btnEl.id = "btn-toggle-settings";
    this.btnEl.className = "action-btn settings-btn";
    this.btnEl.textContent = "⚙️";
    this.btnEl.addEventListener("click", (e) => {
      e.stopPropagation();
      this.toggle();
    });

    this.popoverEl = document.createElement("div");
    this.popoverEl.id = "settings-popover";
    this.popoverEl.className = "settings-popover hidden";
    this.popoverEl.addEventListener("click", (e) => e.stopPropagation());

    const offlineRow = this.#createOfflineOption();

    this.langBtn = this.#createActionButton(
      "btn-toggle-language",
      "settings-file-btn",
      () => {
        const nextLang = getLanguage() === "ru" ? "en" : "ru";
        this.settings = this.onUpdateSettings
          ? this.onUpdateSettings({ language: nextLang })
          : { ...this.settings, language: nextLang };
        this.render();
        this.onLanguageChanged?.(nextLang);
        this.onNotify?.(t("langSwitched"), false);
      },
    );

    this.controlsBtn = this.#createActionButton(
      "btn-open-controls",
      "settings-file-btn",
      () => this.onOpenControls?.(),
    );

    this.exportBtn = this.#createActionButton(
      "btn-export-save",
      "settings-file-btn",
      () => this.onExportFile?.(),
    );

    const { importBtn, fileInput } = this.#createImportControl();
    this.importBtn = importBtn;

    this.resetBtn = this.#createActionButton(
      "btn-reset-game",
      "settings-reset-btn",
      () => this.onReset?.(),
    );

    this.popoverEl.append(
      offlineRow,
      this.#createDivider(),
      this.langBtn,
      this.controlsBtn,
      this.exportBtn,
      this.importBtn,
      fileInput,
      this.#createDivider(),
      this.resetBtn,
    );
    this.el.append(this.btnEl, this.popoverEl);
    this.render();
  }

  render() {
    this.btnEl.title = t("settingsTitle");
    this.offlineTitleEl.textContent = t("offlineTitle");
    this.offlineDescEl.textContent = t("offlineDesc");
    this.langBtn.textContent = t("langLabel");
    this.controlsBtn.textContent = t("btnControls");
    this.exportBtn.textContent = t("btnExport");
    this.importBtn.textContent = t("btnImport");
    this.resetBtn.textContent = t("btnReset");
  }

  #createOfflineOption() {
    const row = document.createElement("label");
    row.className = "settings-option";

    const textWrap = document.createElement("div");
    textWrap.className = "settings-option-text";

    this.offlineTitleEl = document.createElement("b");
    this.offlineDescEl = document.createElement("span");
    textWrap.append(this.offlineTitleEl, this.offlineDescEl);

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = Boolean(this.settings.offlineProgress);
    checkbox.addEventListener("change", () => {
      const nextValue = checkbox.checked;
      this.settings = this.onUpdateSettings
        ? this.onUpdateSettings({ offlineProgress: nextValue })
        : { ...this.settings, offlineProgress: nextValue };

      this.onNotify?.(t(nextValue ? "offlineOn" : "offlineOff"), false);
    });

    row.append(textWrap, checkbox);
    return row;
  }

  #createImportControl() {
    const fileInput = document.createElement("input");
    fileInput.type = "file";
    fileInput.accept = ".json,application/json";
    fileInput.className = "hidden";
    fileInput.addEventListener("change", async () => {
      const file = fileInput.files?.[0];
      fileInput.value = "";
      if (file && this.onImportFile) {
        await this.onImportFile(file);
      }
    });

    const importBtn = this.#createActionButton(
      "btn-import-save",
      "settings-file-btn",
      () => fileInput.click(),
    );

    return { importBtn, fileInput };
  }

  #createActionButton(id, className, onClick) {
    const btn = document.createElement("button");
    btn.id = id;
    btn.className = className;
    btn.addEventListener("click", () => {
      this.toggle(false);
      onClick();
    });
    return btn;
  }

  #createDivider() {
    const div = document.createElement("div");
    div.className = "settings-divider";
    return div;
  }

  #bindOutsideClick() {
    document.addEventListener("pointerdown", (e) => {
      if (this.isOpen && !this.el.contains(e.target)) {
        this.toggle(false);
      }
    });
  }
}
