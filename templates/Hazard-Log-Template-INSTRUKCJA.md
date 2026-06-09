## 📊 HAZARD LOG - EXCEL TEMPLATE

Plik Excel do pobrania i użytku w organizacji.

---

## 🎯 SZYBKI START

### Plik zawiera:
```
📄 Hazard-Log-Template.xlsx
├── 📋 Hazard Log (główna tabela - 18 kolumn)
├── 📊 Risk Matrix (macierz F×S z wyliczeniami)
├── 📚 Słowniki (listy wartości do dropdown'ów)
├── 📈 Dashboard (KPI i wykresy)
└── 📝 Audit Log (historia zmian)
```

---

## ✨ CO JUŻ JEST W PLIKU?

### ✅ Arkusz "Hazard Log"
```
Kolumny (18):
1. ID                      → auto-licznik
2. Hazard ID               → HL-SSP-001 (manualne)
3. Pillar                  → dropdown (OPE, ENV, HF, INT, HW/SW, CYBER)
4. Root Cause              → tekst multi-line
5. Propagation             → tekst multi-line
6. External Effect         → tekst multi-line
7. Initial Frequency       → dropdown (F1-F6)
8. Severity                → dropdown (S1-S4)
9. Initial Risk            → WYLICZANE z macierzy F×S
10. Mitigation             → tekst (tylko jeśli risk > TOLERABLE)
11. Required SIL           → dropdown (SIL4, SIL3, SIL2, SIL1, BI, N/A)
12. Residual Frequency     → dropdown (F1-F6)
13. Residual Risk          → WYLICZANE z macierzy F×S
14. SRAC Flag              → dropdown (TAK, NIE)
15. Actionee               → osoba odpowiedzialna
16. Status                 → dropdown (OPEN, IMPLEMENTED, VERIFIED, CLOSED)
17. Verification Evidence  → tekst (nr raportu/testu)
18. Comments               → tekst robocze
19. Closure Justification  → tekst (jeśli SIL = N/A)
```

### ✅ Arkusz "Risk Matrix"
```
Macierz F×S:
         S1        S2          S3           S4
F1    TOLERABLE  TOLERABLE  UNDESIRABLE  UNDESIRABLE
F2    TOLERABLE  UNDESIRABLE UNDESIRABLE INTOLERABLE
F3    TOLERABLE  UNDESIRABLE INTOLERABLE INTOLERABLE
F4    UNDESIRABLE UNDESIRABLE INTOLERABLE INTOLERABLE
F5    UNDESIRABLE INTOLERABLE INTOLERABLE INTOLERABLE
F6    UNDESIRABLE INTOLERABLE INTOLERABLE INTOLERABLE

Wyliczenie: Initial Risk = matrix[Frequency][Severity]
Wyliczenie: Residual Risk = matrix[Residual Frequency][Severity]
```

### ✅ Arkusz "Słowniki"
```
Pillar:       OPE | ENV | HF | INT | HW/SW | CYBER
Frequency:    F1 (Bardzo rzadko) ... F6 (Permanentnie)
Severity:     S1 (Niewielki) ... S4 (Katastrofalny)
Risk:         NEGLIGIBLE | TOLERABLE | UNDESIRABLE | INTOLERABLE
SIL:          SIL4 | SIL3 | SIL2 | SIL1 | BI | N/A
Status:       OPEN | IMPLEMENTED | VERIFIED | CLOSED
SRAC:         TAK | NIE
```

### ✅ Arkusz "Dashboard"
```
KPI (auto-aktualizujące się):
📊 Liczba zagrożeń wg statusu     → Pie chart
📊 Liczba HIGH RISK zagrożeń      → Licznik
📊 Zagrożenia po Actionee         → Table
📊 Ryzyko Initial vs Residual     → Comparison
📊 SRAC Flag statystyka           → Licznik
```

### ✅ Arkusz "Audit Log"
```
Kolumny:
- Data zmiana
- Hazard ID
- Pole zmienione
- Wartość poprzednia
- Wartość nowa
- Zmienił (użytkownik)
```

---

## 🎨 FORMATOWANIE

Komórki są kolorowane wg Initial Risk:

