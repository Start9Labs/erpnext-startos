import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '16.63.0:0',
  releaseNotes: {
    en_US: `Updated ERPNext to 16.63.0.

- Changed: custom API rows in Financial Report Templates only run methods registered by an installed app; a report using an unregistered method stops and names the row
- New: a Complete Work Order Based On setting in Manufacturing Settings decides whether process loss counts toward completing a Work Order
- New: Sales Orders created from a Quotation, and Purchase Orders from a Supplier Quotation, can exceed the quoted quantity, with a warning
- Fixes across accounting, selling, buying, stock, point of sale and manufacturing, including stricter permission and company checks on reports and invoices, and sanitized terms and conditions on customer order pages
- Lower memory use and faster stock, purchase and sales order processing

[Full release notes](https://github.com/frappe/erpnext/releases/tag/v16.63.0)`,
    es_ES: `ERPNext actualizado a 16.63.0.

- Cambio: las filas de API personalizadas en las Plantillas de informes financieros solo ejecutan métodos registrados por una aplicación instalada; un informe que use un método no registrado se detiene e indica la fila
- Nuevo: el ajuste Completar orden de trabajo según, en la Configuración de fabricación, decide si la pérdida de proceso cuenta para completar una Orden de trabajo
- Nuevo: las Órdenes de venta creadas desde una Cotización, y las Órdenes de compra desde una Cotización de proveedor, pueden superar la cantidad cotizada, con un aviso
- Correcciones en contabilidad, ventas, compras, inventario, punto de venta y fabricación, con controles de permisos y de empresa más estrictos en informes y facturas, y términos y condiciones saneados en las páginas de pedidos de clientes
- Menor uso de memoria y procesamiento más rápido de inventario, compras y órdenes de venta

[Notas completas](https://github.com/frappe/erpnext/releases/tag/v16.63.0)`,
    de_DE: `ERPNext auf 16.63.0 aktualisiert.

- Geändert: benutzerdefinierte API-Zeilen in Finanzberichtsvorlagen führen nur noch Methoden aus, die eine installierte App registriert; ein Bericht mit einer nicht registrierten Methode bricht ab und nennt die Zeile
- Neu: die Einstellung „Arbeitsauftrag abschließen basierend auf“ in den Fertigungseinstellungen legt fest, ob Prozessverluste zum Abschluss eines Arbeitsauftrags zählen
- Neu: aus einem Angebot erstellte Kundenaufträge und aus einem Lieferantenangebot erstellte Bestellungen dürfen die angebotene Menge mit einer Warnung überschreiten
- Korrekturen in Buchhaltung, Verkauf, Einkauf, Lager, Kasse und Fertigung, darunter strengere Berechtigungs- und Unternehmensprüfungen bei Berichten und Rechnungen sowie bereinigte Geschäftsbedingungen auf Kundenauftragsseiten
- Geringerer Speicherverbrauch und schnellere Verarbeitung von Lager, Einkauf und Kundenaufträgen

[Vollständige Versionshinweise](https://github.com/frappe/erpnext/releases/tag/v16.63.0)`,
    pl_PL: `Zaktualizowano ERPNext do 16.63.0.

- Zmiana: niestandardowe wiersze API w Szablonach raportów finansowych uruchamiają tylko metody zarejestrowane przez zainstalowaną aplikację; raport używający niezarejestrowanej metody zatrzymuje się i wskazuje wiersz
- Nowość: ustawienie Zakończ zlecenie produkcyjne na podstawie w Ustawieniach produkcji decyduje, czy straty procesowe liczą się do zakończenia Zlecenia produkcyjnego
- Nowość: Zamówienia sprzedaży utworzone z Oferty oraz Zamówienia zakupu utworzone z Oferty dostawcy mogą przekroczyć oferowaną ilość, z ostrzeżeniem
- Poprawki w księgowości, sprzedaży, zakupach, magazynie, punkcie sprzedaży i produkcji, w tym ściślejsze sprawdzanie uprawnień i firmy w raportach i fakturach oraz oczyszczone warunki handlowe na stronach zamówień klientów
- Mniejsze zużycie pamięci i szybsze przetwarzanie magazynu, zakupów i zamówień sprzedaży

[Pełne informacje o wydaniu](https://github.com/frappe/erpnext/releases/tag/v16.63.0)`,
    fr_FR: `Mise à jour d'ERPNext vers 16.63.0.

- Modifié : les lignes d'API personnalisées des Modèles de rapport financier n'exécutent plus que des méthodes enregistrées par une application installée ; un rapport utilisant une méthode non enregistrée s'arrête et indique la ligne
- Nouveau : le paramètre Terminer l'ordre de fabrication selon, dans les Paramètres de fabrication, décide si les pertes de processus comptent pour terminer un Ordre de fabrication
- Nouveau : les Commandes client créées depuis un Devis, et les Bons de commande créés depuis un Devis fournisseur, peuvent dépasser la quantité du devis, avec un avertissement
- Corrections en comptabilité, ventes, achats, stocks, point de vente et fabrication, dont des contrôles d'autorisation et de société plus stricts sur les rapports et factures, et des conditions générales assainies sur les pages de commande client
- Moins de mémoire utilisée et traitement plus rapide des stocks, des achats et des commandes client

[Notes de version complètes](https://github.com/frappe/erpnext/releases/tag/v16.63.0)`,
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
