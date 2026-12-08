
export type AppBarProps = {
  open: boolean;
};

export type AppHeaderProps =  AppBarProps  & {
  handleDrawerOpen: () => void;
  handleDrawerClose: () => void;
  drawerWidth?: number;

};  