import React, { useState } from 'react';
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  IconButton,
  Box,
  Menu,
  MenuItem,
  useTheme,
  useMediaQuery,
  Container,
  Stack,
} from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import LanguageIcon from '@mui/icons-material/Language';
import { Link as RouterLink, useNavigate } from 'react-router-dom';
import { styled } from '@mui/material/styles';
import { useAuth } from '../context/AuthContext';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';

const StyledAppBar = styled(AppBar)(({ theme }) => ({
  backgroundColor: 'white',
  color: theme.palette.primary.main,
  boxShadow: '0 2px 4px rgba(0,0,0,0.05)',
  position: 'sticky',
}));

const Logo = styled(Typography)(({ theme }) => ({
  fontWeight: 'bold',
  textDecoration: 'none',
  color: 'inherit',
  flexGrow: 1,
  fontSize: '1.5rem',
}));

const NavButton = styled(Button)(({ theme }) => ({
  marginLeft: theme.spacing(2),
  color: theme.palette.primary.main,
  '&:hover': {
    backgroundColor: 'rgba(0, 51, 102, 0.04)',
  },
}));

const SignInButton = styled(Button)(({ theme }) => ({
  color: theme.palette.primary.main,
  borderColor: theme.palette.primary.main,
  '&:hover': {
    backgroundColor: 'rgba(0, 51, 102, 0.04)',
    borderColor: theme.palette.primary.dark,
  },
}));

interface MenuItem {
  text: string;
  path: string;
  subItems?: { text: string; path: string; }[];
}

const menuItems: MenuItem[] = [
  { text: 'Home', path: '/' },
  { 
    text: 'Municipalities',
    path: '/municipalities',
    subItems: [
      { text: 'List', path: '/municipalities' },
      { text: 'Compare', path: '/municipalities/compare' },
      { text: 'Resources', path: '/municipalities/resources' },
    ]
  },
  { 
    text: 'Documents',
    path: '/documents',
    subItems: [
      { text: 'Issue Document', path: '/documents/issue' },
      { text: 'Verify Document', path: '/documents/verify' },
      { text: 'Renew Document', path: '/documents/renew' },
    ]
  },
  { 
    text: 'Services',
    path: '/services',
    subItems: [
      { text: 'Available Services', path: '/services/available' },
      { text: 'Feedback', path: '/services/feedback' },
    ]
  },
  { 
    text: 'Projects',
    path: '/projects',
    subItems: [
      { text: 'Active Projects', path: '/projects/active' },
      { text: 'Project Statistics', path: '/projects/statistics' },
    ]
  },
  { 
    text: 'Reports',
    path: '/reports',
    subItems: [
      { text: 'Generate Report', path: '/reports/generate' },
      { text: 'View Reports', path: '/reports/view' },
    ]
  },
  { 
    text: 'Notifications',
    path: '/notifications',
    subItems: [
      { text: 'Notification Center', path: '/notifications/center' },
      { text: 'Emergency Alerts', path: '/notifications/emergency' },
    ]
  },
  { text: 'Contacts', path: '/contacts' },
];

