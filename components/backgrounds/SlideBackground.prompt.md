Фон слайда презентации КРОК 1920×1080 — используйте как подложку каждого слайда; содержимое передаётся children.

```jsx
<SlideBackground variant="Default">
  <h1 style={{ position: "absolute", left: 120, top: 120 }}>Заголовок</h1>
</SlideBackground>
```

Variants (Figma names, Property 1):
- Default / Variant2 — фирменный градиент, зелёная рейка слева 40px, линия-разделитель на 720px (Variant2 — зеркально, разделитель на 360).
- Variant3 / Variant4 — фото с тёмным затемнением (обложки, разделы).
- Variant5 / Variant6 — фото/градиент сверху, светлая полоса #EBEFF3 снизу 360px.
- Variant7 — сплошной Dark green #023932. Variant8 — сплошной #EBEFF3.
- Variant9 / Variant12 — градиентная панель слева 1280px со скруглением 48px справа сверху (9 — с затемнением).
- Variant11 — градиентная панель справа 730px с волной (sculpture={false} — без волны).
- Variant10 — белый, фото справа 640px, две звезды Dark green на x=1232.
- Variant13 / Variant14 — полоса-волна 359px сверху / снизу, остальное светлое.

Images load via `components/backgrounds/backgrounds.css` (imported by styles.css).
