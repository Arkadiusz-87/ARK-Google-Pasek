# ARK • Pasek aplikacji Google

> [!NOTE]
> **PL:** Projekt powstał na własny użytek metodą **vibe codingu z pomocą AI (ChatGPT)**. [ARK (Arkadiusz-87)](https://github.com/Arkadiusz-87) określa koncepcję, wygląd i działanie paska oraz zgłasza problemy; AI wspiera analizę i pisanie kodu. Projekt nie był testowany we wszystkich konfiguracjach. Jest udostępniany bez gwarancji; korzystasz na własną odpowiedzialność.
>
> **EN:** This personal project was built through **vibe coding with AI (ChatGPT)**. [ARK (Arkadiusz-87)](https://github.com/Arkadiusz-87) defines the concept, look, and behavior of the bar and flags issues; AI helps with analysis and coding. The project hasn’t been tested in every setup. It’s provided as-is, without warranty; use it at your own risk.

![Wersja 2.2.2](https://img.shields.io/badge/wersja-2.2.2-22695d)
![Chrome i Brave](https://img.shields.io/badge/Chrome%20%2B%20Brave-Manifest%20V3-355379)
![Polski interfejs](https://img.shields.io/badge/interfejs-PL-805ad5)

Google schował wszystko pod kropkami, to sobie wyciągnąłem z powrotem. ARK przywraca pasek skrótów na stronie głównej Google, w klasycznym stylu z 2011 roku albo w formie kafelków. Masz Gmaila, Dysk, Gemini i inne usługi pod ręką, a to, co ma się wyświetlać, ustawiasz samodzielnie.

**[Pobierz ZIP 2.2.2](https://raw.githubusercontent.com/Arkadiusz-87/ARK-Google-Pasek/main/ARK-Google-Pasek-2.2.2.zip)** · [Kod rozszerzenia](rozszerzenie/) · [Pełna instrukcja](rozszerzenie/INSTRUKCJA.txt) · [Zgłoś problem](https://github.com/Arkadiusz-87/ARK-Google-Pasek/issues)

![Porównanie: oryginalny pasek Google z 2011 i wersja ARK z 2026 wraz z menu ustawień](docs/pasek-google-2011-2026.png)

## Co jest w 2.2.2?

- **Kolorowe G w kółku na środku górnego paska.** Skróty rozchodzą się na lewo i prawo. G otwiera oryginalne menu Google. Nadal możesz wybrać dziewięć kropek lub inną pozycję przycisku.
- **Domyślny układ:** Klasyczny 2011, na samej górze, ciemny motyw. Ikony 24 px, tekst 12 px, odstęp między linkami 10 px, bez podkreślenia i zawijania. Skróty otwierają się w bieżącej karcie.
- **Kolejność:** Gmail, Dysk, Gemini, NotebookLM, YouTube · **G** · Kalendarz, Mapy, Dokumenty, Tłumacz, Keep.

- **Dwa style:** kafelki lub **Klasyczny 2011** z ikonami obok nazw. Tryb klasyczny może być na samej górze strony.
- **Własna lista aplikacji:** dodawaj i usuwaj skróty, zmieniaj ich kolejność, wygląd i położenie paska. Ustawienia są w polskim panelu pod ikoną rozszerzenia.
- **Sprawdzanie aktualizacji na żądanie:** zakładka **Menu i GitHub** pozwala sprawdzić, czy w repozytorium jest nowszy ZIP. Instalacja nie odbywa się automatycznie.

## Instalacja w Chrome i Brave

1. Pobierz ZIP i rozpakuj do osobnego folderu, który zostawisz na dysku.
2. Jeśli masz dawną wersję w Tampermonkey lub Stylusie, wyłącz jej skrypt lub styl, żeby nie wyświetlały się dwa paski.
3. Otwórz `brave://extensions/` albo `chrome://extensions/`.
4. Włącz **Tryb programisty** i kliknij **Załaduj rozpakowane**. Wskaż folder zawierający `manifest.json`.
5. Przypnij ikonę ARK w menu rozszerzeń i odśwież [google.com](https://www.google.com/) albo [google.pl](https://www.google.pl/).
6. Przy pierwszej instalacji od razu zobaczysz klasyczny pasek z kolorowym G pośrodku.

## Aktualizacja wcześniejszej wersji

Rozpakuj nowy ZIP do tego samego folderu i zastąp pliki. Na stronie rozszerzeń kliknij **Przeładuj**, a potem odśwież Google. Nie odinstalowuj starej wersji, jeśli chcesz zachować ustawienia. Jeżeli wolisz nowy układ, kliknij **Przywróć domyślne** w panelu ARK. Przywróci to również domyślną listę aplikacji.

Mechanizm sprawdzania wersji szuka paczek `ARK-Google-Pasek-X.Y.Z.zip` w katalogu głównym gałęzi `main`.

## Działanie i prywatność

Rozszerzenie działa na stronie głównej Google, nie na stronie wyników ani wewnętrznej stronie nowej karty przeglądarki. Ustawienia zapisują się w bieżącym profilu. Ikony usług są pobierane z `ssl.gstatic.com`. Po kliknięciu **Sprawdź na GitHubie** rozszerzenie odpytuje publiczne API GitHuba, bez logowania.

Projekt jest niezależny od Google. Nazwy i ikony usług należą do ich właścicieli.

<details>
<summary>Suma SHA-256 paczki 2.2.2</summary>

`f990c783a67783a48acd3df3b93f75d4a7749c02ae9d2e6c209892a4cab69d35`

</details>
