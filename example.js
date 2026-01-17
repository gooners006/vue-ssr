import { createSSRApp } from "vue"; //this runs Node.js on the server

import { renderToString } from "vue/server-renderer";

const app = createSSRApp({
  data: () => ({ count: 1 }),
  template: `<button @click="count++">Count is: {{count}}</button>`,
});

const html = await renderToString(app);
console.log(html);
