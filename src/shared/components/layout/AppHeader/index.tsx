import { IconButton, Toolbar, Typography } from "@mui/material";
import MuiAppBar from '@mui/material/AppBar';
import MenuIcon from '@mui/icons-material/Menu';
import { styled } from "@mui/material/styles";
import type { AppBarProps, AppHeaderProps } from "./type";
import CloseIcon from '@mui/icons-material/Close';

const AppHeader = ({open, handleDrawerOpen, handleDrawerClose, drawerWidth}:AppHeaderProps) => {    
const AppBar = styled(MuiAppBar, {
  shouldForwardProp: (prop) => prop !== 'open',
})<AppBarProps>(({ theme}) => ({
  zIndex: theme.zIndex.drawer + 1,
  transition: theme.transitions.create(['width', 'margin'], {
    easing: theme.transitions.easing.sharp,
    duration: theme.transitions.duration.leavingScreen,
  }),
  variants: [
    {
      props: ({ open }) => open,
      style: {
        [theme.breakpoints.up('sm')]: {
          marginLeft: drawerWidth,
          width: `calc(100% - ${drawerWidth}px)`,
          transition: theme.transitions.create(['width', 'margin'], {
            easing: theme.transitions.easing.sharp,
            duration: theme.transitions.duration.enteringScreen,
          }),
        },
      },
    },
  ],
}));

return (<>     
      <AppBar position="fixed" open={open}>
           <Toolbar>
          <IconButton
            color="inherit"
            aria-label="open drawer"
            onClick={handleDrawerOpen}
            edge="start"
            sx={[
              {
                marginRight: 5,
              },
              open && { display: 'none' },
            ]}
          >
            <MenuIcon />
          </IconButton>
                    <IconButton
            color="inherit"
            aria-label="open drawer"
            onClick={handleDrawerClose}
            edge="start"
            sx={[
              {
                marginRight: 5,
              },
              !open && { display: 'none' },
            ]}
          >
            <CloseIcon />
          </IconButton>
          <Typography variant="h6" noWrap component="div">
            ResolveDesk
          </Typography>
        </Toolbar>
      </AppBar></>);
}
 
export default AppHeader;