export type ComponentExample = {
  id: string;
  title: string;
  description: string;
  code: string;
};

export type ExampleSpec = Omit<ComponentExample, "code"> & {
  body: string;
  imports?: string[];
  externalImports?: string;
  reactImports?: string[];
  setup?: string;
  complete?: boolean;
};
