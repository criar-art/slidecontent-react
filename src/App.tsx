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

function App() {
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

      <NucleusBox className="example" title="Without navigation">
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
        <NucleusCode language="tsx">{`<SlideContent
  name="Example 3"
  nav
  animation={{ direction: "prev", time: 10000 }}
>
  ...
</SlideContent>`}</NucleusCode>
        <SlideContent name="Example 3" nav animation={{ direction: "prev", time: 10000 }}>
          <SlideItem title="Ermelino Matarazzo" img={images.ermelino} />
          <SlideItem className="favela" title="Faith in God" img={images.favela} />
        </SlideContent>
      </NucleusBox>

      <NucleusBox className="example" title="Prop border">
        <NucleusCode language="tsx">{`<SlideContent name="Example 4" nav border>
  ...
</SlideContent>`}</NucleusCode>
        <SlideContent name="Example 4" nav border>
          <SlideItem title="Ermelino Matarazzo" img={images.ermelino} />
          <SlideItem className="favela" title="Faith in God" img={images.favela} actived />
        </SlideContent>
      </NucleusBox>

      <NucleusBox className="example" title="Prop squared">
        <NucleusCode language="tsx">{`<SlideContent name="Example 5" nav border squared>
  ...
</SlideContent>`}</NucleusCode>
        <SlideContent name="Example 5" nav border squared>
          <SlideItem title="Ermelino Matarazzo" img={images.ermelino} />
          <SlideItem className="favela" title="Faith in God" img={images.favela} actived />
        </SlideContent>
      </NucleusBox>

      <NucleusBox className="example" title="Slides with links">
        <NucleusCode language="tsx">{`<SlideItem
  title="slidecontent-react on GitHub"
  img="/assets/new-york.jpg"
  url="https://github.com/criar-art/slidecontent-react"
  target="_blank"
/>`}</NucleusCode>
        <SlideContent name="Example 6" nav>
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
  name="Exemplo 7"
  nav
  labelPrev="Slide anterior"
  labelNext="Próximo slide"
  labelBullet="Ir para o slide"
>
  ...
</SlideContent>`}</NucleusCode>
        <SlideContent
          name="Exemplo 7"
          nav
          labelPrev="Slide anterior"
          labelNext="Próximo slide"
          labelBullet="Ir para o slide"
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
          Slides change by the buttons, the bullets, a swipe (mouse, pen or touch) or the automatic animation, every 6
          seconds by default. A manual change restarts the countdown.
        </p>
        <p>
          The <code>onChange</code> callback receives the index of the visible slide.
        </p>
      </NucleusBox>
    </NucleusReact>
  );
}

export default App;
