import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { SafeAreaView } from 'react-native-safe-area-context';
import { User, CreditCard as Edit3, Save, MapPin, Bell, Palette } from 'lucide-react-native';
import { useTheme } from '@/contexts/ThemeContext';

export default function ProfileScreen() {
  const { colors, isDark } = useTheme();
  const [isEditing, setIsEditing] = useState(false);
  const [profile, setProfile] = useState({
    name: 'Student Name',
    rollNumber: 'STUDENT_2024_001',
    email: 'student@college.edu',
    defaultLocation: 'Your City',
  });
  const [tempProfile, setTempProfile] = useState(profile);

  const handleSave = () => {
    setProfile(tempProfile);
    setIsEditing(false);
    Alert.alert('Success', 'Profile updated successfully!');
  };

  const handleCancel = () => {
    setTempProfile(profile);
    setIsEditing(false);
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <LinearGradient
        colors={isDark ? [colors.backgroundSecondary, colors.backgroundTertiary, colors.background] : ['#6366F1', '#4F46E5', '#4338CA']}
        style={styles.container}>
        
        <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
          {/* Header */}
          <View style={styles.header}>
            <View style={styles.avatarContainer}>
              <LinearGradient
                colors={isDark ? [colors.surface, colors.surfaceSecondary] : ['#FFFFFF', '#F8FAFC']}
                style={styles.avatar}>
                <User size={40} color={colors.primary} strokeWidth={2} />
              </LinearGradient>
            </View>
            <Text style={[styles.title, { color: isDark ? colors.text : '#FFFFFF' }]}>Profile</Text>
            <Text style={[styles.subtitle, { color: isDark ? colors.textSecondary : 'rgba(255, 255, 255, 0.8)' }]}>Manage your account settings</Text>
          </View>

          {/* Profile Card */}
          <View style={[styles.profileCard, { backgroundColor: colors.surface }]}>
            <View style={styles.cardHeader}>
              <Text style={[styles.cardTitle, { color: colors.text }]}>Personal Information</Text>
              <TouchableOpacity
                style={[styles.editButton, { backgroundColor: colors.surfaceSecondary }]}
                onPress={isEditing ? handleSave : () => setIsEditing(true)}>
                {isEditing ? (
                  <Save size={20} color={colors.success} strokeWidth={2} />
                ) : (
                  <Edit3 size={20} color={colors.textSecondary} strokeWidth={2} />
                )}
              </TouchableOpacity>
            </View>

            <View style={styles.fieldContainer}>
              <Text style={[styles.fieldLabel, { color: colors.textSecondary }]}>Full Name</Text>
              {isEditing ? (
                <TextInput
                  style={[styles.textInput, { backgroundColor: colors.background, borderColor: colors.border, color: colors.text }]}
                  value={tempProfile.name}
                  onChangeText={(text) => setTempProfile({...tempProfile, name: text})}
                  placeholder="Enter your name"
                  placeholderTextColor={colors.textTertiary}
                />
              ) : (
                <Text style={[styles.fieldValue, { backgroundColor: colors.backgroundTertiary, color: colors.text }]}>{profile.name}</Text>
              )}
            </View>

            <View style={styles.fieldContainer}>
              <Text style={[styles.fieldLabel, { color: colors.textSecondary }]}>Roll Number</Text>
              {isEditing ? (
                <TextInput
                  style={[styles.textInput, { backgroundColor: colors.background, borderColor: colors.border, color: colors.text }]}
                  value={tempProfile.rollNumber}
                  onChangeText={(text) => setTempProfile({...tempProfile, rollNumber: text})}
                  placeholder="Enter your roll number"
                  placeholderTextColor={colors.textTertiary}
                />
              ) : (
                <Text style={[styles.fieldValue, { backgroundColor: colors.backgroundTertiary, color: colors.text }]}>{profile.rollNumber}</Text>
              )}
            </View>

            <View style={styles.fieldContainer}>
              <Text style={[styles.fieldLabel, { color: colors.textSecondary }]}>Email Address</Text>
              {isEditing ? (
                <TextInput
                  style={[styles.textInput, { backgroundColor: colors.background, borderColor: colors.border, color: colors.text }]}
                  value={tempProfile.email}
                  onChangeText={(text) => setTempProfile({...tempProfile, email: text})}
                  placeholder="Enter your email"
                  placeholderTextColor={colors.textTertiary}
                  keyboardType="email-address"
                />
              ) : (
                <Text style={[styles.fieldValue, { backgroundColor: colors.backgroundTertiary, color: colors.text }]}>{profile.email}</Text>
              )}
            </View>

            <View style={styles.fieldContainer}>
              <Text style={[styles.fieldLabel, { color: colors.textSecondary }]}>Default Location</Text>
              {isEditing ? (
                <TextInput
                  style={[styles.textInput, { backgroundColor: colors.background, borderColor: colors.border, color: colors.text }]}
                  value={tempProfile.defaultLocation}
                  onChangeText={(text) => setTempProfile({...tempProfile, defaultLocation: text})}
                  placeholder="Enter your city"
                  placeholderTextColor={colors.textTertiary}
                />
              ) : (
                <Text style={[styles.fieldValue, { backgroundColor: colors.backgroundTertiary, color: colors.text }]}>{profile.defaultLocation}</Text>
              )}
            </View>

            {isEditing && (
              <View style={styles.buttonContainer}>
                <TouchableOpacity style={[styles.cancelButton, { backgroundColor: colors.backgroundTertiary }]} onPress={handleCancel}>
                  <Text style={[styles.cancelButtonText, { color: colors.textSecondary }]}>Cancel</Text>
                </TouchableOpacity>
                <TouchableOpacity style={[styles.saveButton, { backgroundColor: colors.success }]} onPress={handleSave}>
                  <Text style={[styles.saveButtonText, { color: colors.textInverse }]}>Save Changes</Text>
                </TouchableOpacity>
              </View>
            )}
          </View>

          {/* Settings Options */}
          <View style={[styles.settingsCard, { backgroundColor: colors.surface }]}>
            <Text style={[styles.cardTitle, { color: colors.text }]}>Preferences</Text>
            
            <TouchableOpacity style={[styles.settingItem, { borderBottomColor: colors.borderLight }]}>
              <View style={styles.settingIcon}>
                <Bell size={20} color="#F59E0B" strokeWidth={2} />
              </View>
              <View style={styles.settingText}>
                <Text style={[styles.settingTitle, { color: colors.text }]}>Notifications</Text>
                <Text style={[styles.settingSubtitle, { color: colors.textSecondary }]}>Weather alerts and updates</Text>
              </View>
            </TouchableOpacity>

            <TouchableOpacity style={[styles.settingItem, { borderBottomColor: colors.borderLight }]}>
              <View style={styles.settingIcon}>
                <MapPin size={20} color="#EF4444" strokeWidth={2} />
              </View>
              <View style={styles.settingText}>
                <Text style={[styles.settingTitle, { color: colors.text }]}>Location Services</Text>
                <Text style={[styles.settingSubtitle, { color: colors.textSecondary }]}>Enable location-based weather</Text>
              </View>
            </TouchableOpacity>

            <TouchableOpacity style={[styles.settingItem, { borderBottomColor: colors.borderLight }]}>
              <View style={styles.settingIcon}>
                <Palette size={20} color="#8B5CF6" strokeWidth={2} />
              </View>
              <View style={styles.settingText}>
                <Text style={[styles.settingTitle, { color: colors.text }]}>Theme</Text>
                <Text style={[styles.settingSubtitle, { color: colors.textSecondary }]}>Customize app appearance</Text>
              </View>
            </TouchableOpacity>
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
  avatarContainer: {
    marginBottom: 20,
  },
  avatar: {
    width: 88,
    height: 88,
    borderRadius: 44,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 6,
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
  profileCard: {
    borderRadius: 24,
    padding: 28,
    marginBottom: 28,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.12,
    shadowRadius: 8,
    elevation: 6,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 28,
  },
  cardTitle: {
    fontSize: 22,
    fontWeight: '700',
    letterSpacing: -0.3,
  },
  editButton: {
    padding: 12,
    borderRadius: 12,
  },
  fieldContainer: {
    marginBottom: 24,
  },
  fieldLabel: {
    fontSize: 15,
    fontWeight: '600',
    marginBottom: 10,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  fieldValue: {
    fontSize: 17,
    paddingVertical: 16,
    paddingHorizontal: 20,
    borderRadius: 16,
    fontWeight: '500',
  },
  textInput: {
    fontSize: 17,
    paddingVertical: 16,
    paddingHorizontal: 20,
    borderRadius: 16,
    borderWidth: 1,
    fontWeight: '500',
  },
  buttonContainer: {
    flexDirection: 'row',
    gap: 16,
    marginTop: 28,
  },
  cancelButton: {
    flex: 1,
    borderRadius: 16,
    paddingVertical: 16,
    alignItems: 'center',
  },
  cancelButtonText: {
    fontSize: 17,
    fontWeight: '600',
  },
  saveButton: {
    flex: 1,
    borderRadius: 16,
    paddingVertical: 16,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 6,
    elevation: 4,
  },
  saveButtonText: {
    fontSize: 17,
    fontWeight: '600',
  },
  settingsCard: {
    borderRadius: 24,
    padding: 28,
    marginBottom: 40,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.12,
    shadowRadius: 8,
    elevation: 6,
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 18,
    borderBottomWidth: 1,
  },
  settingIcon: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#F3F4F6',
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
});