import { t } from "../../infrastructure/i18n.js";

export class HotkeysController {
  constructor(gameState, hud) {
    this.state = gameState;
    this.hud = hud;
    this.#bind();
  }

  #bind() {
    window.addEventListener("keydown", (e) => {
      if (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA") {
        return;
      }

      if (e.code === "KeyP") {
        const paused = this.state.togglePause();
        this.hud.showToast(
          paused
            ? t("toastPaused")
            : t("toastSpeed", { speed: this.state.gameSpeed }),
          false,
        );
        return;
      }

      if (e.code === "Equal" || e.code === "NumpadAdd") {
        const speed = this.state.changeGameSpeed(1);
        this.hud.showToast(t("toastSpeedUp", { speed }), false);
        return;
      }

      if (e.code === "Minus" || e.code === "NumpadSubtract") {
        const speed = this.state.changeGameSpeed(-1);
        this.hud.showToast(t("toastSpeedDown", { speed }), false);
        return;
      }

      if (e.code === "Escape") {
        this.hud.handleEscape();
        return;
      }

      if (e.code.startsWith("Digit")) {
        const digit = Number(e.code.slice(5));
        const index = digit === 0 ? 9 : digit - 1;
        if (index >= 0 && index <= 9) {
          this.hud.handleCategoryHotkey(index);
        }
      }
    });
  }
}
