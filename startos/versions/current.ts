import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '16.64.0:0',
  releaseNotes: {
    en_US: `Updated ERPNext to 16.64.0. Adds short descriptions to standard reports, fixes dozens of accounting, stock, point-of-sale and asset bugs, and tightens permission checks on Quality Inspection, Asset and Journal Entry actions.

[Full release notes](https://github.com/frappe/erpnext/releases/tag/v16.64.0)`,
    es_ES: `ERPNext actualizado a 16.64.0. Añade descripciones breves a los informes estándar, corrige decenas de errores de contabilidad, inventario, punto de venta y activos, y refuerza las comprobaciones de permisos en Inspección de Calidad, Activos y Asientos Contables.

[Notas completas de la versión](https://github.com/frappe/erpnext/releases/tag/v16.64.0)`,
    de_DE: `ERPNext auf 16.64.0 aktualisiert. Ergänzt Standardberichte um Kurzbeschreibungen, behebt Dutzende Fehler in Buchhaltung, Lager, Kassensystem und Anlagen und verschärft die Berechtigungsprüfungen bei Qualitätsprüfung, Anlagen und Buchungssätzen.

[Vollständige Versionshinweise](https://github.com/frappe/erpnext/releases/tag/v16.64.0)`,
    pl_PL: `Zaktualizowano ERPNext do 16.64.0. Dodaje krótkie opisy do raportów standardowych, naprawia dziesiątki błędów w księgowości, magazynie, punkcie sprzedaży i środkach trwałych oraz zaostrza kontrolę uprawnień w Kontroli Jakości, Środkach Trwałych i Zapisach Księgowych.

[Pełne informacje o wydaniu](https://github.com/frappe/erpnext/releases/tag/v16.64.0)`,
    fr_FR: `ERPNext mis à jour vers 16.64.0. Ajoute de courtes descriptions aux rapports standard, corrige des dizaines de bogues en comptabilité, stock, point de vente et immobilisations, et renforce les contrôles d’autorisation sur l’Inspection Qualité, les Immobilisations et les Écritures de Journal.

[Notes de version complètes](https://github.com/frappe/erpnext/releases/tag/v16.64.0)`,
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
