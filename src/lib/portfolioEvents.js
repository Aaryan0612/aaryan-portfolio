export const PORTFOLIO_EVENT_OPEN_PROJECT = "portfolio:open-project";
export const PORTFOLIO_EVENT_FOCUS_LAB = "portfolio:focus-lab";
export const PORTFOLIO_EVENT_OPEN_CREATIVE = "portfolio:open-creative";
export const PORTFOLIO_EVENT_OPEN_STATUS = "portfolio:open-status";
export const PORTFOLIO_EVENT_OPEN_SKILL = "portfolio:open-skill";
export const PORTFOLIO_EVENT_OPEN_WHO = "portfolio:open-who";

function dispatchPortfolioEvent(type, detail = {}) {
  window.dispatchEvent(new CustomEvent(type, { detail }));
}

export function openProjectFromCommand(id) {
  dispatchPortfolioEvent(PORTFOLIO_EVENT_OPEN_PROJECT, { id });
}

export function focusLabProjectFromCommand(id) {
  dispatchPortfolioEvent(PORTFOLIO_EVENT_FOCUS_LAB, { id });
}

export function openCreativeFromCommand(id) {
  dispatchPortfolioEvent(PORTFOLIO_EVENT_OPEN_CREATIVE, { id });
}

export function openStatusFromCommand(view = "status") {
  dispatchPortfolioEvent(PORTFOLIO_EVENT_OPEN_STATUS, { view });
}

export function openSkillFromCommand(id) {
  dispatchPortfolioEvent(PORTFOLIO_EVENT_OPEN_SKILL, { id });
}

export function openWhoFromCommand() {
  dispatchPortfolioEvent(PORTFOLIO_EVENT_OPEN_WHO, {});
}
