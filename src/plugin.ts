/// <reference path="../kino.d.ts" />
/**
 * Punto de entrada único del plugin LectorTMO para Kino.
 * Empaquetado a plugin.js mediante `npm run build:plugin`.
 */

export {
  home,
  search,
  browse,
  episodes,
  details,
  resolve,
  validateSettings,
  settingsStatus,
  action,
} from "./exports/catalog";

export { screen, screenEvent } from "./ui/screens";
