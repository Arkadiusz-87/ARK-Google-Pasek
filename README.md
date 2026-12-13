# ARK • Pasek aplikacji Google

> [!NOTE]
> **PL:** Projekt powstał na własny użytek metodą **vibe codingu z pomocą AI (ChatGPT)**. [ARK (Arkadiusz-87)](https://github.com/Arkadiusz-87) określa koncepcję, wygląd i działanie paska oraz zgłasza problemy; AI wspiera analizę i pisanie kodu. Projekt nie był testowany we wszystkich konfiguracjach. Jest udostępniany bez gwarancji; korzystasz na własną odpowiedzialność.
>
> **EN:** This personal project was built through **vibe coding with AI (ChatGPT)**. [ARK (Arkadiusz-87)](https://github.com/Arkadiusz-87) defines the concept, look, and behavior of the bar and flags issues; AI helps with analysis and coding. The project hasn’t been tested in every setup. It’s provided as-is, without warranty; use it at your own risk.

![Wersja 0.0.1](https://img.shields.io/badge/wersja-0.0.1-22695d)
![Chrome i Brave](https://img.shields.io/badge/Chrome%20%2B%20Brave-Manifest%20V3-355379)
![PL EN DE FR](https://img.shields.io/badge/j%C4%99zyki-PL%20%7C%20EN%20%7C%20DE%20%7C%20FR-805ad5)

Google schował wszystko pod kropkami, to sobie wyciągnąłem z powrotem. ARK dodaje skróty do aplikacji na stronie głównej Google, w klasycznym stylu z 2011 roku albo jako kafelki.

**[Pobierz ZIP 0.0.1](https://raw.githubusercontent.com/Arkadiusz-87/ARK-Google-Pasek/main/ARK-Google-Pasek-0.0.1.zip)** · [Kod rozszerzenia](rozszerzenie/) · [Instrukcja PL / EN / DE / FR](rozszerzenie/INSTRUKCJA.txt)

## Pasek w praktyce

![Klasyczny pasek u góry z rozwiniętą drugą belką aplikacji](docs/klasyczny-menu.png)

- **Klasyczny** jest u góry; **Kafelki** nad stopką.
- G na środku domyślnie rozwija **drugą belkę ARK** ze skrótami A–Z. Strzałki przewijają listę w pętli. Oryginalne menu nadal jest w nagłówku Google; można też przypisać je do przycisku na pasku.
- Domyślne ustawienia: ciemny motyw, ikony 24 px, tekst 11 px, odstępy 0 px, nazwy podkreślone, bez zawijania i bez otwierania w nowej karcie. Kolejność: Gmail, Dysk, Gemini, NotebookLM, YouTube, **G**, Kalendarz, Mapy, Dokumenty, Tłumacz i Keep.
- Interfejs: **polski, English, Deutsch, Français**. Język wybierzesz w **Wygląd i menu → Język**.
- Działa na stronach głównych `google.pl`, `google.com`, `google.de`, `google.fr` i `google.co.uk`. Nie zmienia wyników wyszukiwania ani wewnętrznej strony nowej karty przeglądarki.

## Zrzuty ekranu

**Klasyczny pasek w ciemnym motywie, bez rozwiniętej belki**

![Klasyczny pasek Google w ciemnym motywie](docs/klasyczny.png)

**Klasyczny pasek w jasnym motywie, z rozwiniętą belką**

![Jasny klasyczny pasek z drugim rzędem skrótów](docs/klasyczny-jasny-menu.png)

**Kafelki w jasnym motywie**

![Kafelki z podpisami](docs/kafelki-podpisy.png)

![Kafelki z rozwiniętą drugą belką](docs/kafelki-menu.png)

**Panel „Wygląd i menu”**

![Ustawienia drugiej belki ARK i widoczności nagłówka Google](docs/ustawienia-menu.png)

## Instalacja i aktualizacje

1. Rozpakuj ZIP. Otwórz `brave://extensions/` albo `chrome://extensions/`.
2. Włącz **Tryb programisty**, wybierz **Załaduj rozpakowane** i wskaż folder zawierający `manifest.json`.
3. Odśwież stronę Google. Jeśli używasz starszego skryptu paska w Tampermonkey lub Stylusie, wyłącz go, żeby nie wyświetlały się dwa paski.

**Przejście z 2.x na 0.0.1 jest ręczne.** Zastąp pliki w dotychczasowym folderze i przeładuj rozszerzenie. Nie odinstalowuj go, jeśli chcesz zachować ustawienia. Przycisk **Przywróć domyślne** zastosuje nowy układ i listę aplikacji, pozostawiając wybrany język.

Seria publiczna zaczyna się od **0.0.1**. Kolejne wydania to **0.0.2**, **0.0.3** itd. W zakładce **Aktualizacje** można sprawdzić nowe paczki na żądanie. Rozszerzenie nie instaluje ich automatycznie.

## Nagłówek Google

W **Wygląd i menu** możesz ukryć Gmail i Grafikę w nagłówku. W trybie drugiej belki ARK możesz też osobno ukryć oryginalne dziewięć kropek. Avatar i przycisk G na pasku pozostają dostępne. Obie opcje są domyślnie wyłączone.

## Prywatność

Ustawienia zapisują się w bieżącym profilu. Ikony usług są pobierane z `ssl.gstatic.com`. Po kliknięciu **Sprawdź na GitHubie** rozszerzenie odpytuje publiczne API GitHuba, bez logowania. Projekt jest niezależny od Google.

<details>
<summary>Suma SHA-256 paczki 0.0.1</summary>

`5e9bac1edd0bccae7717b8fd758c9788d1242091d527218273ad210ec9b29ea8`

</details>
