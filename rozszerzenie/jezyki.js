'use strict';
const ARKLang=(()=>{
  // Klucze są polskimi etykietami referencyjnymi, wartości w kolejności EN, DE, FR.
  const dict={
  "ARK • Pasek Google": [
    "ARK • Google Bar",
    "ARK • Google-Leiste",
    "ARK • Barre Google"
  ],
  "Pasek Google": [
    "Google Bar",
    "Google-Leiste",
    "Barre Google"
  ],
  "Włączony": [
    "On",
    "An",
    "Activée"
  ],
  "Wyłączony": [
    "Off",
    "Aus",
    "Désactivée"
  ],
  "Pokaż pasek": [
    "Show the bar",
    "Leiste anzeigen",
    "Afficher la barre"
  ],
  "Ustawienia": [
    "Settings",
    "Einstellungen",
    "Paramètres"
  ],
  "Wygląd i menu": [
    "Appearance & menu",
    "Darstellung & Menü",
    "Apparence et menu"
  ],
  "Aplikacje": [
    "Apps",
    "Apps",
    "Applications"
  ],
  "Aktualizacje": [
    "Updates",
    "Updates",
    "Mises à jour"
  ],
  "Język": [
    "Language",
    "Sprache",
    "Langue"
  ],
  "Styl paska": [
    "Bar style",
    "Leistenstil",
    "Style de la barre"
  ],
  "Kafelki": [
    "Tiles",
    "Kacheln",
    "Tuiles"
  ],
  "Klasyczny 2011": [
    "Classic 2011",
    "Klassisch 2011",
    "Classique 2011"
  ],
  "Wyrównanie": [
    "Alignment",
    "Ausrichtung",
    "Alignement"
  ],
  "Lewa": [
    "Left",
    "Links",
    "Gauche"
  ],
  "Środek": [
    "Center",
    "Mitte",
    "Centre"
  ],
  "Prawa": [
    "Right",
    "Rechts",
    "Droite"
  ],
  "Menu aplikacji Google": [
    "Google apps menu",
    "Google-Apps-Menü",
    "Menu des applications Google"
  ],
  "Pozycja menu": [
    "Menu position",
    "Menüposition",
    "Position du menu"
  ],
  "W nagłówku Google": [
    "In the Google header",
    "Im Google-Kopfbereich",
    "Dans l’en-tête Google"
  ],
  "Na początku paska": [
    "Start of the bar",
    "Am Anfang der Leiste",
    "Au début de la barre"
  ],
  "Na środku paska": [
    "Center of the bar",
    "In der Mitte der Leiste",
    "Au centre de la barre"
  ],
  "Na końcu paska": [
    "End of the bar",
    "Am Ende der Leiste",
    "À la fin de la barre"
  ],
  "Ikona menu": [
    "Menu icon",
    "Menüsymbol",
    "Icône du menu"
  ],
  "9 kropek": [
    "9 dots",
    "9 Punkte",
    "9 points"
  ],
  "Kolorowe G": [
    "Colorful G",
    "Buntes G",
    "G multicolore"
  ],
  "Po kliknięciu ikony": [
    "On icon click",
    "Beim Klick auf das Symbol",
    "Au clic sur l’icône"
  ],
  "Oryginalne menu Google": [
    "Original Google menu",
    "Originales Google-Menü",
    "Menu Google d’origine"
  ],
  "Druga belka ARK": [
    "Second ARK bar",
    "Zweite ARK-Leiste",
    "Deuxième barre ARK"
  ],
  "Dopasuj wygląd i działanie": [
    "Customize appearance and behavior",
    "Darstellung und Verhalten anpassen",
    "Personnaliser l’apparence et le comportement"
  ],
  "Motyw": [
    "Theme",
    "Design",
    "Thème"
  ],
  "Ciemny": [
    "Dark",
    "Dunkel",
    "Sombre"
  ],
  "Jasny": [
    "Light",
    "Hell",
    "Clair"
  ],
  "Auto": [
    "Auto",
    "Auto",
    "Auto"
  ],
  "Według systemu": [
    "Follow system",
    "Systemeinstellung verwenden",
    "Suivre le système"
  ],
  "Podpisy pod ikonami": [
    "Labels below icons",
    "Beschriftung unter Symbolen",
    "Libellés sous les icônes"
  ],
  "Podkreślaj nazwy aplikacji": [
    "Underline app names",
    "App-Namen unterstreichen",
    "Souligner les noms des applications"
  ],
  "Zawijaj do kolejnych rzędów": [
    "Wrap onto more rows",
    "Auf mehrere Zeilen umbrechen",
    "Passer sur plusieurs lignes"
  ],
  "Otwieraj w nowej karcie": [
    "Open in a new tab",
    "In neuem Tab öffnen",
    "Ouvrir dans un nouvel onglet"
  ],
  "Zarządzanie aplikacjami": [
    "Manage apps",
    "Apps verwalten",
    "Gérer les applications"
  ],
  "Szukaj aplikacji": [
    "Find apps",
    "Apps suchen",
    "Rechercher des applications"
  ],
  "Przeciągnij skrót lub użyj strzałek, żeby zmienić kolejność.": [
    "Drag a shortcut or use the arrows to reorder.",
    "Verknüpfungen ziehen oder mit den Pfeiltasten sortieren.",
    "Faites glisser un raccourci ou utilisez les flèches pour changer l’ordre."
  ],
  "Sprawdź na GitHubie": [
    "Check GitHub",
    "Auf GitHub prüfen",
    "Vérifier sur GitHub"
  ],
  "Repozytorium ↗": [
    "Repository ↗",
    "Repository ↗",
    "Dépôt ↗"
  ],
  "Sprawdzanie odbywa się tylko na żądanie. Pobieranie wymaga potwierdzenia.": [
    "Updates are checked on demand. Downloads require confirmation.",
    "Die Prüfung erfolgt nur auf Anfrage. Downloads müssen bestätigt werden.",
    "La vérification se fait à la demande. Le téléchargement demande une confirmation."
  ],
  "Pobierz ZIP": [
    "Download ZIP",
    "ZIP herunterladen",
    "Télécharger le ZIP"
  ],
  "Jak zainstalować aktualizację?": [
    "How do I install an update?",
    "Wie installiere ich ein Update?",
    "Comment installer une mise à jour ?"
  ],
  "Rozpakuj ZIP do obecnego folderu ARK i zastąp pliki. Zachowaj lokalizację manifest.json.": [
    "Extract the ZIP into the existing ARK folder and replace the files. Keep manifest.json in the same location.",
    "ZIP in den vorhandenen ARK-Ordner entpacken und Dateien ersetzen. manifest.json am selben Ort belassen.",
    "Extrayez le ZIP dans le dossier ARK existant et remplacez les fichiers. Laissez manifest.json au même emplacement."
  ],
  "Po podmianie plików kliknij poniższy przycisk. Panel zamknie się.": [
    "Click the button below after replacing the files. The panel will close.",
    "Nach dem Ersetzen der Dateien auf die Schaltfläche unten klicken. Das Fenster wird geschlossen.",
    "Après avoir remplacé les fichiers, cliquez sur le bouton ci-dessous. Le panneau se fermera."
  ],
  "Odśwież stronę Google.": [
    "Refresh the Google page.",
    "Google-Seite neu laden.",
    "Actualisez la page Google."
  ],
  "Przeładuj rozszerzenie": [
    "Reload extension",
    "Erweiterung neu laden",
    "Recharger l’extension"
  ],
  "Ustawienia lokalne": [
    "Local settings",
    "Lokale Einstellungen",
    "Paramètres locaux"
  ],
  "Przywróć domyślne": [
    "Restore defaults",
    "Standard wiederherstellen",
    "Rétablir les réglages"
  ],
  "Przywrócić ustawienia domyślne?": [
    "Restore default settings?",
    "Standardeinstellungen wiederherstellen?",
    "Rétablir les réglages par défaut ?"
  ],
  "Na pasek wróci 10 początkowych aplikacji. Wygląd i ustawienia menu też zostaną przywrócone.": [
    "The bar will return to its original 10 apps. Its appearance and menu will reset as well.",
    "Die ursprünglichen 10 Apps werden wieder angezeigt. Darstellung und Menü werden zurückgesetzt.",
    "La barre retrouvera ses 10 applications d’origine. L’apparence et les réglages du menu seront aussi réinitialisés."
  ],
  "Anuluj": [
    "Cancel",
    "Abbrechen",
    "Annuler"
  ],
  "Przywróć": [
    "Restore",
    "Wiederherstellen",
    "Rétablir"
  ],
  "Nie udało się odczytać ustawień.": [
    "Could not load settings.",
    "Einstellungen konnten nicht geladen werden.",
    "Impossible de charger les paramètres."
  ],
  "Zapisywanie…": [
    "Saving…",
    "Wird gespeichert…",
    "Enregistrement…"
  ],
  "Zapisano lokalnie": [
    "Saved locally",
    "Lokal gespeichert",
    "Enregistré localement"
  ],
  "Błąd zapisu ustawień": [
    "Could not save settings",
    "Fehler beim Speichern",
    "Impossible d’enregistrer les paramètres"
  ],
  "Ikona na pasku rozwija pozostałe aplikacje od A do Z. Strzałki przewijają listę w pętli. Oryginalne menu nadal jest w nagłówku Google.": [
    "The bar icon reveals the remaining apps from A to Z. The arrows cycle through the list. The original menu remains in the Google header.",
    "Das Leistensymbol zeigt die übrigen Apps von A bis Z. Mit den Pfeilen läuft die Liste im Kreis. Das Originalmenü bleibt im Google-Kopfbereich.",
    "L’icône affiche les autres applications de A à Z. Les flèches font défiler la liste en boucle. Le menu d’origine reste dans l’en-tête Google."
  ],
  "Ikona otwiera oryginalne menu Google. Po ukryciu paska przycisk wraca do nagłówka.": [
    "The icon opens the original Google menu. Hiding the bar returns the button to the header.",
    "Das Symbol öffnet das Originalmenü von Google. Bei ausgeblendeter Leiste kehrt die Schaltfläche in den Kopfbereich zurück.",
    "L’icône ouvre le menu Google d’origine. Si la barre est masquée, le bouton revient dans l’en-tête."
  ],
  "Rozmiar ikon": [
    "Icon size",
    "Symbolgröße",
    "Taille des icônes"
  ],
  "Szerokość skrótu": [
    "Shortcut width",
    "Breite der Verknüpfung",
    "Largeur du raccourci"
  ],
  "Odstęp od stopki": [
    "Gap above footer",
    "Abstand zur Fußzeile",
    "Espace au-dessus du pied de page"
  ],
  "Zaokrąglenie": [
    "Corner radius",
    "Eckenradius",
    "Arrondi des angles"
  ],
  "Rozmiar tekstu": [
    "Text size",
    "Textgröße",
    "Taille du texte"
  ],
  "Odstęp między linkami": [
    "Space between links",
    "Abstand zwischen Links",
    "Espace entre les liens"
  ],
  "Odstęp od góry": [
    "Top spacing",
    "Oberer Abstand",
    "Espace en haut"
  ],
  "Klasyczny pasek jest zawsze u góry.": [
    "The classic bar is always at the top.",
    "Die klassische Leiste steht immer oben.",
    "La barre classique est toujours en haut."
  ],
  "Kafelki są zawsze nad stopką.": [
    "Tiles always sit above the footer.",
    "Die Kacheln stehen immer über der Fußzeile.",
    "Les tuiles restent au-dessus du pied de page."
  ],
  "Gdy menu jest pośrodku, skróty są po obu jego stronach.": [
    "When the menu is centered, shortcuts sit on both sides.",
    "Steht das Menü in der Mitte, liegen die Verknüpfungen auf beiden Seiten.",
    "Quand le menu est centré, les raccourcis sont placés de chaque côté."
  ],
  "Przesuń wyżej": [
    "Move up",
    "Nach oben verschieben",
    "Déplacer vers le haut"
  ],
  "Przesuń niżej": [
    "Move down",
    "Nach unten verschieben",
    "Déplacer vers le bas"
  ],
  "Usuń z paska": [
    "Remove from the bar",
    "Aus der Leiste entfernen",
    "Retirer de la barre"
  ],
  "Dodaj do paska": [
    "Add to the bar",
    "Zur Leiste hinzufügen",
    "Ajouter à la barre"
  ],
  "Dodano": [
    "Added",
    "Hinzugefügt",
    "Ajouté"
  ],
  "Wyczyść wyszukiwanie, aby ustawić kolejność.": [
    "Clear the search to reorder apps.",
    "Suche leeren, um die Reihenfolge zu ändern.",
    "Effacez la recherche pour modifier l’ordre."
  ],
  "Na pasku": [
    "On the bar",
    "Auf der Leiste",
    "Dans la barre"
  ],
  "Pasek jest pusty. Dodaj aplikację przyciskiem +.": [
    "The bar is empty. Press + to add an app.",
    "Die Leiste ist leer. Mit + eine App hinzufügen.",
    "La barre est vide. Cliquez sur + pour ajouter une application."
  ],
  "Do dodania": [
    "Available to add",
    "Zum Hinzufügen",
    "À ajouter"
  ],
  "Brak pasujących aplikacji.": [
    "No matching apps.",
    "Keine passenden Apps.",
    "Aucune application correspondante."
  ],
  "Więcej aplikacji": [
    "More apps",
    "Weitere Apps",
    "Plus d’applications"
  ],
  "Ulubione aplikacje Google": [
    "Favorite Google apps",
    "Bevorzugte Google-Apps",
    "Applications Google favorites"
  ],
  "Pozostałe aplikacje Google (A–Z)": [
    "Other Google apps (A–Z)",
    "Weitere Google-Apps (A–Z)",
    "Autres applications Google (A–Z)"
  ],
  "Wszystkie aplikacje z listy są już na górnym pasku.": [
    "All listed apps are already on the main bar.",
    "Alle Apps aus der Liste stehen bereits auf der Hauptleiste.",
    "Toutes les applications sont déjà sur la barre principale."
  ],
  "Poprzednie aplikacje": [
    "Previous apps",
    "Vorherige Apps",
    "Applications précédentes"
  ],
  "Następne aplikacje": [
    "Next apps",
    "Nächste Apps",
    "Applications suivantes"
  ],
  "Pierwsza widoczna aplikacja: {app}": [
    "First visible app: {app}",
    "Erste sichtbare App: {app}",
    "Première application visible : {app}"
  ],
  "Plik różni się od wskazanego przez GitHub. Pobieranie przerwano.": [
    "The file does not match the one listed by GitHub. Download stopped.",
    "Die Datei stimmt nicht mit der bei GitHub angegebenen Datei überein. Download abgebrochen.",
    "Le fichier ne correspond pas à celui indiqué par GitHub. Téléchargement interrompu."
  ],
  "GitHub ograniczył liczbę zapytań. Spróbuj później.": [
    "GitHub has limited requests. Try again later.",
    "GitHub hat die Anfragen begrenzt. Bitte später erneut versuchen.",
    "GitHub a limité les requêtes. Réessayez plus tard."
  ],
  "Nie udało się połączyć z GitHubem. Spróbuj ponownie lub otwórz repozytorium.": [
    "Could not connect to GitHub. Try again or open the repository.",
    "Keine Verbindung zu GitHub. Erneut versuchen oder das Repository öffnen.",
    "Impossible de se connecter à GitHub. Réessayez ou ouvrez le dépôt."
  ],
  "Sprawdzam dostępne paczki…": [
    "Checking for updates…",
    "Suche nach Updates…",
    "Recherche de mises à jour…"
  ],
  "W katalogu głównym repozytorium nie ma poprawnej paczki ZIP.": [
    "No valid ZIP was found in the repository root.",
    "Im Hauptverzeichnis des Repositorys wurde keine gültige ZIP-Datei gefunden.",
    "Aucun ZIP valide à la racine du dépôt."
  ],
  "Masz najnowszą opublikowaną wersję ({current}).": [
    "You have the latest published version ({current}).",
    "Die neueste veröffentlichte Version ist installiert ({current}).",
    "Vous avez la dernière version publiée ({current})."
  ],
  "Masz wersję {current}. Najnowsza paczka na GitHubie to {version}. Zachowaj bieżącą wersję.": [
    "You have version {current}. The latest package on GitHub is {version}. Keep your current version.",
    "Version {current} ist installiert. Das neueste Paket auf GitHub ist {version}. Die aktuelle Version beibehalten.",
    "Vous avez la version {current}. Le dernier paquet sur GitHub est {version}. Gardez votre version actuelle."
  ],
  "Dostępna wersja {version} ({size} KB). Po pobraniu trzeba podmienić pliki.": [
    "Version {version} is available ({size} KB). Replace the files after downloading.",
    "Version {version} ist verfügbar ({size} KB). Nach dem Download die Dateien ersetzen.",
    "La version {version} est disponible ({size} Ko). Remplacez les fichiers après le téléchargement."
  ],
  "Pobierz ZIP {version}": [
    "Download ZIP {version}",
    "ZIP {version} herunterladen",
    "Télécharger le ZIP {version}"
  ],
  "Pobieram i sprawdzam plik…": [
    "Downloading and checking the file…",
    "Datei wird heruntergeladen und geprüft…",
    "Téléchargement et vérification du fichier…"
  ],
  "Paczka sprawdzona i przekazana do pobrania. Po zapisaniu rozpakuj ją zgodnie z instrukcją.": [
    "The ZIP was verified and passed to the browser. After saving, extract it as instructed.",
    "Die ZIP-Datei wurde geprüft und dem Browser übergeben. Nach dem Speichern wie beschrieben entpacken.",
    "Le ZIP a été vérifié et transmis au navigateur. Une fois enregistré, extrayez-le en suivant les instructions."
  ],
  "Dysk": [
    "Drive",
    "Drive",
    "Drive"
  ],
  "Kalendarz": [
    "Calendar",
    "Kalender",
    "Agenda"
  ],
  "Mapy": [
    "Maps",
    "Maps",
    "Maps"
  ],
  "Dokumenty": [
    "Docs",
    "Docs",
    "Docs"
  ],
  "Tłumacz": [
    "Translate",
    "Übersetzer",
    "Traduction"
  ],
  "Arkusze": [
    "Sheets",
    "Tabellen",
    "Sheets"
  ],
  "Prezentacje": [
    "Slides",
    "Präsentationen",
    "Slides"
  ],
  "Formularze": [
    "Forms",
    "Formulare",
    "Forms"
  ],
  "Zdjęcia": [
    "Photos",
    "Fotos",
    "Photos"
  ],
  "Czat": [
    "Chat",
    "Chat",
    "Chat"
  ],
  "Lista zadań": [
    "Tasks",
    "Aufgaben",
    "Tasks"
  ],
  "Kontakty": [
    "Contacts",
    "Kontakte",
    "Contacts"
  ],
  "Wiadomości": [
    "News",
    "News",
    "Actualités"
  ],
  "Profil Firmy": [
    "Business Profile",
    "Unternehmensprofil",
    "Fiche d’établissement"
  ],
  "Merchant Center": [
    "Merchant Center",
    "Merchant Center",
    "Merchant Center"
  ],
  "Podróże": [
    "Travel",
    "Reisen",
    "Voyages"
  ],
  "Finanse": [
    "Finance",
    "Finanzen",
    "Finance"
  ],
  "Książki": [
    "Books",
    "Bücher",
    "Livres"
  ],
  "Sztuka i kultura": [
    "Arts & Culture",
    "Kunst und Kultur",
    "Arts et culture"
  ],
  "Zapisano": [
    "Saved",
    "Gespeichert",
    "Enregistré"
  ],
  "Portfel": [
    "Wallet",
    "Wallet",
    "Wallet"
  ],
  "Zakupy": [
    "Shopping",
    "Shopping",
    "Shopping"
  ],
  "Menedżer haseł": [
    "Password Manager",
    "Passwortmanager",
    "Gestionnaire de mots de passe"
  ],
"Ukryj Gmail i Grafikę w nagłówku": ["Hide Gmail and Images in the header", "Gmail und Bilder im Kopfbereich ausblenden", "Masquer Gmail et Images dans l’en-tête"],
"Ukryj oryginalne kropki w nagłówku": ["Hide the original dots in the header", "Originale Punkte im Kopfbereich ausblenden", "Masquer les points d’origine dans l’en-tête"]
};
  const languages=['pl','en','de','fr'];
  const pick=(lang,key,params={})=>{
    const col=languages.indexOf(lang)-1;
    const value=col>=0 && Object.hasOwn(dict,key)?dict[key][col]:key;
    return Object.entries(params).reduce((s,[k,v])=>s.replaceAll('{'+k+'}',()=>String(v)),value);
  };
  function localize(root,lang){
    root.documentElement.lang=lang;
    if(lang==='pl')return;
    const walker=root.createTreeWalker(root.documentElement,NodeFilter.SHOW_TEXT);
    while(walker.nextNode()){
      const node=walker.currentNode;
      if(node.parentElement?.closest('script,style,[data-language-name]'))continue;
      const clean=node.nodeValue.trim();
      if(clean)node.nodeValue=node.nodeValue.replace(clean,()=>pick(lang,clean));
    }
    for(const node of root.querySelectorAll('[title],[placeholder],[aria-label]')){
      for(const attr of ['title','placeholder','aria-label']){
        const value=node.getAttribute(attr);if(value)node.setAttribute(attr,pick(lang,value));
      }
    }
  }
  return {languages,pick,localize};
})();
