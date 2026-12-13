# ARK • Pasek aplikacji Google

> [!NOTE]
> **PL:** Projekt powstał na własny użytek metodą **vibe codingu z pomocą AI (ChatGPT)**. [ARK (Arkadiusz-87)](https://github.com/Arkadiusz-87) określa koncepcję, wygląd i działanie paska oraz zgłasza problemy; AI wspiera analizę i pisanie kodu. Projekt nie był testowany we wszystkich konfiguracjach. Jest udostępniany bez gwarancji; korzystasz na własną odpowiedzialność.
>
> **EN:** This personal project was built through **vibe coding with AI (ChatGPT)**. [ARK (Arkadiusz-87)](https://github.com/Arkadiusz-87) defines the concept, look, and behavior of the bar and flags issues; AI helps with analysis and coding. The project hasn’t been tested in every setup. It’s provided as-is, without warranty; use it at your own risk.

![Wersja 2.2.0](https://img.shields.io/badge/wersja-2.2.0-22695d)
![Chrome i Brave](https://img.shields.io/badge/Chrome%20%2B%20Brave-Manifest%20V3-355379)
![Polski interfejs](https://img.shields.io/badge/interfejs-PL-805ad5)

Google schował wszystko pod kropkami, to sobie wyciągnąłem z powrotem. ARK przywraca pasek skrótów na stronie głównej Google, w klasycznym stylu z 2011 roku albo w formie kafelków. Masz Gmaila, Dysk, Gemini i inne usługi pod ręką, a to, co ma się wyświetlać, ustawiasz samodzielnie.

**[Pobierz ZIP 2.2.0](https://raw.githubusercontent.com/Arkadiusz-87/ARK-Google-Pasek/main/ARK-Google-Pasek-2.2.0.zip)** · [Kod rozszerzenia](rozszerzenie/) · [Pełna instrukcja](rozszerzenie/INSTRUKCJA.txt) · [Zgłoś problem](https://github.com/Arkadiusz-87/ARK-Google-Pasek/issues)

![Porównanie: oryginalny pasek Google z 2011 i wersja ARK z 2026 wraz z menu ustawień](docs/pasek-google-2011-2026.png)

## Wersja testowa 2.2.1

**[Pobierz ZIP 2.2.1 TEST](https://raw.githubusercontent.com/Arkadiusz-87/ARK-Google-Pasek/main/testy/ARK-Google-Pasek-2.2.1-TEST.zip)**

W zakładce **Menu i GitHub** wybierz **Pozycja menu → Na środku paska** oraz **Ikona menu → Kolorowe G**. Przycisk otwiera oryginalne menu Google, a skróty są po obu jego stronach. Możesz też wybrać dziewięć kropek.

To paczka do ręcznego wypróbowania. Wbudowane sprawdzanie aktualizacji nadal wskazuje wyłącznie wydania stabilne z głównego katalogu repozytorium.

## Co jest w 2.2.0?

- **Dwa style:** kafelki lub **Klasyczny 2011** z ikonami obok nazw. Tryb klasyczny może być na samej górze strony.
- **Własna lista aplikacji:** dodawaj i usuwaj skróty, zmieniaj ich kolejność, wygląd i położenie paska. Ustawienia są w polskim panelu pod ikoną rozszerzenia.
- **Oryginalne dziewięć kropek Google:** przycisk może być przed skrótami, za nimi albo w oryginalnym nagłówku. Otwiera menu Google dla bieżącego konta.
- **Sprawdzanie aktualizacji na żądanie:** zakładka **Menu i GitHub** pozwala sprawdzić, czy w repozytorium jest nowszy ZIP. Instalacja nie odbywa się automatycznie.

## Instalacja w Chrome i Brave

1. Pobierz ZIP i rozpakuj do osobnego folderu, który zostawisz na dysku.
2. Jeśli masz dawną wersję w Tampermonkey lub Stylusie, wyłącz jej skrypt lub styl, żeby nie wyświetlały się dwa paski.
3. Otwórz `brave://extensions/` albo `chrome://extensions/`.
4. Włącz **Tryb programisty** i kliknij **Załaduj rozpakowane**. Wskaż folder zawierający `manifest.json`.
5. Przypnij ikonę ARK w menu rozszerzeń i odśwież [google.com](https://www.google.com/) albo [google.pl](https://www.google.pl/).
6. Aby uzyskać wygląd ze zrzutu, otwórz panel ARK → **Wygląd i układ** → **Klasyczny 2011**.

## Aktualizacja wcześniejszej wersji

Rozpakuj nowy ZIP do tego samego folderu i zastąp pliki. Na stronie rozszerzeń kliknij **Przeładuj**, a potem odśwież Google. Nie odinstalowuj starej wersji, jeśli chcesz zachować ustawienia.

Mechanizm sprawdzania wersji szuka paczek `ARK-Google-Pasek-X.Y.Z.zip` w katalogu głównym gałęzi `main`.

## Działanie i prywatność

Rozszerzenie działa na stronie głównej Google, nie na stronie wyników ani wewnętrznej stronie nowej karty przeglądarki. Ustawienia zapisują się w bieżącym profilu. Ikony usług są pobierane z `ssl.gstatic.com`. Po kliknięciu **Sprawdź na GitHubie** rozszerzenie odpytuje publiczne API GitHuba, bez logowania.

Projekt jest niezależny od Google. Nazwy i ikony usług należą do ich właścicieli.

<details>
<summary>Suma SHA-256 paczki 2.2.0</summary>

`b9ee9173dfb4f8e164e5882027738d3faecf5dfe70f2ffa581979217f15c24df`

</details>
