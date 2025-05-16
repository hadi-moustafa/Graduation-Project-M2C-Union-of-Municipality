import React, { useState, useEffect } from 'react';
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
  CircularProgress,
  Alert,
} from '@mui/material';
import { styled } from '@mui/material/styles';
import {
  Send as SendIcon,
  AttachFile as AttachFileIcon,
  EmojiEmotions as EmojiIcon,
  ArrowBack as ArrowBackIcon,
  MoreVert as MoreVertIcon,
} from '@mui/icons-material';

interface Municipality {
  _id: string;
  name: string;
  region: string;
}

interface Message {
  id: number;
  sender: string;
  content: string;
  timestamp: string;
  type: 'sent' | 'received';
}

interface Messages {
  [key: string]: Message[];
}

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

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

const NotificationCenter = () => {
  const [municipalities, setMunicipalities] = useState<Municipality[]>([]);
  const [selectedMunicipality, setSelectedMunicipality] = useState<string | null>(null);
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState<Messages>({});
  const [showChat, setShowChat] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchMunicipalities();
  }, []);

  const fetchMunicipalities = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await fetch(`${API_BASE_URL}/municipalities`);
      if (!response.ok) {
        throw new Error('Failed to fetch municipalities');
      }
      const data = await response.json();
      setMunicipalities(data);
      // Initialize empty messages for each municipality
      const initialMessages: Messages = {};
      data.forEach((municipality: Municipality) => {
        initialMessages[municipality._id] = [];
      });
      setMessages(initialMessages);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred while fetching municipalities');
    } finally {
      setLoading(false);
    }
  };

  const handleSelectMunicipality = (municipalityId: string) => {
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
    ? municipalities.find(m => m._id === selectedMunicipality)
    : null;

  if (loading && municipalities.length === 0) {
    return (
      <Container maxWidth="lg" sx={{ mt: 4, mb: 4, display: 'flex', justifyContent: 'center' }}>
        <CircularProgress />
      </Container>
    );
  }

  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      <Typography variant="h4" gutterBottom>
        Notification Center
      </Typography>

      {error && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {error}
        </Alert>
      )}

      <Grid container spacing={3}>
        <Grid item xs={12} md={showChat ? 3 : 12}>
          <Paper sx={{ p: 2, height: 'calc(100vh - 200px)' }}>
            <Typography variant="h6" gutterBottom>
              Select Municipality to Chat
            </Typography>
            <List sx={{ maxHeight: 'calc(100% - 60px)', overflow: 'auto' }}>
              {municipalities.map((municipality) => (
                <MunicipalityItem
                  key={municipality._id}
                  onClick={() => handleSelectMunicipality(municipality._id)}
                  className={selectedMunicipality === municipality._id ? 'selected' : ''}
                >
                  <ListItemAvatar>
                    <Avatar>{municipality.name.charAt(0)}</Avatar>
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

        {showChat && selectedMunicipalityData && (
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
                    {selectedMunicipalityData.name.charAt(0)}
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
                {selectedMunicipality && messages[selectedMunicipality] ? (
                  messages[selectedMunicipality].map((msg: Message) => (
                    <MessageItem key={msg.id} className={msg.type}>
                      <MessageBubble className={msg.type}>
                        <Typography variant="body1">{msg.content}</Typography>
                        <Typography variant="caption" sx={{ opacity: 0.7 }}>
                          {msg.timestamp}
                        </Typography>
                      </MessageBubble>
                    </MessageItem>
                  ))
                ) : (
                  <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100%' }}>
                    <Typography variant="body1" color="text.secondary">
                      No messages yet
                    </Typography>
                  </Box>
                )}
              </MessageList>

              <InputContainer>
                <TextField
                  fullWidth
                  multiline
                  maxRows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="Type a message..."
                  variant="outlined"
                  InputProps={{
                    endAdornment: (
                      <IconButton
                        color="primary"
                        onClick={handleSendMessage}
                        disabled={!message.trim()}
                      >
                        <SendIcon />
                      </IconButton>
                    ),
                  }}
                />
              </InputContainer>
            </ChatContainer>
          </Grid>
        )}
      </Grid>
    </Container>
  );
};

export default NotificationCenter; 