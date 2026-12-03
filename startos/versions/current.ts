import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '16.62.0:0',
  releaseNotes: {
    en_US: `Updated ERPNext to 16.62.0.

- New: Standard Cost valuation method, with fixed per-item rates and variance accounts
- New: BOM Browser page showing every level of a bill of materials in one tree
- New: option to turn off operations and Job Cards in Manufacturing Settings; sites already using them keep it on
- Fixes across accounting, selling, buying, stock, manufacturing, subcontracting and projects, including tighter permission checks on invoices, payments, portal pages and employee search
- Security: Plaid access tokens are now stored as protected passwords, and guests can no longer open Issue records from the website

[Full release notes](https://github.com/frappe/erpnext/releases/tag/v16.62.0)`,
    es_ES: `ERPNext actualizado a 16.62.0.

- Nuevo: método de valoración Costo estándar, con tarifas fijas por artículo y cuentas de variación
- Nuevo: página Explorador de LdM que muestra todos los niveles de una lista de materiales en un solo árbol
- Nuevo: opción para desactivar operaciones y Tarjetas de Trabajo en la Configuración de Fabricación; los sitios que ya las usan la mantienen activada
- Correcciones en contabilidad, ventas, compras, inventario, fabricación, subcontratación y proyectos, con controles de permisos más estrictos en facturas, pagos, páginas del portal y búsqueda de empleados
- Seguridad: los tokens de acceso de Plaid se guardan ahora como contraseñas protegidas, y los invitados ya no pueden abrir registros de Incidencias desde el sitio web

[Notas completas](https://github.com/frappe/erpnext/releases/tag/v16.62.0)`,
    de_DE: `ERPNext auf 16.62.0 aktualisiert.

- Neu: Bewertungsmethode Standardkosten mit festen Sätzen je Artikel und Abweichungskonten
- Neu: Stücklisten-Browser, der alle Ebenen einer Stückliste in einem Baum zeigt
- Neu: Option in den Fertigungseinstellungen, Arbeitsgänge und Arbeitskarten abzuschalten; Sites, die sie bereits nutzen, behalten sie aktiviert
- Korrekturen in Buchhaltung, Verkauf, Einkauf, Lager, Fertigung, Fremdfertigung und Projekten, darunter strengere Berechtigungsprüfungen bei Rechnungen, Zahlungen, Portalseiten und der Mitarbeitersuche
- Sicherheit: Plaid-Zugriffstoken werden jetzt als geschützte Passwörter gespeichert, und Gäste können Vorgänge (Issues) nicht mehr über die Website öffnen

[Vollständige Versionshinweise](https://github.com/frappe/erpnext/releases/tag/v16.62.0)`,
    pl_PL: `Zaktualizowano ERPNext do 16.62.0.

- Nowość: metoda wyceny Koszt standardowy, ze stałymi stawkami dla towarów i kontami odchyleń
- Nowość: strona Przeglądarka BOM pokazująca wszystkie poziomy zestawienia materiałów w jednym drzewie
- Nowość: opcja wyłączenia operacji i Kart pracy w Ustawieniach produkcji; witryny, które już z nich korzystają, zachowują ją włączoną
- Poprawki w księgowości, sprzedaży, zakupach, magazynie, produkcji, podwykonawstwie i projektach, w tym ściślejsze sprawdzanie uprawnień do faktur, płatności, stron portalu i wyszukiwania pracowników
- Bezpieczeństwo: tokeny dostępu Plaid są teraz przechowywane jako chronione hasła, a goście nie mogą już otwierać Zgłoszeń ze strony internetowej

[Pełne informacje o wydaniu](https://github.com/frappe/erpnext/releases/tag/v16.62.0)`,
    fr_FR: `Mise à jour d'ERPNext vers 16.62.0.

- Nouveau : méthode de valorisation Coût standard, avec des taux fixes par article et des comptes d'écart
- Nouveau : page Navigateur de nomenclature affichant tous les niveaux d'une nomenclature dans un seul arbre
- Nouveau : option pour désactiver les opérations et les Fiches de travail dans les Paramètres de fabrication ; les sites qui les utilisent déjà la gardent activée
- Corrections en comptabilité, ventes, achats, stocks, fabrication, sous-traitance et projets, dont des contrôles d'autorisation plus stricts sur les factures, paiements, pages du portail et la recherche d'employés
- Sécurité : les jetons d'accès Plaid sont désormais stockés comme mots de passe protégés, et les invités ne peuvent plus ouvrir les tickets depuis le site web

[Notes de version complètes](https://github.com/frappe/erpnext/releases/tag/v16.62.0)`,
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
