Speaker card for presentation slides — photo frame plus name and role; use whenever a slide introduces a speaker.

```jsx
<SpeakerCard property1="frame 2087327245" speaker="спикер_1" text1="Иван Ивановский" text2="Руководитель группы аналитики" />
<SpeakerCard property1="frame 4" text1="Имя Фамилия" text2="Должность" /> {/* on dark green */}
```

Variants: "frame 2087327247" (small avatar on top), "frame 2087327245" (large photo 404×438), "variant3" (320×320), "frame 4" (avatar left, light text for dark backgrounds).

## Фото спикера
- Фото спикера есть в презентации → `photo="путь/к/фото.jpg"`: фото заполняет рамку, обрезается по краям, лицо по центру.
- Фото нет → не передавай ни `photo`, ни `speaker`: в рамке будет белая плашка с текстом «Место для фото спикера».
- `speaker="спикер_1|2|3"` — только демо-портреты для примеров.

```jsx
<SpeakerCard property1="variant3" photo="photos/ivanov.jpg" />
<SpeakerCard property1="variant3" />  {/* место для фото */}
```