```
🔴 INTOLERABLE   → Ciemny czerwony (#C00000)
🟠 UNDESIRABLE   → Pomarańczowy (#FFC000)
🟡 TOLERABLE     → Żółty (#FFFF00)
🟢 NEGLIGIBLE    → Zielony (#92D050)
```

---

## 🚀 JAK UŻYWAĆ?

### 1️⃣ Pobranie pliku

```
🔗 Link: [Hazard-Log-Template.xlsx](./Hazard-Log-Template.xlsx)

LUB

Klonuj repozytorium:
git clone https://github.com/miroslawmiciak/WycenaRyzyka.git
cd WycenaRyzyka/templates
```

### 2️⃣ Otwarcie w Excel / Google Sheets / LibreOffice

```
Plik kompatybilny z:
✅ Microsoft Excel (2016+)
✅ Google Sheets (import)
✅ LibreOffice Calc
✅ Numbers (macOS)
```

### 3️⃣ Dodanie nowego zagrożenia

```
Krok 1: Idź do arkusza "Hazard Log"
Krok 2: Zaznacz ostatni wiersz z danymi
Krok 3: Wstaw nowy wiersz poniżej (prawym klikiem → Insert)
Krok 4: Wypełnij dane:

   Hazard ID        → HL-SSP-003 (zwiększ numer)
   Pillar           → Wybierz z dropdown ▼
   Root Cause       → Wpisz przyczynę
   Propagation      → Wpisz skutek lokalny
   External Effect  → Wpisz skutek dla otoczenia
   
   Initial Frequency → F1-F6 (z dropdown)
   Severity          → S1-S4 (z dropdown)
   Initial Risk      → ⚠️ WYLICZA SIĘ AUTOMATYCZNIE!
   
   Mitigation        → Jeśli Initial Risk > TOLERABLE, opisz działanie
   Required SIL      → Wybierz z dropdown
   Residual Frequency → Po mitygacji: F1-F6
   Residual Risk     → ⚠️ WYLICZA SIĘ AUTOMATYCZNIE!
   
   SRAC Flag         → TAK lub NIE
   Actionee          → Osoba odpowiedzialna
   Status            → OPEN (domyślnie)
   Verification Evidence → (puste na początek)
   Comments          → (opcjonalne notatki)
```

### 4️⃣ Zmiana statusu zagrożenia

```
Workflow:
OPEN → IMPLEMENTED → VERIFIED → CLOSED

Zmiana Status w kolumnie H:
- OPEN (nowe zagrożenie)
- IMPLEMENTED (wdrożone działanie)
- VERIFIED (zweryfikowane)
- CLOSED (zamknięte - tylko Safety Manager!)
```

### 5️⃣ Filtrowanie i sortowanie

```
Włącz AutoFilter:
1. Zaznacz header wiersza (1 wiersz)
2. Data → AutoFilter ✓

Filtruj wg:
📌 Pillar       → Tylko ENV zagrożenia
📌 Status       → Tylko OPEN
📌 Initial Risk → Tylko INTOLERABLE/UNDESIRABLE
📌 Actionee     → Tylko zagrożenia przypisane do mnie
```

### 6️⃣ Eksport danych

```
📥 CSV (do analizy):
   File → Save As → Format: CSV UTF-8

📄 PDF (do raportu):
   File → Print → Save as PDF

📊 PowerPoint:
   Skopiuj tabelę/dashboard → Wklej w PPT
```

---

## 🔧 DOSTOSOWANIE MACIERZY RYZYKA

Jeśli Twoja organizacja ma inną macierz F×S:

```
1. Idź do arkusza "Risk Matrix"
2. Zmień wartości w tabeli
3. Zaznacz komórki i ustaw formuły (VLOOKUP)
4. Dashboard i wyliczenia się automatycznie zaaktualizują
```

**Przykład:** Jeśli chcesz F1+S1 = INTOLERABLE:
```
Zmień komórkę B2 (przecięcie F1 i S1):
Z:  TOLERABLE
Na: INTOLERABLE
```

---

## 📋 LISTA KONTROLNA - PRZED WDROŻENIEM

