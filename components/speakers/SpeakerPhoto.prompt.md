Рамка для фото спикера — белая плашка со скруглением, внутри портрет SpeakerPortrait.

```jsx
<SpeakerPhoto property1="variant3" speaker="спикер_3" />
```

Variants: mask group (120×120, r24), frame 2087327244 (404×438, r48), variant3 (320×320, r48). Prop speaker — какой портрет.

## Фото спикера
- Фото спикера есть в презентации → `photo="путь/к/фото.jpg"`: фото заполняет рамку, обрезается по краям, лицо по центру.
- Фото нет → не передавай ни `photo`, ни `speaker`: в рамке будет белая плашка с текстом «Место для фото спикера».
- `speaker="спикер_1|2|3"` — только демо-портреты для примеров.

```jsx
<SpeakerPhoto property1="variant3" photo="photos/ivanov.jpg" />
<SpeakerPhoto property1="variant3" />  {/* место для фото */}
```
