import type { Route } from 'next';

export type ConfigMenuNodeData = {
  configMenuKey: string;
  configMenuGroupName: string | null;
  configMenuName: string;
  /** Checked against the routes in src/app at build time. Empty for a group that only holds children. */
  configMenuURL: Route | '';
  sortOrder: number;
};

export type ConfigMenuNode = {
  data: ConfigMenuNodeData;
  children: ConfigMenuNode[];
};
