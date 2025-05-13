import { useState } from 'react';
import {
  Container,
  Paper,
  Typography,
  Box,
  TextField,
  Button,
  List,
  ListItem,
  ListItemText,
  ListItemAvatar,
  Avatar,
  Grid,
  Chip,
  IconButton,
  Divider,
} from '@mui/material';
import { styled } from '@mui/material/styles';
import {
  Send as SendIcon,
  AttachFile as AttachFileIcon,
  EmojiEmotions as EmojiIcon,
  ArrowBack as ArrowBackIcon,
  MoreVert as MoreVertIcon,
} from '@mui/icons-material';

// Define types for messages
interface Message {
  id: number;
  sender: string;
  content: string;
  timestamp: string;
  type: 'sent' | 'received';
}

type Messages = {
  [key: number]: Message[];
};

const ChatContainer = styled(Paper)(({ theme }) => ({
  height: 'calc(100vh - 200px)',
  display: 'flex',
  flexDirection: 'column',
  borderRadius: theme.spacing(2),
  boxShadow: '0px 4px 20px rgba(0, 0, 0, 0.1)',
}));

const MessageList = styled(List)(({ theme }) => ({
  flex: 1,
  overflow: 'auto',
  padding: theme.spacing(2),
  backgroundColor: theme.palette.background.default,
}));

const MessageItem = styled(ListItem)(({ theme }) => ({
  marginBottom: theme.spacing(1),
  '&.sent': {
    justifyContent: 'flex-end',
  },
  '&.received': {
    justifyContent: 'flex-start',
  },
}));

const MessageBubble = styled(Paper)(({ theme }) => ({
  padding: theme.spacing(1.5),
  maxWidth: '70%',
  '&.sent': {
    backgroundColor: theme.palette.primary.main,
    color: 'white',
  },
  '&.received': {
    backgroundColor: theme.palette.grey[100],
  },
}));

const InputContainer = styled(Box)(({ theme }) => ({
  padding: theme.spacing(2),
  backgroundColor: 'white',
  borderTop: `1px solid ${theme.palette.divider}`,
}));

const ChatHeader = styled(Box)(({ theme }) => ({
  padding: theme.spacing(2),
  backgroundColor: '#000000',
  color: 'white',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  borderTopLeftRadius: theme.spacing(2),
  borderTopRightRadius: theme.spacing(2),
}));

const HeaderInfo = styled(Box)(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  gap: theme.spacing(2),
}));

const MunicipalityItem = styled(ListItem)(({ theme }) => ({
  border: '1px solid',
  borderColor: 'divider',
  borderRadius: theme.spacing(1),
  marginBottom: theme.spacing(1),
  cursor: 'pointer',
  transition: 'all 0.2s ease-in-out',
  '&:hover': {
    backgroundColor: theme.palette.action.hover,
  },
  '&.selected': {
    backgroundColor: theme.palette.primary.light,
    borderColor: theme.palette.primary.main,
  },
}));

// Mock data for municipalities
const municipalities = [
  { id: 1, name: 'Beirut Municipality', avatar: 'B', region: 'Beirut' },
  { id: 2, name: 'Tripoli Municipality', avatar: 'T', region: 'North' },
  { id: 3, name: 'Sidon Municipality', avatar: 'S', region: 'South' },
  { id: 4, name: 'Tyre Municipality', avatar: 'T', region: 'South' },
  { id: 5, name: 'Jounieh Municipality', avatar: 'J', region: 'Mount Lebanon' },
  { id: 6, name: 'Zahle Municipality', avatar: 'Z', region: 'Bekaa' },
];

// Mock data for messages
const initialMessages: Messages = {
  1: [
    {
      id: 1,
      sender: 'Beirut Municipality',
      content: 'Hello, we need to coordinate on the upcoming project.',
      timestamp: '10:30 AM',
      type: 'received',
    },
    {
      id: 2,
      sender: 'You',
      content: 'Sure, what do you need?',
      timestamp: '10:31 AM',
      type: 'sent',
    },
  ],
  2: [
    {
      id: 1,
      sender: 'Tripoli Municipality',
      content: 'Good morning! How can we assist you today?',
      timestamp: '09:15 AM',
      type: 'received',
    },
  ],
  3: [],
  4: [],
  5: [],
  6: [],
};

