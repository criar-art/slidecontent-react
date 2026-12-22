import { useState } from "react";
import NucleusReact, { NucleusBox, NucleusCode } from "nucleus-react-js";
import { configApp } from "./App.config";
import { SlideContent, SlideItem } from "./main-module";
import "./App.css";

const images = {
  ermelino: "/assets/ermelino.jpg",
  favela: "/assets/faveladascriancas.jpg",
  motorcycle: "/assets/motorcycle.jpg",
  newYork: "/assets/new-york.jpg",
};

const variants = [
  { name: "dark", description: "Dark background, dark buttons and a white active bullet." },
  { name: "minimal", description: "Buttons without background, thin line bullets and square corners." },
  { name: "rounded", description: "Large corners and dot bullets with a long active dot." },
  { name: "glass", description: "Frosted translucent buttons and dot bullets." },
] as const;

function App() {
  const [changeIndex, setChangeIndex] = useState(0);
  const [fullscreenOn, setFullscreenOn] = useState(false);

  return (
    <NucleusReact config={configApp}>
      <NucleusBox className="example" title="Navigation without automatic animation">
        <NucleusCode language="tsx">{`<SlideContent name="Example 1" nav animation={{ disabled: true }}>
  <SlideItem title="Ermelino Matarazzo" img="/assets/ermelino.jpg" />
  <SlideItem title="Faith in God" img="/assets/faveladascriancas.jpg" actived />
  <SlideItem title="Modern Office" img="/assets/new-york.jpg" titleHidden />
  <SlideItem title="Moto Life" img="/assets/motorcycle.jpg" titleHidden />
</SlideContent>`}</NucleusCode>
        <SlideContent name="Example 1" nav animation={{ disabled: true }}>
          <SlideItem title="Ermelino Matarazzo" img={images.ermelino} />
          <SlideItem className="favela" title="Faith in God" img={images.favela} actived />
          <SlideItem title="Modern Office" img={images.newYork} titleHidden />
          <SlideItem title="Moto Life" img={images.motorcycle} titleHidden />
        </SlideContent>
      </NucleusBox>

      <NucleusBox className="example" title="Without navigation (automatic animation only)">
        <NucleusCode language="tsx">{`<SlideContent name="Example 2">
  <SlideItem title="Ermelino Matarazzo" img="/assets/ermelino.jpg" />
  <SlideItem title="Faith in God" img="/assets/faveladascriancas.jpg" />
</SlideContent>`}</NucleusCode>
        <SlideContent name="Example 2">
          <SlideItem title="Ermelino Matarazzo" img={images.ermelino} />
          <SlideItem className="favela" title="Faith in God" img={images.favela} />
        </SlideContent>
      </NucleusBox>

      <NucleusBox className="example" title="Prop animation: time and direction">
        <NucleusCode language="tsx">{`<SlideContent name="Example 3" nav animation={{ direction: "prev", time: 3000 }}>
  ...
</SlideContent>`}</NucleusCode>
        <SlideContent name="Example 3" nav animation={{ direction: "prev", time: 3000 }}>
          <SlideItem title="Ermelino Matarazzo" img={images.ermelino} />
          <SlideItem className="favela" title="Faith in God" img={images.favela} />
          <SlideItem title="Modern Office" img={images.newYork} titleHidden />
        </SlideContent>
      </NucleusBox>

      <NucleusBox className="example" title="Prop fullscreen">
        <NucleusCode language="tsx">{`<SlideContent name="Example 4" nav fullscreen onFullscreenChange={setFullscreenOn}>
  ...
</SlideContent>`}</NucleusCode>
        <SlideContent name="Example 4" nav fullscreen onFullscreenChange={setFullscreenOn}>
          <SlideItem title="Ermelino Matarazzo" img={images.ermelino} />
          <SlideItem className="favela" title="Faith in God" img={images.favela} />
          <SlideItem title="Modern Office" img={images.newYork} titleHidden />
          <SlideItem title="Moto Life" img={images.motorcycle} titleHidden />
        </SlideContent>
        <p>
          Fullscreen: <code>{String(fullscreenOn)}</code>. Press Esc to leave; the arrow keys change slides.
        </p>
      </NucleusBox>

      <NucleusBox className="example" title="Prop border">
        <NucleusCode language="tsx">{`<SlideContent name="Example 5" nav border>
  ...
</SlideContent>`}</NucleusCode>
        <SlideContent name="Example 5" nav border>
          <SlideItem title="Ermelino Matarazzo" img={images.ermelino} />
          <SlideItem className="favela" title="Faith in God" img={images.favela} actived />
        </SlideContent>
      </NucleusBox>

      <NucleusBox className="example" title="Prop squared">
        <NucleusCode language="tsx">{`<SlideContent name="Example 6" nav border squared>
  ...
</SlideContent>`}</NucleusCode>
        <SlideContent name="Example 6" nav border squared>
          <SlideItem title="Ermelino Matarazzo" img={images.ermelino} />
          <SlideItem className="favela" title="Faith in God" img={images.favela} actived />
        </SlideContent>
      </NucleusBox>

      <NucleusBox className="example" title="Props loop, bullets and height">
        <NucleusCode language="tsx">{`<SlideContent name="Example 7" loop={false} bullets height={400} animation={{ disabled: true }}>
  ...
</SlideContent>`}</NucleusCode>
        <SlideContent name="Example 7" loop={false} bullets height={400} animation={{ disabled: true }}>
          <SlideItem title="Ermelino Matarazzo" img={images.ermelino} />
          <SlideItem className="favela" title="Faith in God" img={images.favela} />
          <SlideItem title="Moto Life" img={images.motorcycle} titleHidden />
        </SlideContent>
        <p>
          Without <code>loop</code> the slider stops at the ends; <code>bullets</code> shows the bullets without the
          arrows.
        </p>
      </NucleusBox>

      <NucleusBox className="example" title="Props pauseOnHover, swipe and keyboard">
        <NucleusCode language="tsx">{`<SlideContent
  name="Example 8"
  nav
  pauseOnHover={false}
  swipe={false}
  keyboard={false}
  animation={{ time: 3000 }}
>
  ...
</SlideContent>`}</NucleusCode>
        <SlideContent
          name="Example 8"
          nav
          pauseOnHover={false}
          swipe={false}
          keyboard={false}
          animation={{ time: 3000 }}
        >
          <SlideItem title="Ermelino Matarazzo" img={images.ermelino} />
          <SlideItem className="favela" title="Faith in God" img={images.favela} />
        </SlideContent>
        <p>The animation keeps going under the mouse, dragging does nothing and the arrow keys are ignored.</p>
      </NucleusBox>

      <NucleusBox className="example" title="Prop onChange">
        <NucleusCode language="tsx">{`<SlideContent name="Example 9" nav onChange={setChangeIndex}>
  ...
</SlideContent>`}</NucleusCode>
        <SlideContent name="Example 9" nav animation={{ disabled: true }} onChange={setChangeIndex}>
          <SlideItem title="Ermelino Matarazzo" img={images.ermelino} />
          <SlideItem className="favela" title="Faith in God" img={images.favela} />
          <SlideItem title="Moto Life" img={images.motorcycle} titleHidden />
        </SlideContent>
        <p>
          Visible slide: <code>{changeIndex}</code>
        </p>
      </NucleusBox>

      {variants.map((variant) => (
        <NucleusBox className="example" title={`Variant ${variant.name}`} key={variant.name}>
          <NucleusCode language="tsx">{`<SlideContent variant="${variant.name}" nav fullscreen>
  ...
</SlideContent>`}</NucleusCode>
          <SlideContent name={`Variant ${variant.name}`} variant={variant.name} nav fullscreen>
            <SlideItem title="Ermelino Matarazzo" img={images.ermelino} />
            <SlideItem className="favela" title="Faith in God" img={images.favela} />
            <SlideItem title="Modern Office" img={images.newYork} titleHidden />
          </SlideContent>
          <p>{variant.description}</p>
        </NucleusBox>
      ))}

      <NucleusBox className="example" title="Style with CSS variables">
        <NucleusCode language="css">{`.my-slides {
  --slidecontent-height: 250px;
  --slidecontent-radius: 24px;
  --slidecontent-transition: 1s;
  --slidecontent-button-color: #149eca;
  --slidecontent-bullet-active-color: #149eca;
  --slidecontent-title-color: #fff;
  --slidecontent-title-background: rgba(20, 158, 202, 0.6);
}`}</NucleusCode>
        <SlideContent className="my-slides" name="Example 10" nav>
          <SlideItem title="Ermelino Matarazzo" img={images.ermelino} />
          <SlideItem title="Faith in God" img={images.favela} />
        </SlideContent>
      </NucleusBox>

      <NucleusBox className="example" title="Customize a variant with CSS variables">
        <NucleusCode language="tsx">{`<SlideContent className="my-glass" variant="glass" nav fullscreen>...</SlideContent>

.my-glass {
  --slidecontent-bullet-active-color: #149eca;
  --slidecontent-fullscreen-background: #0b1a1f;
}`}</NucleusCode>
        <SlideContent className="my-glass" name="Example 11" variant="glass" nav fullscreen>
          <SlideItem title="Ermelino Matarazzo" img={images.ermelino} />
          <SlideItem className="favela" title="Faith in God" img={images.favela} />
        </SlideContent>
      </NucleusBox>

      <NucleusBox className="example" title="Slides with links and hidden titles">
        <NucleusCode language="tsx">{`<SlideContent name="Example 12" nav>
  <SlideItem
    title="slidecontent-react on GitHub"
    img="/assets/new-york.jpg"
    url="https://github.com/criar-art/slidecontent-react"
    target="_blank"
  />
  <SlideItem title="Moto Life" img="/assets/motorcycle.jpg" titleHidden />
</SlideContent>`}</NucleusCode>
        <SlideContent name="Example 12" nav>
          <SlideItem
            title="slidecontent-react on GitHub"
            img={images.newYork}
            url="https://github.com/criar-art/slidecontent-react"
            target="_blank"
          />
          <SlideItem title="Moto Life" img={images.motorcycle} titleHidden />
        </SlideContent>
      </NucleusBox>

      <NucleusBox className="example" title="Labels of the buttons">
        <NucleusCode language="tsx">{`<SlideContent
  name="Exemplo 13"
  nav
  fullscreen
  labelPrev="Slide anterior"
  labelNext="Próximo slide"
  labelBullet="Ir para o slide"
  labelFullscreen="Tela cheia"
  labelExitFullscreen="Sair da tela cheia"
>
  ...
</SlideContent>`}</NucleusCode>
        <SlideContent
          name="Exemplo 13"
          nav
          fullscreen
          labelPrev="Slide anterior"
          labelNext="Próximo slide"
          labelBullet="Ir para o slide"
          labelFullscreen="Tela cheia"
          labelExitFullscreen="Sair da tela cheia"
        >
          <SlideItem title="Ermelino Matarazzo" img={images.ermelino} />
          <SlideItem className="favela" title="Fé em Deus" img={images.favela} />
        </SlideContent>
        <p>The buttons show icons: the labels are read by screen readers (aria-label).</p>
      </NucleusBox>

      <NucleusBox className="example" title="How it works">
        <p>
          The <code>SlideItem</code> children of <code>SlideContent</code> are the slides, in order. The first one with{" "}
          <code>actived</code> starts visible, otherwise the first one.
        </p>
        <p>
          Slides change by the buttons, the bullets, a swipe (mouse, pen or touch), the arrow keys or the automatic
          animation, every 6 seconds by default. A manual change restarts the countdown.
        </p>
        <p>
          The animation pauses while the mouse is over the slider or the keyboard focus is inside it, and does not run
          when the system asks for reduced motion.
        </p>
      </NucleusBox>
    </NucleusReact>
  );
}

export default App;
