export type BlogPost = {
  title: string;
  description: string;
  link: string;
  img?: string;
};

export const blogPosts: BlogPost[] = [
  {
    title: '6 Tools That Transformed My Terminal Into an IDE',
    description: 'The six tools that made me ditch VS Code for terminal-based development.',
    link: 'https://medium.com/@tweiss747/6-tools-that-transformed-my-terminal-into-an-ide-731a59d5f628',
    img: 'https://miro.medium.com/v2/resize:fit:4800/format:webp/1*VzFbUJ1Er7gUSf4yARySIA.png',
  },
  {
    title: 'Building a Simple Calculator Using React & TypeScript',
    description: 'Step by step, published on Stackademic.',
    link: 'https://medium.com/@tweiss747/getting-started-with-redux-react-typescript-electron-using-vite-ffed63074602',
    img: 'https://miro.medium.com/v2/resize:fit:4800/format:webp/0*y5HeJPzzyg40wKKP',
  },
  {
    title: 'Getting Started With Redux, React, TypeScript & Electron Using Vite',
    description: 'Up and running with a simple React + Redux + Electron project.',
    link: 'https://medium.com/@tweiss747/getting-started-with-redux-react-typescript-electron-using-vite-ffed63074602',
    img: 'https://miro.medium.com/v2/resize:fit:4800/format:webp/1*TQQuSKwsCAqzxfe1KoJ3jg.png',
  },
];
