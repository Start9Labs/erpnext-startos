import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '16.64.1:0',
  releaseNotes: {
    en_US: `Updated ERPNext to 16.64.1, a large bug-fix release covering accounting, stock, manufacturing, asset and point-of-sale errors. The update recalculates billed amounts on Purchase Receipts affected by certain debit notes. Bank Statement Import now checks file permissions, and employees see only their own call logs by default.

Also fixes live updates and notifications over HTTPS, and browser processes left running after generating PDFs with Chrome.

[Full release notes](https://github.com/frappe/erpnext/releases/tag/v16.64.1)`,
    es_ES: `ERPNext actualizado a 16.64.1, una amplia versión de corrección de errores de contabilidad, inventario, fabricación, activos y punto de venta. La actualización recalcula los importes facturados en los recibos de compra afectados por ciertas notas de débito. La importación de extractos bancarios ahora comprueba los permisos del archivo y los empleados solo ven sus propios registros de llamadas de forma predeterminada.

También corrige las actualizaciones y notificaciones en vivo a través de HTTPS, y los procesos del navegador que quedaban en ejecución tras generar PDF con Chrome.

[Notas completas de la versión](https://github.com/frappe/erpnext/releases/tag/v16.64.1)`,
    de_DE: `ERPNext auf 16.64.1 aktualisiert, eine umfangreiche Fehlerbehebungsversion für Buchhaltung, Lager, Fertigung, Anlagen und Kassensystem. Das Update berechnet die abgerechneten Beträge in Kaufbelegen neu, die von bestimmten Lastschriften betroffen sind. Der Kontoauszugsimport prüft nun die Dateiberechtigungen, und Mitarbeiter sehen standardmäßig nur ihre eigenen Anruflisten.

Behebt außerdem Live-Aktualisierungen und Benachrichtigungen über HTTPS sowie Browserprozesse, die nach der PDF-Erstellung mit Chrome weiterliefen.

[Vollständige Versionshinweise](https://github.com/frappe/erpnext/releases/tag/v16.64.1)`,
    pl_PL: `Zaktualizowano ERPNext do 16.64.1, obszernego wydania z poprawkami błędów w księgowości, magazynie, produkcji, środkach trwałych i punkcie sprzedaży. Aktualizacja przelicza zafakturowane kwoty na potwierdzeniach zakupu, których dotyczą niektóre noty debetowe. Import wyciągów bankowych sprawdza teraz uprawnienia do pliku, a pracownicy domyślnie widzą tylko własne rejestry połączeń.

Naprawia także aktualizacje i powiadomienia na żywo przez HTTPS oraz procesy przeglądarki pozostające uruchomione po generowaniu plików PDF za pomocą Chrome.

[Pełne informacje o wydaniu](https://github.com/frappe/erpnext/releases/tag/v16.64.1)`,
    fr_FR: `ERPNext mis à jour vers 16.64.1, une importante version corrective couvrant la comptabilité, le stock, la fabrication, les immobilisations et le point de vente. La mise à jour recalcule les montants facturés sur les reçus d’achat concernés par certaines notes de débit. L’import de relevés bancaires vérifie désormais les autorisations du fichier, et les employés ne voient par défaut que leurs propres journaux d’appels.

Corrige également les mises à jour et notifications en direct via HTTPS, ainsi que les processus de navigateur restant actifs après la génération de PDF avec Chrome.

[Notes de version complètes](https://github.com/frappe/erpnext/releases/tag/v16.64.1)`,
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