const Header: React.FC = () => {
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [langAnchorEl, setLangAnchorEl] = useState<null | HTMLElement>(null);
  const [projectsAnchorEl, setProjectsAnchorEl] = useState<null | HTMLElement>(null);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const navigate = useNavigate();
  const { isAuthenticated, logout } = useAuth();
  const open = Boolean(anchorEl);
  const projectsOpen = Boolean(projectsAnchorEl);

  const handleMenu = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleLangMenu = (event: React.MouseEvent<HTMLElement>) => {
    setLangAnchorEl(event.currentTarget);
  };

  const handleProjectsClick = (event: React.MouseEvent<HTMLElement>) => {
    setProjectsAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
    setActiveMenu(null);
  };

  const handleLangClose = () => {
    setLangAnchorEl(null);
  };

  const handleProjectsClose = () => {
    setProjectsAnchorEl(null);
  };

  const handleMenuOpen = (event: React.MouseEvent<HTMLElement>, menuText: string) => {
    setAnchorEl(event.currentTarget);
    setActiveMenu(menuText);
  };

  const handleSignOut = () => {
    logout();
    navigate('/signin');
  };

  return (
    <StyledAppBar>
      <Container maxWidth="lg">
        <Toolbar disableGutters>
          <Box
            component={RouterLink}
            to="/"
            sx={{
              textDecoration: 'none',
              color: 'inherit',
              display: 'flex',
              alignItems: 'center',
            }}
          >
            <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
              Union of Municipalities
            </Typography>
          </Box>

          {isMobile ? (
            <>
              <IconButton
                edge="start"
                color="inherit"
                aria-label="menu"
                onClick={handleMenu}
                sx={{ ml: 'auto' }}
              >
                <MenuIcon />
              </IconButton>
              <Menu
                anchorEl={anchorEl}
                open={Boolean(anchorEl)}
                onClose={handleClose}
                PaperProps={{
                  sx: {
                    mt: 1.5,
                    minWidth: 200,
                  },
                }}
              >
                {menuItems.map((item) => (
                  <MenuItem
                    key={item.text}
                    component={RouterLink}
                    to={item.path}
                    onClick={handleClose}
                  >
                    {item.text}
                  </MenuItem>
                ))}
                <MenuItem
                  component={RouterLink}
                  to="/signin"
                  onClick={handleClose}
                >
                  Sign In
                </MenuItem>
              </Menu>
            </>
          ) : (
            <Stack
              direction="row"
              spacing={2}
              sx={{ ml: 'auto', alignItems: 'center' }}
            >
              {menuItems.map((item) => (
                <React.Fragment key={item.text}>
                  {item.subItems ? (
                    <>
                      <Button
                        onClick={(e) => handleMenuOpen(e, item.text)}
                        sx={{
                          color: 'primary.main',
                          '&:hover': {
                            backgroundColor: 'rgba(0, 51, 102, 0.04)',
                          },
                        }}
                      >
                        {item.text}
                      </Button>
                      <Menu
                        anchorEl={anchorEl}
                        open={Boolean(anchorEl) && activeMenu === item.text}
                        onClose={handleClose}
                        PaperProps={{
                          sx: {
                            mt: 1.5,
                            minWidth: 200,
                          },
                        }}
                      >
                        {item.subItems.map((subItem) => (
                          <MenuItem
                            key={subItem.text}
                            component={RouterLink}
                            to={subItem.path}
                            onClick={handleClose}
                          >
                            {subItem.text}
                          </MenuItem>
                        ))}
                      </Menu>
                    </>
                  ) : (
                    <Button
                      component={RouterLink}
                      to={item.path}
                      sx={{
                        color: 'primary.main',
                        '&:hover': {
                          backgroundColor: 'rgba(0, 51, 102, 0.04)',
                        },
                      }}
                    >
                      {item.text}
                    </Button>
                  )}
                </React.Fragment>
              ))}
              <IconButton
                color="inherit"
                onClick={handleLangMenu}
                sx={{ ml: 1 }}
              >
                <LanguageIcon />
              </IconButton>
              <Menu
                anchorEl={langAnchorEl}
                open={Boolean(langAnchorEl)}
                onClose={handleLangClose}
                PaperProps={{
                  sx: {
                    mt: 1.5,
                  },
                }}
              >
                <MenuItem onClick={handleLangClose}>English</MenuItem>
                <MenuItem onClick={handleLangClose}>العربية</MenuItem>
              </Menu>
              <Box sx={{ display: { xs: 'none', md: 'flex' }, ml: 'auto' }}>
                {isAuthenticated ? (
                  <SignInButton
                    variant="outlined"
                    onClick={handleSignOut}
                  >
                    Sign Out
                  </SignInButton>
                ) : (
                  <SignInButton
                    variant="outlined"
                    onClick={() => navigate('/signin')}
                  >
                    Sign In
                  </SignInButton>
                )}
              </Box>
            </Stack>
          )}
        </Toolbar>
      </Container>
    </StyledAppBar>
  );
};

export default Header; 