```
☐ Plik pobrany i otwarty
☐ Arkusz "Risk Matrix" dopasowany do organizacji
☐ Słowniki (Pillar, SIL, itp.) dopasowane
☐ 3 przykładowe wpisy z arkusza "Hazard Log" usunięte
☐ Dodane 2-3 rzeczywiste zagrożenia do testów
☐ Dashboard wyświetla poprawne KPI
☐ Plik zapisany w OneDrive/SharePoint (do współpracy)
☐ Udostępniony zespołowi (link lub upload)
```

---

## 🚨 UWAGI WAŻNE

### ⚠️ Nie usuwaj:
- Arkusza "Risk Matrix" (potrzebny do wyliczań)
- Arkusza "Słowniki" (źródło dla dropdown'ów)
- Первого wiersza (headers)
- Formuł w kolumnach "Initial Risk" i "Residual Risk"

### ⚠️ Nie edytuj (auto-pola):
```
❌ Initial Risk      → Wylicza się z macierzy
❌ Residual Risk     → Wylicza się z macierzy
❌ ID                → Auto-licznik
❌ Created Date      → Auto-timestamp (jeśli dodane)
```

### ⚠️ Backup:
```
💾 Zawsze rób kopię przed dużymi zmianami:
   Hazard-Log-Template-BACKUP-2026-06-09.xlsx
```

---

## 🔄 NASTĘPNY KROK: SHAREPOINT

Gdy plik będzie gotowy w Excel:

```
1. Wyeksportuj dane (CSV)
2. Przejdź na SharePoint (KROK 1 z dokumentacji)
3. Utwórz listę Hazard Log
4. Zaimportuj dane z Excel
5. Dodaj Power Apps formularz
6. Skonfiguruj Power Automate (notyfikacje w Teams)
7. Stwórz Power BI dashboard
```

**Zyski z przejścia na SharePoint:**
✅ Kolaboracja w Real-Time
✅ Wersjonowanie zmian
✅ Notyfikacje w Teams
✅ Mobilny dostęp
✅ Zaawansowane raporty w Power BI
✅ Automatyczne wyliczenia

---

## 💡 WSKAZÓWKI

### Szybkie wpisanie Hazard ID:
```
Format: HL-[PROJEKT]-[NUMER]
Przykład:
HL-SSP-001  (SPARK-X Project, Hazard #1)
HL-SSP-002
HL-SSP-003
...
```

### Automatyczne uzupełnianie:
```
Excel ma funkcję "Fill" - jeśli wpiszesz 2 wartości,
kliknij i przeciągnij - Excel uzupełni sekwencję.
```

### Formatowanie warunkowe:
```
Excel automatycznie koloruje Initial Risk.
Jeśli chcesz zmienić kolory:
1. Zaznacz kolumnę "Initial Risk"
2. Home → Conditional Formatting
3. Zmień kolory
```

---

## ❓ TROUBLESHOOTING

### Problem: "Dropdown nie działa"
```
✓ Sprawdź, czy wybrałeś komórkę w kolumnie
✓ Kliknij ▼ jeśli się nie pojawia
✓ Jeśli dalej nie działa → Arkusz "Słowniki" może być uszkodzony
```

### Problem: "Initial Risk nie wylicza się"
```
✓ Sprawdź czy macierz F×S w "Risk Matrix" jest poprawna
✓ Zweryfikuj czy wybrałeś Frequency i Severity
✓ Jeśli dalej nie działa → Przywróć formułę z backup'u
```

### Problem: "Nie mogę edytować komórki"
```
✓ Komórka może być zablokowana (Read-only)
✓ Usuń ochronę: Review → Unprotect Sheet
✓ Wpisz hasło: brak (puste)
```

### Problem: "Gdzie jest mój plik?"
```
✓ Sprawdź Downloads folder
✓ Lub File → Recent → znajdź plik
```

---

## 📞 PYTANIA/PROBLEMY?

Jeśli coś nie działa:

1. Sprawdzenie najpierw **sekcji Troubleshooting** wyżej
2. Jeśli dalej nie wiadomo - napisz issue na GitHub:
   https://github.com/miroslawmiciak/WycenaRyzyka/issues

---

## 🎯 NASTĘPNY KROK

**Gdy Excel będzie działać** → Przejdź do KROKU 1 (SharePoint)

[📚 Wróć do README głównego](../README.md)
