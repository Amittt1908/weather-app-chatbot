import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  ActivityIndicator,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Search, MapPin, Thermometer, Droplets, Wind, Eye } from 'lucide-react-native';
import { useTheme } from '@/contexts/ThemeContext';

export default function WeatherScreen() {
  const { colors, isDark } = useTheme();
  const [city, setCity] = useState('');
  const [loading, setLoading] = useState(false);
  const [weatherData, setWeatherData] = useState<any>(null);

  const searchWeather = async () => {
    if (!city.trim()) return;
    
    setLoading(true);
    // Simulate API call - in real app, integrate with weather API
    setTimeout(() => {
      setWeatherData({
        city: city,
        temperature: 22,
        condition: 'Partly Cloudy',
        humidity: 65,
        windSpeed: 15,
        visibility: 10,
        description: 'A pleasant day with partly cloudy skies',
      });
      setLoading(false);
    }, 1500);
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <LinearGradient
        colors={isDark ? [colors.backgroundSecondary, colors.backgroundTertiary, colors.background] : ['#7C3AED', '#6D28D9', '#5B21B6']}
        style={styles.container}>
        
        <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
          {/* Header */}
          <View style={styles.header}>
            <Text style={[styles.title, { color: isDark ? colors.text : '#FFFFFF' }]}>Weather Forecast</Text>
            <Text style={[styles.subtitle, { color: isDark ? colors.textSecondary : 'rgba(255, 255, 255, 0.8)' }]}>Get current weather conditions</Text>
          </View>

          {/* Search */}
          <View style={styles.searchContainer}>
            <View style={[styles.searchInputContainer, { backgroundColor: colors.surface }]}>
              <MapPin size={20} color={colors.textSecondary} strokeWidth={2} />
              <TextInput
                style={[styles.searchInput, { color: colors.text }]}
                value={city}
                onChangeText={setCity}
                placeholder="Enter city name..."
                placeholderTextColor={colors.textTertiary}
                onSubmitEditing={searchWeather}
              />
            </View>
            <TouchableOpacity
              style={[
                styles.searchButton, 
                { backgroundColor: colors.primary + '40' },
                !city.trim() && { opacity: 0.5 }
              ]}
              onPress={searchWeather}
              disabled={!city.trim() || loading}>
              {loading ? (
                <ActivityIndicator size="small" color="#FFFFFF" />
              ) : (
                <Search size={20} color="#FFFFFF" strokeWidth={2} />
              )}
            </TouchableOpacity>
          </View>

          {/* Weather Card */}
          {weatherData && (
            <View style={[styles.weatherCard, { backgroundColor: colors.surface }]}>
              <View style={styles.weatherHeader}>
                <View>
                  <Text style={[styles.cityName, { color: colors.text }]}>{weatherData.city}</Text>
                  <Text style={[styles.weatherCondition, { color: colors.textSecondary }]}>{weatherData.condition}</Text>
                </View>
                <Text style={[styles.temperature, { color: colors.primary }]}>{weatherData.temperature}°C</Text>
              </View>

              <Text style={[styles.description, { color: colors.text }]}>{weatherData.description}</Text>

              <View style={styles.statsContainer}>
                <View style={styles.statItem}>
                  <Droplets size={24} color="#3B82F6" strokeWidth={2} />
                  <Text style={[styles.statLabel, { color: colors.textSecondary }]}>Humidity</Text>
                  <Text style={[styles.statValue, { color: colors.text }]}>{weatherData.humidity}%</Text>
                </View>
                <View style={styles.statItem}>
                  <Wind size={24} color="#14B8A6" strokeWidth={2} />
                  <Text style={[styles.statLabel, { color: colors.textSecondary }]}>Wind</Text>
                  <Text style={[styles.statValue, { color: colors.text }]}>{weatherData.windSpeed} km/h</Text>
                </View>
                <View style={styles.statItem}>
                  <Eye size={24} color="#F59E0B" strokeWidth={2} />
                  <Text style={[styles.statLabel, { color: colors.textSecondary }]}>Visibility</Text>
                  <Text style={[styles.statValue, { color: colors.text }]}>{weatherData.visibility} km</Text>
                </View>
              </View>
            </View>
          )}

          {/* Quick Actions */}
          <View style={[styles.quickActions, { backgroundColor: colors.surface + '40' }]}>
            <Text style={[styles.quickActionsTitle, { color: isDark ? colors.text : '#FFFFFF' }]}>Quick Weather Check</Text>
            <View style={styles.quickButtonsContainer}>
              {['London', 'New York', 'Tokyo', 'Delhi'].map((cityName) => (
                <TouchableOpacity
                  key={cityName}
                  style={[styles.quickButton, { backgroundColor: colors.surface + '60' }]}
                  onPress={() => {
                    setCity(cityName);
                    setTimeout(() => searchWeather(), 100);
                  }}>
                  <Text style={[styles.quickButtonText, { color: isDark ? colors.text : '#FFFFFF' }]}>{cityName}</Text>
                </TouchableOpacity>
              ))}
            </View>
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
    paddingTop: 32,
    paddingBottom: 40,
    alignItems: 'center',
  },
  title: {
    fontSize: 32,
    fontWeight: '800',
    textAlign: 'center',
    marginBottom: 12,
    letterSpacing: -0.5,
  },
  subtitle: {
    fontSize: 17,
    textAlign: 'center',
    fontWeight: '500',
  },
  searchContainer: {
    flexDirection: 'row',
    marginBottom: 28,
    gap: 16,
  },
  searchInputContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 20,
    paddingHorizontal: 20,
    paddingVertical: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  searchInput: {
    flex: 1,
    fontSize: 17,
    marginLeft: 16,
    fontWeight: '500',
  },
  searchButton: {
    borderRadius: 20,
    padding: 18,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 6,
    elevation: 4,
  },
  weatherCard: {
    borderRadius: 24,
    padding: 28,
    marginBottom: 28,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.12,
    shadowRadius: 8,
    elevation: 6,
  },
  weatherHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  cityName: {
    fontSize: 26,
    fontWeight: '700',
    marginBottom: 6,
    letterSpacing: -0.3,
  },
  weatherCondition: {
    fontSize: 17,
    fontWeight: '600',
  },
  temperature: {
    fontSize: 52,
    fontWeight: '800',
    letterSpacing: -1,
  },
  description: {
    fontSize: 17,
    lineHeight: 26,
    marginBottom: 24,
    fontWeight: '500',
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  statItem: {
    alignItems: 'center',
    flex: 1,
  },
  statLabel: {
    fontSize: 13,
    fontWeight: '600',
    marginTop: 10,
    marginBottom: 6,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  statValue: {
    fontSize: 18,
    fontWeight: '700',
    letterSpacing: -0.2,
  },
  quickActions: {
    borderRadius: 20,
    padding: 24,
    marginBottom: 40,
  },
  quickActionsTitle: {
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 20,
    textAlign: 'center',
    letterSpacing: -0.3,
  },
  quickButtonsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 16,
  },
  quickButton: {
    borderRadius: 16,
    paddingHorizontal: 20,
    paddingVertical: 14,
    flex: 1,
    minWidth: '45%',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  quickButtonText: {
    fontSize: 15,
    fontWeight: '600',
    letterSpacing: -0.1,
  },
});