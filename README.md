# ARK • Pasek aplikacji Google

![Wersja 2.0.0](https://img.shields.io/badge/wersja-2.0.0-22695d)
![Chrome i Brave](https://img.shields.io/badge/Chrome%20%2B%20Brave-Manifest%20V3-355379)
![Polski interfejs](https://img.shields.io/badge/interfejs-PL-805ad5)

Otwieraj Gmaila, Dysk, Gemini i NotebookLM prosto ze strony głównej Google. Wybierz ulubione aplikacje z katalogu **40 usług**, ustaw kolejność skrótów i zdecyduj, gdzie ma się pojawić pasek.

**[Pobierz rozszerzenie 2.0.0 w pliku ZIP](https://raw.githubusercontent.com/Arkadiusz-87/ARK-Google-Pasek/main/ARK-Google-Pasek-2.0.0.zip)** · [Przeglądaj kod](rozszerzenie/) · [Zgłoś problem](https://github.com/Arkadiusz-87/ARK-Google-Pasek/issues)

## Instalacja w Chrome i Brave

1. Pobierz ZIP z linku powyżej. Rozpakuj go do osobnego folderu, który zostawisz na dysku.
2. Jeśli masz wcześniejszą wersję paska ARK, wyłącz jej skrypt w Tampermonkey i styl w Stylusie. Rozszerzenie działa samodzielnie.
3. W pasku adresu przeglądarki wpisz `brave://extensions/` lub `chrome://extensions/`.
4. Włącz **Tryb programisty**, kliknij **Załaduj rozpakowane** i wskaż folder zawierający `manifest.json`.
5. Otwórz menu rozszerzeń pod ikoną puzzla i przypnij **ARK • Pasek aplikacji Google**.
6. Odśwież [google.com](https://www.google.com/) lub [google.pl](https://www.google.pl/). Kliknij ikonę ARK na pasku przeglądarki, żeby otworzyć ustawienia.

Do instalacji użyj paczki **ARK-Google-Pasek-2.0.0.zip**. Zawiera pełny kod źródłowy, ikony PNG wymagane przez przeglądarkę oraz instrukcję. W katalogu [rozszerzenie](rozszerzenie/) możesz przejrzeć kod i projekt ikony SVG. Same pliki z tego katalogu wymagają uzupełnienia folderu `icons` o cztery pliki PNG z paczki. Jeśli pobierasz całe repozytorium przez **Code → Download ZIP**, rozpakuj również znajdujący się w środku plik `ARK-Google-Pasek-2.0.0.zip`.

<details>
<summary>Suma kontrolna SHA-256 paczki 2.0.0</summary>

`cf5fab74226235dc81fed60e575736986e3af2a25f2119681705da369b0872e8`

</details>

## Wybór aplikacji

Na początek nad stopką zobaczysz 10 skrótów w tej kolejności — Gmail, Dysk, Gemini, NotebookLM, YouTube, Kalendarz, Mapy, Dokumenty, Tłumacz i Keep.

W zakładce **Aplikacje** wyszukaj usługę i kliknij **+**, żeby dodać ją na końcu paska. Przycisk **−** usuwa skrót. Wyczyść pole wyszukiwania, a następnie przeciągnij skrót lub użyj strzałek. Pierwsza pozycja na liście odpowiada pierwszej ikonie od lewej.

Lista skrótów działa niezależnie od menu dziewięciu kropek Google. Zmiany zapisują się automatycznie w bieżącym profilu przeglądarki.

## Wygląd i układ

| Ustawienie | Dostępne opcje |
| --- | --- |
| Położenie | Pod górnym menu, pod wyszukiwarką lub nad stopką |
| Wyrównanie | Do lewej, na środku lub do prawej |
| Rozmiar ikon | 24–64 px |
| Szerokość skrótu | 56–136 px, z miejscem na wybraną ikonę |
| Odstęp w pionie | 0–120 px |
| Zaokrąglenie | 0–48 px |
| Motyw | Ciemny, jasny lub zgodny z ustawieniami systemu |
| Podpisy pod ikonami | Widoczne lub ukryte |
| Gdy zabraknie miejsca | Przewijanie w poziomie lub kilka rzędów |
| Otwieranie skrótów | Bieżąca lub nowa karta |

Przełącznik na górze panelu pozwala ukryć pasek bez utraty ustawień. **Przywróć domyślne** po potwierdzeniu przywraca początkową listę aplikacji i wygląd.

## Zakres działania i prywatność

- Rozszerzenie jest przeznaczone dla komputerowych wersji Chrome i Brave. Działa na stronie głównej Google w domenach `www.google.com` i `www.google.pl`. Pomija wyniki wyszukiwania i wewnętrzną stronę nowej karty przeglądarki.
- Uprawnienie `storage` służy do zapisywania ustawień lokalnie. Rozszerzenie nie odczytuje historii, zakładek ani treści poczty. Nie zawiera analityki.
- Ikony aplikacji pobierane są z `ssl.gstatic.com`. Jeśli nie uda się pobrać grafiki, pojawią się inicjały usług. Kod rozszerzenia znajduje się w paczce.
- Projekt jest niezależny od Google. Nazwy i ikony usług należą do ich właścicieli.

## Aktualizacja i pomoc

Przy aktualizacji zastąp pliki w dotychczasowym folderze, kliknij przycisk ponownego wczytania rozszerzenia i odśwież Google. Odinstalowanie rozszerzenia może usunąć ustawienia.

**Pasek się nie pojawia?** Sprawdź, czy jest włączony, czy wybrano przynajmniej jedną aplikację i czy otwarta jest strona główna Google. Jeśli widzisz dwa paski, wyłącz poprzedni skrypt ARK w Tampermonkey.

Wersję 2.0.0 sprawdzono w testach symulujących stronę Google i zapis ustawień. Pełny test po instalacji w przeglądarce pozostaje do wykonania. Zmiany układu strony lub ikon po stronie Google mogą wymagać aktualizacji.

W [zgłoszeniu problemu](https://github.com/Arkadiusz-87/ARK-Google-Pasek/issues) podaj wersję przeglądarki, wersję rozszerzenia i kroki prowadzące do błędu. Przed załączeniem zrzutu ekranu zasłoń dane konta.

## O projekcie

Pomysł i kierunek projektu — [Arkadiusz-87](https://github.com/Arkadiusz-87). Kod i dokumentacja powstały z pomocą ChatGPT.
