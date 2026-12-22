import pkg from "../package.json";

export const configApp = {
  name: "slidecontent-react",
  packageManagers: ['pnpm', 'yarn', 'bun'] as const,
  npm: "https://www.npmjs.com/package/slidecontent-react",
  github: "https://github.com/criar-art/slidecontent-react",
  appVersion: pkg.version,
  reactVersion: pkg.dependencies.react.replace("^", ""),
  stepsInstall: [
    {
      name: "Install",
      language: "bash",
      content: "npm install slidecontent-react",
    },
    {
      name: "Usage",
      language: "tsx",
      content: `import { SlideContent, SlideItem } from 'slidecontent-react'

<SlideContent name="My slides" nav>
  <SlideItem title="First" img="/first.jpg" actived />
  <SlideItem title="Second" img="/second.jpg" />
</SlideContent>`,
    },
  ],
};
