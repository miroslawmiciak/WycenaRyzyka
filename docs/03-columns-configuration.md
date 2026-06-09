# 🏗️ KROK 3: Kolumny i typy pól

**Cel:** Dodać wszystkie wymagane kolumny do listy Hazard Log.

**Czas:** ~30 minut

---

## 📊 Tablica kolumn do dodania

| # | Kolumna | Typ | Obowiązkowe | Notatka |
|---|---------|-----|-------------|---------|
| 1 | Hazard ID | Single line text (Read-only) | ✅ | Auto-generowany |
| 2 | Pillar | Choice | ✅ | OPE, ENV, HF, INT, HW/SW, CYBER |
| 3 | Root Cause | Multiple lines | ✅ | |
| 4 | Propagation | Multiple lines | ✅ | |
| 5 | External Effect | Multiple lines | ✅ | |
| 6 | Initial Frequency | Choice | ✅ | F1, F2, F3, F4, F5, F6 |
| 7 | Severity | Choice | ✅ | S1, S2, S3, S4 |
| 8 | Initial Risk | Choice (Read-only) | ✅ | INTOLERABLE, UNDESIRABLE, TOLERABLE, NEGLIGIBLE |
| 9 | Mitigation | Multiple lines | ⚠️ | Wymagane jeśli risk ≠ NEGLIGIBLE |
| 10 | Required SIL | Choice | ⚠️ | SIL4, SIL3, SIL2, SIL1, BI, N/A |
| 11 | Residual Frequency | Choice | ⚠️ | F1-F6 po wdrożeniu |
| 12 | Residual Risk | Choice (Read-only) | ⚠️ | Wyliczane |
| 13 | SRAC Flag | Choice | ✅ | TAK, NIE |
| 14 | Actionee | Person | ⚠️ | Odpowiedzialny za wdrożenie |
| 15 | Status | Choice | ✅ | OPEN, IMPLEMENTED, VERIFIED, CLOSED |
| 16 | Verification Evidence | Multiple lines | ⚠️ | Wymagane przed VERIFIED |
| 17 | Comments | Multiple lines | ❌ | |
| 18 | Closure Justification | Multiple lines | ⚠️ | Jeśli SIL = N/A |

---

## 🚀 Instrukcja dodawania kolumn

### **Metoda ogólna: Dodaj kolumnę**

1. **Wejdź na listę Hazard Log** (z poprzedniego kroku)

2. **Kliknij "+ Add column"** (prawy koniec nagłówka tabeli)

```
┌─────────────┬──────────────────────┬──────────┐
│ Title       │ [+ Add column]       │          │
└─────────────┴──────────────────────┴──────────┘
```

3. **Wybierz typ pola** z listy

4. **Wypeł szczegóły** i kliknij "Create"

---

## 📝 Szczegółowe instrukcje dla każdej kolumny

### **1. Hazard ID** (Single line text - Read-only)

```
1. Kliknij "+ Add column"
2. Wybierz: "Text" → "Single line of text"
3. Nazwa: Hazard ID
4. Zaznacz: "Required field" ✓
5. Advanced settings:
   - "Show in sidebar details": ON
   - Kliknij "Create"

Uwaga: To pole będzie uzupełniać Power Automate.
Format: HL-SSP-001, HL-SSP-002, itd.
```

### **2. Pillar** (Choice)

```
1. Kliknij "+ Add column"
2. Wybierz: "Choice"
3. Nazwa: Pillar
4. Zaznacz: "Required field" ✓
5. Choices (dodaj po jednej):
   - OPE (Operacyjne)
   - ENV (Środowiskowe)
   - HF (Czynnik ludzki)
   - INT (Integracja systemów)
   - HW/SW (Sprzęt/Oprogramowanie)
   - CYBER (Cyberbezpieczeństwo)
6. Format: Dropdown (domyślnie)
7. Kliknij "Create"
```

**Screenshot:**
```
Pillar
Choices:
┌─────────────────┐
│ OPE             │
│ ENV             │
│ HF              │
│ INT             │
│ HW/SW           │
│ CYBER           │
└─────────────────┘
```

### **3. Root Cause** (Multiple lines)

```
1. Kliknij "+ Add column"
2. Wybierz: "Text" → "Multiple lines of text"
3. Nazwa: Root Cause
4. Zaznacz: "Required field" ✓
5. Number of lines: 3
6. Kliknij "Create"
```

### **4. Propagation** (Multiple lines)

```
Powtórz jak Root Cause:
- Nazwa: Propagation
- Multiple lines
- Required ✓
- Number of lines: 3
```

### **5. External Effect** (Multiple lines)

```
Powtórz jak Root Cause:
- Nazwa: External Effect
- Multiple lines
- Required ✓
- Number of lines: 3
```

### **6. Initial Frequency** (Choice)

```
1. Kliknij "+ Add column"
2. Wybierz: "Choice"
3. Nazwa: Initial Frequency
4. Zaznacz: "Required field" ✓
5. Choices:
   - F1 (Bardzo rzadko)
   - F2 (Rzadko)
   - F3 (Czasami)
   - F4 (Często)
   - F5 (Bardzo często)
   - F6 (Permanentnie)
6. Kliknij "Create"
```

### **7. Severity** (Choice)

```
1. Kliknij "+ Add column"
2. Wybierz: "Choice"
3. Nazwa: Severity
4. Zaznacz: "Required field" ✓
5. Choices:
   - S1 (Niewielki)
   - S2 (Poważny)
   - S3 (Bardzo poważny)
   - S4 (Katastrofalny)
6. Kliknij "Create"
```

### **8. Initial Risk** (Choice - Read-only)

