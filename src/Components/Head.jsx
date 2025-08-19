import * as React from 'react';
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import MenuIcon from '@mui/icons-material/Menu';
import Drawer from '@mui/material/Drawer';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemText from '@mui/material/ListItemText';
import { CiSearch } from "react-icons/ci";
import { IoPersonOutline } from "react-icons/io5";
import { GiCartwheel } from "react-icons/gi";

function Head() {
  const [drawerOpen, setDrawerOpen] = React.useState(false);

  const toggleDrawer = (open) => (event) => {
    if (
      event.type === 'keydown' &&
      (event.key === 'Tab' || event.key === 'Shift')
    ) {
      return;
    }
    setDrawerOpen(open);
  };

  const list = () => (
    <Box
      sx={{ width: 250 }}
      role="presentation"
      onClick={toggleDrawer(false)}
      onKeyDown={toggleDrawer(false)}
    >
      <List>
        {['SHOP', 'LOCATIONS', 'GOODS', 'STORY'].map((text) => (
          <ListItem button key={text}>
            <ListItemText primary={text} sx={{ fontFamily: 'Clash Display, sans-serif' }} />
          </ListItem>
        ))}
      </List>
    </Box>
  );

  return (
    <>
      <Box sx={{ flexGrow: 1 }}>
        <AppBar position="static" sx={{ backgroundColor: 'rgb(245, 231, 209)', boxShadow: 'none' }}>
          <Toolbar>
            <Typography className='mt-3 mb-3 ms-5' variant="h3" component="div" sx={{ flexGrow: 1, fontFamily: 'Panchang, sans-serif', textAlign: 'center', color: 'rgb(66, 66, 66)' }}>
              Nøir
            </Typography>
            <Button className='fs-2 text-dark' ><CiSearch /></Button>
            <Button className='fs-2 text-dark' ><IoPersonOutline /></Button>
            <Button className='fs-2 text-dark' ><GiCartwheel /></Button>
          </Toolbar>
        </AppBar>
      </Box>

      <AppBar
        position="static"
        sx={{ backgroundColor: 'rgb(54, 54, 54)', boxShadow: 'none' }}
      >
        <Toolbar sx={{ display: { xs: 'flex', md: 'none' }, justifyContent: 'space-between' }}>
          <IconButton
            size="large"
            edge="start"
            color="inherit"
            aria-label="menu"
            onClick={toggleDrawer(true)}
            sx={{ ml: 1 }}
          >
            <MenuIcon />
          </IconButton>
          <Typography variant="h6" sx={{ fontFamily: 'Clash Display, sans-serif', color: 'rgb(243,238,230)' }}>
            - Ø -
          </Typography>
          <Box sx={{ width: 48 }} /> {/* Placeholder for spacing */}
        </Toolbar>
        <Toolbar sx={{ display: { xs: 'none', md: 'flex' }, justifyContent: 'center', gap: 11 }}>
          <Typography variant="h6" sx={{ fontFamily: 'Clash Display, sans-serif', color: 'rgb(243,238,230)' }}>
            SHOP
          </Typography>
          <Typography variant="h6" sx={{ fontFamily: 'Clash Display, sans-serif', color: 'rgb(243,238,230)' }}>
            LOCATIONS
          </Typography>
          <Typography variant="h6" sx={{ fontFamily: 'Clash Display, sans-serif', color: 'rgb(243,238,230)' }}>
            GOODS
          </Typography>
          <Typography variant="h6" sx={{ fontFamily: 'Clash Display, sans-serif', color: 'rgb(243,238,230)' }}>
            STORY
          </Typography>
        </Toolbar>
      </AppBar>

      <Drawer
        anchor='left'
        open={drawerOpen}
        onClose={toggleDrawer(false)}
      >
        {list()}
      </Drawer>
    </>
  )
}

export default Head