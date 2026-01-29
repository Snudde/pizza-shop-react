# 🍕 Pizza Menu Workshop

En workshop för att öva på **React komponenter**, **props** och **listor**.

## 🎯 Mål

Bygg en pizzameny genom att implementera komponenterna i `src/components/`. Header och Footer är redan klara - din uppgift är att bygga resten.

## 🏗️ Komponentstruktur

```
App
  └── PizzaMenu
       ├── MenuHeader ✅
       ├── PizzaCard (en per pizza)
       │    ├── PizzaImage
       │    ├── PizzaInfo
       │    │    └── IngredientList
       │    └── PizzaPrice
       └── MenuFooter ✅
```

## 🔄 Props-flöde

Data flödar **nedåt** genom komponentträdet:

```
App
  │
  ├── pizzas (array från data/pizzas.ts)
  └── restaurantName (sträng)
        │
        ▼
    PizzaMenu
        │
        ├──────────────────────────┬─────────────────────┐
        │                          │                     │
        ▼                          ▼                     ▼
    MenuHeader               PizzaCard (x6)         MenuFooter
    (name)                   (name, ingredients,    (totalPizzas)
                              price, isVegetarian,
                              image)
                                   │
                    ┌──────────────┼──────────────┐
                    │              │              │
                    ▼              ▼              ▼
              PizzaImage      PizzaInfo      PizzaPrice
              (image)         (name,         (price)
                              ingredients,
                              isVegetarian)
                                   │
                                   ▼
                             IngredientList
                             (ingredients)
```

## 📦 Datamodell

Varje pizza i `data/pizzas.ts` har följande struktur:

```typescript
interface Pizza {
  id: number;
  name: string;
  ingredients: string[];
  price: number;
  isVegetarian: boolean;
  image: string;
}
```

## 🎨 CSS-klasser

Ni väljer mellan att använda Taiilwind CSS eller en global CSS. 
Om den senare finns styling finns redan i `App.css`. Använd dessa klasser:

| Komponent | Klass |
|-----------|-------|
| PizzaMenu | `pizza-menu`, `pizza-grid` |
| PizzaCard | `pizza-card` |
| PizzaImage | `pizza-image` |
| PizzaInfo | `pizza-info`, `pizza-name`, `vegetarian-icon` |
| IngredientList | `ingredient-list` |
| PizzaPrice | `pizza-price`, `price` |

## 💡 Tips

**Rendera listor**
```typescript
// Använd .map() för att rendera en array
{items.map((item) => (
  <ListItem key={item.id} data={item} />
))}
```

**Konditionell rendering**
```typescript
// Visa något endast om villkoret är sant
{isVegetarian && <span>Vegetarisk</span>}
```

## 📚 Resurser

- [React - Passing Props](https://react.dev/learn/passing-props-to-a-component)
- [React - Rendering Lists](https://react.dev/learn/rendering-lists)
- [React - Conditional Rendering](https://react.dev/learn/conditional-rendering)

