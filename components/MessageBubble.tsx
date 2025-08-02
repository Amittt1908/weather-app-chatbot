import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { User, Bot } from 'lucide-react-native';
import { useTheme } from '@/contexts/ThemeContext';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
  isStreaming?: boolean;
}

interface MessageBubbleProps {
  message: Message;
}

export function MessageBubble({ message }: MessageBubbleProps) {
  const { colors } = useTheme();
  const isUser = message.role === 'user';
  const formatTime = (date: Date) => {
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <View style={[styles.container, isUser ? styles.userContainer : styles.assistantContainer]}>
      <View style={[styles.messageRow, isUser && styles.userMessageRow]}>
        {!isUser && (
          <View style={styles.avatarContainer}>
            <LinearGradient
              colors={[colors.primaryLight, colors.primary]}
              style={styles.avatar}>
              <Bot size={16} color="#FFFFFF" strokeWidth={2} />
            </LinearGradient>
          </View>
        )}
        
        <View style={[styles.bubble, isUser ? styles.userBubble : styles.assistantBubble]}>
          {isUser ? (
            <View style={[styles.userBubbleInner, { backgroundColor: colors.primary }]}>
              <Text style={[styles.userText, { color: colors.textInverse }]}>{message.content}</Text>
            </View>
          ) : (
            <View style={[styles.assistantBubbleInner, { backgroundColor: colors.surface }]}>
              <Text style={[styles.assistantText, { color: colors.text }]}>{message.content}</Text>
            </View>
          )}
          
          <View style={[styles.timestampContainer, isUser && styles.userTimestampContainer]}>
            <Text style={[
              styles.timestamp, 
              { color: colors.textTertiary },
              isUser && { color: colors.primary + '80' }
            ]}>
              {formatTime(message.timestamp)}
            </Text>
          </View>
        </View>

        {isUser && (
          <View style={styles.avatarContainer}>
            <View style={[styles.userAvatar, { backgroundColor: colors.primary + '20', borderColor: colors.primary + '40' }]}>
              <User size={16} color={colors.primary} strokeWidth={2} />
            </View>
          </View>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginVertical: 6,
  },
  userContainer: {
    alignItems: 'flex-end',
  },
  assistantContainer: {
    alignItems: 'flex-start',
  },
  messageRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    maxWidth: '88%',
  },
  userMessageRow: {
    flexDirection: 'row-reverse',
  },
  avatarContainer: {
    marginHorizontal: 10,
  },
  avatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 3,
  },
  userAvatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
  },
  bubble: {
    borderRadius: 24,
    paddingHorizontal: 18,
    paddingVertical: 14,
    maxWidth: '100%',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 2,
  },
  userBubble: {
    backgroundColor: 'transparent',
  },
  assistantBubble: {
    borderWidth: 1,
    borderColor: 'rgba(0, 0, 0, 0.08)',
  },
  userBubbleInner: {
    borderRadius: 20,
    paddingHorizontal: 18,
    paddingVertical: 14,
  },
  assistantBubbleInner: {
    paddingHorizontal: 0,
    paddingVertical: 0,
  },
  userText: {
    fontSize: 17,
    lineHeight: 24,
    fontWeight: '500',
  },
  assistantText: {
    fontSize: 17,
    lineHeight: 24,
    fontWeight: '400',
  },
  timestampContainer: {
    marginTop: 6,
    alignItems: 'flex-start',
  },
  userTimestampContainer: {
    alignItems: 'flex-end',
  },
  timestamp: {
    fontSize: 12,
    fontWeight: '600',
  },
});