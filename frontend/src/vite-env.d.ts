/// <reference types="vite/client" />
declare module "virtual:publicacio" {
  const publication: import("./content/catalog").SyllabusFile;
  export default publication;
}
