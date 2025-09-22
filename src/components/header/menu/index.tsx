import * as React from 'react';
import Box from '@mui/joy/Box';
import IconButton from '@mui/joy/IconButton';
import Drawer from '@mui/joy/Drawer';
import List from '@mui/joy/List';
import ListItemButton from '@mui/joy/ListItemButton';
import ModalClose from '@mui/joy/ModalClose';
import MenuIcon from '@mui/icons-material/Menu';
import styles from './menu.module.scss'
import Link from 'components/link';
import cn from 'classnames';
import EntranceAnimation from 'components/entrance-animation';

export default function Menu() {
  const [open, setOpen] = React.useState(false);

  const [linkActive, setLinkActive] = React.useState<string | null>('')

  const listLinks = [
    {name: 'Home', link: '/'},
    {name: 'Sobre a Empresa', link: '#empresa'},
    {name: 'O que podemos criar?', link: '#criacao'},
    {name: 'Parceiros', link: '#parceiros'},
    {name: 'Faça seu orçamento', link: '#orcamento'},
    {name: 'Duvidas Frequentes', link: '#duvidas'},
    {name: 'Contato', link: '#contato'},
  ]

  return (
    <>
      <IconButton 
        onClick={() => setOpen(true)}
        variant="plain" color="neutral" 
        className={styles.menuIcon}
      >
        <EntranceAnimation animation="fadeIn" delay={0}>
          <MenuIcon />
        </EntranceAnimation>
      </IconButton>
      <Drawer 
        open={open} onClose={() => setOpen(false)}
        className={styles.drawer}
        size='sm'
        sx={{
          '& .MuiDrawer-content': {
            backgroundColor: '#181e25',
          },
        }}
      >
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            gap: 0.5,
            ml: 'auto',
            mt: 1,
            mr: 2,
          }}
        >
          <ModalClose id="close-icon" sx={{ position: 'initial' }} className={styles.closeIcon}/>
        </Box>
        <List
          size="lg"
          component="nav"
          sx={{
            flex: 'none',
            fontSize: 'xl',
            '& > nav': { justifyContent: 'center', alignItems: 'center', display: 'flex', flexDirection: 'column' },
          }}
          className={styles.list}
        >
          {listLinks.map((link, index) => (
            <ListItemButton key={index} className={styles.listItem}>
              {link.link.includes('/') ? (
                <Link to={link.link} className={styles.link}>{link.name}</Link>  
              ) : (
                <a 
                  href={`${link.link}`} 
                  className={cn(styles.link, linkActive === link.link && styles.active)} 
                  onClick={() => setLinkActive(link.link)}
                >
                  {link.name}
                </a>
              )}
              <span className={styles.line}></span>
            </ListItemButton>
          ))}
        </List>
      </Drawer>
    </>
  );
}
