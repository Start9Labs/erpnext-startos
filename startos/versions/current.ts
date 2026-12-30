import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '16.64.2:0',
  releaseNotes: {
    en_US: `Updated ERPNext to 16.64.2, which keeps transferred materials reserved for a Work Order when its source and work-in-progress warehouses are the same.

The bundled Frappe framework moves to 16.69.1:

- User API secrets are now stored as one-way hashes. Existing API keys keep working; if any cannot be converted, system managers get a notification listing the users who need new ones.
- Password fields are only readable by users with permission to read the document.
- Fixes PDF generation for print formats with repeating headers or footers, and several two-factor sign-in problems.
- Lists can be grouped by assigned person, and phone fields have a country picker.

[Full release notes](https://github.com/frappe/erpnext/releases/tag/v16.64.2) · [Frappe release notes](https://github.com/frappe/frappe/releases/tag/v16.69.0)`,
    es_ES: `ERPNext actualizado a 16.64.2, que mantiene reservados para una orden de trabajo los materiales transferidos cuando sus almacenes de origen y de trabajo en curso son el mismo.

El framework Frappe incluido pasa a 16.69.1:

- Los secretos de API de los usuarios se guardan ahora como hashes irreversibles. Las claves de API existentes siguen funcionando; si alguna no se puede convertir, los administradores del sistema reciben una notificación con los usuarios que necesitan una nueva.
- Los campos de contraseña solo pueden leerlos los usuarios con permiso de lectura del documento.
- Corrige la generación de PDF en formatos de impresión con encabezados o pies de página repetidos y varios problemas del inicio de sesión en dos pasos.
- Las listas se pueden agrupar por persona asignada y los campos de teléfono incluyen un selector de país.

[Notas completas de la versión](https://github.com/frappe/erpnext/releases/tag/v16.64.2) · [Notas de Frappe](https://github.com/frappe/frappe/releases/tag/v16.69.0)`,
    de_DE: `ERPNext auf 16.64.2 aktualisiert. Umgelagerte Materialien bleiben nun für einen Arbeitsauftrag reserviert, wenn Ausgangslager und Lager für laufende Arbeiten identisch sind.

Das enthaltene Frappe-Framework wird auf 16.69.1 aktualisiert:

- API-Geheimnisse von Benutzern werden jetzt als Einweg-Hashes gespeichert. Bestehende API-Schlüssel funktionieren weiter; lässt sich einer nicht umwandeln, erhalten Systemmanager eine Benachrichtigung mit den Benutzern, die einen neuen benötigen.
- Passwortfelder können nur noch von Benutzern mit Leseberechtigung für das Dokument gelesen werden.
- Behebt die PDF-Erstellung bei Druckformaten mit wiederholten Kopf- oder Fußzeilen sowie mehrere Probleme bei der Zwei-Faktor-Anmeldung.
- Listen lassen sich nach zugewiesener Person gruppieren, und Telefonfelder haben eine Länderauswahl.

[Vollständige Versionshinweise](https://github.com/frappe/erpnext/releases/tag/v16.64.2) · [Frappe-Versionshinweise](https://github.com/frappe/frappe/releases/tag/v16.69.0)`,
    pl_PL: `Zaktualizowano ERPNext do 16.64.2. Przeniesione materiały pozostają teraz zarezerwowane dla zlecenia pracy, gdy jego magazyn źródłowy i magazyn produkcji w toku są takie same.

Dołączony framework Frappe zaktualizowano do 16.69.1:

- Sekrety API użytkowników są teraz przechowywane jako jednokierunkowe skróty. Istniejące klucze API nadal działają; jeśli któregoś nie da się przekonwertować, menedżerowie systemu otrzymają powiadomienie z listą użytkowników, którzy potrzebują nowego.
- Pola haseł mogą odczytać tylko użytkownicy z uprawnieniem do odczytu dokumentu.
- Naprawia generowanie plików PDF dla formatów wydruku z powtarzanymi nagłówkami lub stopkami oraz kilka problemów z logowaniem dwuskładnikowym.
- Listy można grupować według przypisanej osoby, a pola telefonu mają wybór kraju.

[Pełne informacje o wydaniu](https://github.com/frappe/erpnext/releases/tag/v16.64.2) · [Informacje o wydaniu Frappe](https://github.com/frappe/frappe/releases/tag/v16.69.0)`,
    fr_FR: `ERPNext mis à jour vers 16.64.2, qui conserve la réservation des matériaux transférés pour un ordre de fabrication lorsque ses entrepôts source et de travaux en cours sont identiques.

Le framework Frappe inclus passe à 16.69.1 :

- Les secrets d’API des utilisateurs sont désormais stockés sous forme de hachages irréversibles. Les clés d’API existantes continuent de fonctionner ; si l’une d’elles ne peut pas être convertie, les responsables système reçoivent une notification indiquant les utilisateurs qui en ont besoin d’une nouvelle.
- Les champs de mot de passe ne sont lisibles que par les utilisateurs autorisés à lire le document.
- Corrige la génération de PDF pour les formats d’impression avec en-têtes ou pieds de page répétés, ainsi que plusieurs problèmes de connexion à deux facteurs.
- Les listes peuvent être regroupées par personne assignée, et les champs de téléphone proposent un sélecteur de pays.

[Notes de version complètes](https://github.com/frappe/erpnext/releases/tag/v16.64.2) · [Notes de version de Frappe](https://github.com/frappe/frappe/releases/tag/v16.69.0)`,
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
