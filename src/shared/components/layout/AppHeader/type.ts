
export type AppBarProps = {
  open: boolean;
  drawerWidth?: number;
};

export type AppHeaderProps =  AppBarProps  & {
  handleDrawerOpen: () => void;
};  