```
1. Kliknij "+ Add column"
2. Wybierz: "Choice"
3. Nazwa: Initial Risk
4. Zaznacz: "Required field" ✓
5. Choices:
   - INTOLERABLE (Niedopuszczalne)
   - UNDESIRABLE (Niepożądane)
   - TOLERABLE (Akceptowalne)
   - NEGLIGIBLE (Pomijalne)
6. Advanced:
   - Display format: Color-coded
     (Ustawisz kolory - patrz sekcja Formatting poniżej)
7. Kliknij "Create"

UWAGA: Wyliczanie będzie w Power Automate!
```

### **9. Mitigation** (Multiple lines)

```
1. Kliknij "+ Add column"
2. Wybierz: "Text" → "Multiple lines of text"
3. Nazwa: Mitigation
4. Zaznacz: "Required field" ❌ (na razie NIE)
5. Number of lines: 4
6. Kliknij "Create"
```

### **10. Required SIL** (Choice)

```
1. Kliknij "+ Add column"
2. Wybierz: "Choice"
3. Nazwa: Required SIL
4. Zaznacz: "Required field" ❌
5. Choices:
   - SIL4
   - SIL3
   - SIL2
   - SIL1
   - BI (Built-in)
   - N/A (Not applicable)
6. Kliknij "Create"
```

### **11. Residual Frequency** (Choice)

```
Powtórz jak Initial Frequency:
- Nazwa: Residual Frequency
- Choices: F1-F6
- Required ❌
```

### **12. Residual Risk** (Choice - Read-only)

```
Powtórz jak Initial Risk:
- Nazwa: Residual Risk
- Choices: INTOLERABLE, UNDESIRABLE, TOLERABLE, NEGLIGIBLE
- Required ❌
```

### **13. SRAC Flag** (Choice)

```
1. Kliknij "+ Add column"
2. Wybierz: "Choice"
3. Nazwa: SRAC Flag
4. Zaznacz: "Required field" ✓
5. Choices:
   - TAK
   - NIE
6. Default value: NIE
7. Kliknij "Create"
```

### **14. Actionee** (Person)

```
1. Kliknij "+ Add column"
2. Wybierz: "Person or Group"
3. Nazwa: Actionee
4. Zaznacz: "Required field" ❌
5. Allow multiple selections: OFF (tylko jedna osoba)
6. Kliknij "Create"
```

### **15. Status** (Choice)

```
1. Kliknij "+ Add column"
2. Wybierz: "Choice"
3. Nazwa: Status
4. Zaznacz: "Required field" ✓
5. Choices:
   - OPEN (Otwarte)
   - IMPLEMENTED (Wdrożone)
   - VERIFIED (Zweryfikowane)
   - CLOSED (Zamknięte)
6. Default value: OPEN
7. Kliknij "Create"
```

### **16. Verification Evidence** (Multiple lines)

```
1. Kliknij "+ Add column"
2. Wybierz: "Text" → "Multiple lines of text"
3. Nazwa: Verification Evidence
4. Zaznacz: "Required field" ❌
5. Number of lines: 3
6. Kliknij "Create"
```

### **17. Comments** (Multiple lines)

```
1. Kliknij "+ Add column"
2. Wybierz: "Text" → "Multiple lines of text"
3. Nazwa: Comments
4. Zaznacz: "Required field" ❌
5. Number of lines: 3
6. Kliknij "Create"
```

### **18. Closure Justification** (Multiple lines)

```
1. Kliknij "+ Add column"
2. Wybierz: "Text" → "Multiple lines of text"
3. Nazwa: Closure Justification
4. Zaznacz: "Required field" ❌
5. Number of lines: 3
6. Kliknij "Create"
```

---

## 🎨 Formatowanie kolorów dla Risk

Po dodaniu kolumn, możemy dodać formatowanie dla Initial Risk i Residual Risk.

**Kolory:**
```
INTOLERABLE   → 🔴 Czerwony (#D32F2F)
UNDESIRABLE   → 🟠 Pomarańczowy (#F57C00)
TOLERABLE     → 🟡 Żółty (#FBC02D)
NEGLIGIBLE    → 🟢 Zielony (#388E3C)
```

*(Formatowanie dodamy w następnym kroku)*

---

## ✅ Weryfikacja

Powinieneś mieć listę ze wszystkimi kolumnami:

```
Hazard Log
├── ID (default)
├── Title (domyślne)
├── Hazard ID
├── Pillar
├── Root Cause
├── Propagation
├── External Effect
├── Initial Frequency
├── Severity
├── Initial Risk
├── Mitigation
├── Required SIL
├── Residual Frequency
├── Residual Risk
├── SRAC Flag
├── Actionee
├── Status
├── Verification Evidence
├── Comments
└── Closure Justification
```

---

## 🎯 Co dalej?

Przejdź do **[KROKU 4: Widoki i filtry](04-views-and-filters.md)**

---

## ❓ Troubleshooting

### **Problem: "Nie mogę dodać Choice field"**

**Rozwiązanie:**
- Sprawdź, czy wpisałeś co najmniej jedną wartość w "Choices"
- Kliknij "+" aby dodać kolejne opcje

### **Problem: "Kolumna nie pokazuje się na liście"**

**Rozwiązanie:**
- Może być ukryta. Kliknij "Modify column" i zaznacz "Show in sidebar"
- Lub przejdź do "Columns" i zmień widoczność

### **Problem: "Chcę usunąć kolumnę"**

**Rozwiązanie:**
- Kliknij na nagłówek kolumny
- Wybierz "Delete"
- Potwierdź

---

**👉 Gdy wszystkie kolumny będą gotowe, przejdź do [KROKU 4](04-views-and-filters.md)**
