import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Switch,
  Alert,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Bell, MapPin, Palette, Shield, CircleHelp as HelpCircle, Info, Trash2, Download, Moon, Volume2 } from 'lucide-react-native';
import { useTheme } from '@/contexts/ThemeContext';

export default function SettingsScreen() {
  const { isDark, toggleTheme, colors } = useTheme();
  const [notifications, setNotifications] = useState(true);
  const [locationServices, setLocationServices] = useState(true);
  const [soundEffects, setSoundEffects] = useState(true);

  const handleDataExport = () => {
    Alert.alert(
      'Export Data',
      'Export your chat history and preferences?',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Export', onPress: () => Alert.alert('Success', 'Data exported successfully!') },
      ]
    );
  };

  const handleClearData = () => {
    Alert.alert(
      'Clear All Data',
      'This will permanently delete all your chat history and settings. This action cannot be undone.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Clear',
          style: 'destructive',
          onPress: () => Alert.alert('Success', 'All data cleared successfully!'),
        },
      ]
    );
  };

  const SettingItem = ({ 
    icon: Icon, 
    title, 
    subtitle, 
    onPress, 
    rightElement,
    iconColor = '#6B7280' 
  }: any) => (
    <TouchableOpacity style={[styles.settingItem, { borderBottomColor: colors.borderLight }]} onPress={onPress}>
      <View style={[styles.settingIcon, { backgroundColor: iconColor + '20' }]}>
        <Icon size={20} color={iconColor} strokeWidth={2} />
      </View>
      <View style={styles.settingText}>
        <Text style={[styles.settingTitle, { color: colors.text }]}>{title}</Text>
        <Text style={[styles.settingSubtitle, { color: colors.textSecondary }]}>{subtitle}</Text>
      </View>
      {rightElement}
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <LinearGradient
        colors={isDark ? [colors.backgroundSecondary, colors.backgroundTertiary, colors.background] : ['#7C3AED', '#6D28D9', '#5B21B6']}
        style={styles.container}>
        
        <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
          {/* Header */}
          <View style={styles.header}>
            <Text style={[styles.title, { color: isDark ? colors.text : '#FFFFFF' }]}>Settings</Text>
            <Text style={[styles.subtitle, { color: isDark ? colors.textSecondary : 'rgba(255, 255, 255, 0.8)' }]}>Customize your weather experience</Text>
          </View>

          {/* Preferences Card */}
          <View style={[styles.card, { backgroundColor: colors.surface }]}>
            <Text style={[styles.cardTitle, { color: colors.text }]}>Preferences</Text>
            
            <SettingItem
              icon={Bell}
              title="Push Notifications"
              subtitle="Get weather alerts and updates"
              iconColor="#F59E0B"
              rightElement={
                <Switch
                  value={notifications}
                  onValueChange={setNotifications}
                  trackColor={{ false: colors.border, true: colors.primary + '60' }}
                  thumbColor={notifications ? colors.primary : colors.textTertiary}
                />
              }
            />

            <SettingItem
              icon={MapPin}
              title="Location Services"
              subtitle="Auto-detect your location for weather"
              iconColor="#EF4444"
              rightElement={
                <Switch
                  value={locationServices}
                  onValueChange={setLocationServices}
                  trackColor={{ false: colors.border, true: colors.primary + '60' }}
                  thumbColor={locationServices ? colors.primary : colors.textTertiary}
                />
              }
            />

            <SettingItem
              icon={Moon}
              title="Dark Mode"
              subtitle="Switch to dark theme"
              iconColor="#6366F1"
              rightElement={
                <Switch
                  value={isDark}
                  onValueChange={toggleTheme}
                  trackColor={{ false: colors.border, true: colors.primary + '60' }}
                  thumbColor={isDark ? colors.primary : colors.textTertiary}
                />
              }
            />

            <SettingItem
              icon={Volume2}
              title="Sound Effects"
              subtitle="Enable notification sounds"
              iconColor="#14B8A6"
              rightElement={
                <Switch
                  value={soundEffects}
                  onValueChange={setSoundEffects}
                  trackColor={{ false: colors.border, true: colors.primary + '60' }}
                  thumbColor={soundEffects ? colors.primary : colors.textTertiary}
                />
              }
            />
          </View>

          {/* Data Management Card */}
          <View style={[styles.card, { backgroundColor: colors.surface }]}>
            <Text style={[styles.cardTitle, { color: colors.text }]}>Data Management</Text>
            
            <SettingItem
              icon={Download}
              title="Export Data"
              subtitle="Download your chat history"
              iconColor="#059669"
              onPress={handleDataExport}
            />

            <SettingItem
              icon={Trash2}
              title="Clear All Data"
              subtitle="Delete chat history and settings"
              iconColor="#DC2626"
              onPress={handleClearData}
            />
          </View>

          {/* Support Card */}
          <View style={[styles.card, { backgroundColor: colors.surface }]}>
            <Text style={[styles.cardTitle, { color: colors.text }]}>Support & Information</Text>
            
            <SettingItem
              icon={HelpCircle}
              title="Help & FAQ"
              subtitle="Get help with using the app"
              iconColor="#3B82F6"
              onPress={() => Alert.alert('Help', 'Help documentation coming soon!')}
            />

            <SettingItem
              icon={Shield}
              title="Privacy Policy"
              subtitle="How we protect your data"
              iconColor="#10B981"
              onPress={() => Alert.alert('Privacy', 'Privacy policy coming soon!')}
            />

            <SettingItem
              icon={Info}
              title="About"
              subtitle="App version and information"
              iconColor="#8B5CF6"
              onPress={() => Alert.alert('About', 'Weather Chat App v1.0.0\nBuilt for weather enthusiasts')}
            />
          </View>

          <View style={styles.footer}>
            <Text style={[styles.footerText, { color: isDark ? colors.text : 'rgba(255, 255, 255, 0.9)' }]}>Weather Chat App</Text>
            <Text style={[styles.versionText, { color: isDark ? colors.textSecondary : 'rgba(255, 255, 255, 0.7)' }]}>Version 1.0.0</Text>
          </View>
        </ScrollView>
      </LinearGradient>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
  },
  header: {
    alignItems: 'center',
    paddingVertical: 40,
  },
  title: {
    fontSize: 32,
    fontWeight: '800',
    marginBottom: 12,
    letterSpacing: -0.5,
  },
  subtitle: {
    fontSize: 17,
    textAlign: 'center',
    fontWeight: '500',
  },
  card: {
    borderRadius: 24,
    padding: 24,
    marginBottom: 28,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.12,
    shadowRadius: 8,
    elevation: 6,
  },
  cardTitle: {
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 20,
    letterSpacing: -0.3,
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 16,
    borderBottomWidth: 1,
  },
  settingIcon: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 18,
  },
  settingText: {
    flex: 1,
  },
  settingTitle: {
    fontSize: 17,
    fontWeight: '600',
    marginBottom: 4,
    letterSpacing: -0.2,
  },
  settingSubtitle: {
    fontSize: 15,
    fontWeight: '400',
    lineHeight: 20,
  },
  footer: {
    alignItems: 'center',
    paddingVertical: 40,
  },
  footerText: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 6,
    letterSpacing: -0.2,
  },
  versionText: {
    fontSize: 15,
    fontWeight: '500',
  },
});