# Modern 2FA Animation UI Design

![2FA Preview](assets/img/2fa.png)

A modern and interactive Two-Factor Authentication (2FA) UI design featuring smooth animations and a clean user experience. This project showcases an elegant verification flow, focusing on usability, visual feedback, and responsive design principles.

---

## Features

- **6-digit OTP input** with automatic focus progression, backspace navigation, and paste support
- **Code validation** — compares entered code against a randomly generated demo code shown in the footer
- **Success animation** — boxes turn green one by one, merge toward the center, collapse into a checkmark icon, then transition to a success screen
- **Error animation** — boxes turn red, card shakes, an X icon appears, then inputs reset automatically
- **Corporate dark UI** — deep navy background, solid color scheme, multi-layer box shadows for 3D depth
- **Font Awesome icons** — shield, check, xmark, lock, and more
- **Responsive** — works on mobile, tablet, and desktop
- **Zero dependencies** — no npm, no build step, open `index.html` in any browser

---

## Project Structure

```
2fa/
├── index.html
├── README.md
└── assets/
    ├── css/
    │   └── style.css
    ├── js/
    │   └── app.js
    └── img/
        └── 2fa.png
```

---

## How It Works

1. A random 6-digit demo code is generated on page load and displayed in the footer
2. Enter the code shown in the footer into the 6 input boxes
3. Click **Verify** (or press Enter)
4. **Correct code** → green animation → boxes merge → checkmark → success screen
5. **Wrong code** → red animation → shake → X icon → auto reset

---

## Getting Started

No build tools required. Simply open the file in a browser:

```html
2fa/index.html
```

## Tech Stack

| Layer      | Technology                          |
|------------|-------------------------------------|
| Markup     | HTML5 (semantic)                    |
| Styling    | CSS3 (custom properties, keyframes) |
| Logic      | Vanilla JavaScript (ES5 IIFE)       |
| Icons      | Font Awesome 6.5.1 (CDN)            |

---

## License

MIT — free to use, modify, and distribute.