const NotificationCenter = () => {
  const [selectedMunicipality, setSelectedMunicipality] = useState<number | null>(null);
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState<Messages>(initialMessages);
  const [showChat, setShowChat] = useState(false);

  const handleSelectMunicipality = (municipalityId: number) => {
    setSelectedMunicipality(municipalityId);
    setShowChat(true);
  };

  const handleBack = () => {
    setShowChat(false);
    setSelectedMunicipality(null);
  };

  const handleSendMessage = () => {
    if (message.trim() && selectedMunicipality !== null) {
      const newMessage: Message = {
        id: messages[selectedMunicipality].length + 1,
        sender: 'You',
        content: message,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        type: 'sent',
      };
      
      setMessages(prev => ({
        ...prev,
        [selectedMunicipality]: [...prev[selectedMunicipality], newMessage]
      }));
      
      setMessage('');
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const selectedMunicipalityData = selectedMunicipality 
    ? municipalities.find(m => m.id === selectedMunicipality)
    : null;

  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      <Typography variant="h4" gutterBottom>
        Notification Center
      </Typography>

      <Grid container spacing={3}>
        <Grid item xs={12} md={showChat ? 3 : 12}>
          <Paper sx={{ p: 2, height: 'calc(100vh - 200px)' }}>
            <Typography variant="h6" gutterBottom>
              Select Municipality to Chat
            </Typography>
            <List sx={{ maxHeight: 'calc(100% - 60px)', overflow: 'auto' }}>
              {municipalities.map((municipality) => (
                <MunicipalityItem
                  key={municipality.id}
                  onClick={() => handleSelectMunicipality(municipality.id)}
                  className={selectedMunicipality === municipality.id ? 'selected' : ''}
                >
                  <ListItemAvatar>
                    <Avatar>{municipality.avatar}</Avatar>
                  </ListItemAvatar>
                  <ListItemText
                    primary={municipality.name}
                    secondary={
                      <Chip
                        label={municipality.region}
                        size="small"
                        sx={{ mt: 0.5 }}
                      />
                    }
                  />
                </MunicipalityItem>
              ))}
            </List>
          </Paper>
        </Grid>

        {showChat && selectedMunicipalityData && selectedMunicipality !== null && (
          <Grid item xs={12} md={9}>
            <ChatContainer>
              <ChatHeader>
                <HeaderInfo>
                  <IconButton 
                    onClick={handleBack}
                    sx={{ color: 'white' }}
                  >
                    <ArrowBackIcon />
                  </IconButton>
                  <Avatar sx={{ bgcolor: 'white', color: 'black' }}>
                    {selectedMunicipalityData.avatar}
                  </Avatar>
                  <Box>
                    <Typography variant="h6" sx={{ color: 'white' }}>
                      {selectedMunicipalityData.name}
                    </Typography>
                    <Typography variant="caption" sx={{ color: 'rgba(255, 255, 255, 0.8)' }}>
                      {selectedMunicipalityData.region}
                    </Typography>
                  </Box>
                </HeaderInfo>
                <IconButton sx={{ color: 'white' }}>
                  <MoreVertIcon />
                </IconButton>
              </ChatHeader>

              <MessageList>
                {messages[selectedMunicipality].map((msg: Message) => (
                  <MessageItem key={msg.id} className={msg.type}>
                    <MessageBubble className={msg.type}>
                      <Typography variant="body1">{msg.content}</Typography>
                      <Typography variant="caption" sx={{ opacity: 0.7 }}>
                        {msg.timestamp}
                      </Typography>
                    </MessageBubble>
                  </MessageItem>
                ))}
              </MessageList>

              <InputContainer>
                <Grid container spacing={2} alignItems="center">
                  <Grid item>
                    <IconButton>
                      <AttachFileIcon />
                    </IconButton>
                  </Grid>
                  <Grid item>
                    <IconButton>
                      <EmojiIcon />
                    </IconButton>
                  </Grid>
                  <Grid item xs>
                    <TextField
                      fullWidth
                      multiline
                      maxRows={4}
                      placeholder="Type your message..."
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      onKeyPress={handleKeyPress}
                      variant="outlined"
                      size="small"
                    />
                  </Grid>
                  <Grid item>
                    <Button
                      variant="contained"
                      color="primary"
                      endIcon={<SendIcon />}
                      onClick={handleSendMessage}
                      disabled={!message.trim()}
                    >
                      Send
                    </Button>
                  </Grid>
                </Grid>
              </InputContainer>
            </ChatContainer>
          </Grid>
        )}
      </Grid>
    </Container>
  );
};

export default NotificationCenter; 