import ListItem from '@mui/material/ListItem';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import ListItemButton from '@mui/material/ListItemButton';
import type { SidebarProps } from './type';

const Sidebar = ({ list, open }: SidebarProps) => {
  return (
    <>
      {list.map((item) => {
        const { label, path, icon } = item;

        return (
          <ListItem key={item.id} disablePadding>
            <ListItemButton
              component="a"
              href={path}
                sx={[
                  {
                    minHeight: 48,  
                    px: 2.5,
                  },
                  open
                    ? {
                        justifyContent: 'initial',
                      }
                    : {
                        justifyContent: 'center',
                      },
                ]}
              >
                <ListItemIcon
                  sx={[
                    {
                      minWidth: 0,
                      justifyContent: 'center',
                    },
                    open
                      ? {
                          mr: 3,
                        }
                      : {
                          mr: 'auto',
                        },
                  ]}
                >
                  {icon}
                </ListItemIcon>
                <ListItemText
                  primary={label}
                  sx={[
                    open
                      ? {
                          opacity: 1,
                        }
                      : {
                          opacity: 0,
                        },
                  ]}
                />
            </ListItemButton>
          </ListItem>
        );
      })}
    </>
  );
};

export default Sidebar;
