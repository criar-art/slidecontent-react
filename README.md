# slidecontent-react

Content slider components for React: navigation buttons, bullets, swipe (mouse, pen or touch) and automatic animation.

<a href="https://slidecontent-reactjs.web.app" target="_blank">Live Preview</a>

Install
```bash
npm install slidecontent-react
```

## Compatibility

| slidecontent-react | React |
| --- | --- |
| 2.x | 18.x / 19.x |

No other runtime dependency: the styles are injected by the bundle.

Development (this repository) requires Node.js `^22.22.3 || ^24.15.0`.

Usage basic
```tsx
import { SlideContent, SlideItem } from 'slidecontent-react';

function App() {
  return (
    <SlideContent name="My slides" nav>
      <SlideItem title="First" img="/first.jpg" actived />
      <SlideItem title="Second" img="/second.jpg" />
    </SlideContent>
  );
}
```

## `SlideContent` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `name` | `string` | | Accessible name of the slider (`aria-label`) |
| `nav` | `boolean` | `false` | Show the previous/next buttons and the bullets |
| `animation` | `{ time?, direction?, disabled? }` | `{ time: 6000, direction: 'next' }` | Automatic animation: interval in ms, `'next'` or `'prev'`, or `disabled: true` |
| `border` | `boolean` | `false` | Border and shadow around the slider |
| `squared` | `boolean` | `false` | Square corners |
| `type`, `className` | `string` | | Extra classes for the root element |
| `labelPrev` | `string` | `'Previous slide'` | `aria-label` of the previous button |
| `labelNext` | `string` | `'Next slide'` | `aria-label` of the next button |
| `labelBullet` | `string` | `'Go to slide'` | `aria-label` prefix of the bullets (`Go to slide 1`) |
| `onChange` | `(index: number) => void` | | Called with the index of the visible slide |

## `SlideItem` props

| Prop | Type | Description |
| --- | --- | --- |
| `title` | `string` | Title over the image, also its alt text |
| `img` | `string` | Image URL |
| `url` | `string` | Makes the slide a link (only relative, `http`, `https`, `mailto` and `tel` URLs) |
| `target` | `string` | Link target (`_blank` adds `rel="noopener noreferrer"`) |
| `actived` | `boolean` | Starts as the visible slide |
| `titleHidden` | `boolean` | Hide the title, keeping it as alt text |
| `className` | `string` | Extra class |

Prop animation
```tsx
<SlideContent nav animation={{ direction: 'prev', time: 10000 }}>
  ...
</SlideContent>
```

Without automatic animation
```tsx
<SlideContent nav animation={{ disabled: true }}>
  ...
</SlideContent>
```

Props border and squared
```tsx
<SlideContent nav border squared>
  ...
</SlideContent>
```

Slide with link
```tsx
<SlideItem
  title="slidecontent-react on GitHub"
  img="/new-york.jpg"
  url="https://github.com/criar-art/slidecontent-react"
  target="_blank"
/>
```

### How it works
The `SlideItem` children of `SlideContent` are the slides, in order. The first one with `actived` starts visible, otherwise the first one.
A manual change (button, bullet or swipe) restarts the animation countdown, and a swipe never opens the link of the slide.

## Development

```sh
npm install
npm run dev          # demo app (nucleus-react)
npm test             # Vitest
npm run lint
npm run build        # demo app (Firebase Hosting)
npm run build:module # package in dist/
npm run publish      # publish dist/ to npm
```

### :performing_arts: Who can you talk to about the project?

* :ghost: @lucasferreiralimax
* :email: lucasferreiralimax@gmail.com
