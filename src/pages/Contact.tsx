import React from 'react';
import {
  Container,
  Typography,
  Grid,
  Card,
  CardContent,
  List,
  ListItem,
  ListItemText,
  Divider,
} from '@mui/material';

const municipalities = [
  {
    name: 'Beirut',
    email: 'info@beirut.gov.lb',
    fax: '+961-1-123456',
    phone: '+961-1-654321',
    governorPhone: '+961-3-111111',
  },
  {
    name: 'Tripoli',
    email: 'contact@tripoli.gov.lb',
    fax: '+961-6-123456',
    phone: '+961-6-654321',
    governorPhone: '+961-3-222222',
  },
  {
    name: 'Sidon',
    email: 'info@sidon.gov.lb',
    fax: '+961-7-123456',
    phone: '+961-7-654321',
    governorPhone: '+961-3-333333',
  },
  {
    name: 'Tyre',
    email: 'contact@tyre.gov.lb',
    fax: '+961-8-123456',
    phone: '+961-8-654321',
    governorPhone: '+961-3-444444',
  },
];

const Contact: React.FC = () => {
  return (
    <Container maxWidth="md" sx={{ mt: 4, mb: 4 }}>
      <Typography variant="h4" gutterBottom>
        Contact Information
      </Typography>
      <Grid container spacing={3}>
        {municipalities.map((m) => (
          <Grid item xs={12} md={6} key={m.name}>
            <Card>
              <CardContent>
                <Typography variant="h6" gutterBottom>{m.name}</Typography>
                <List>
                  <ListItem>
                    <ListItemText primary="Email" secondary={m.email} />
                  </ListItem>
                  <Divider />
                  <ListItem>
                    <ListItemText primary="Fax" secondary={m.fax} />
                  </ListItem>
                  <Divider />
                  <ListItem>
                    <ListItemText primary="Phone Number" secondary={m.phone} />
                  </ListItem>
                  <Divider />
                  <ListItem>
                    <ListItemText primary="Governor's Phone" secondary={m.governorPhone} />
                  </ListItem>
                </List>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Container>
  );
};

export default Contact; 