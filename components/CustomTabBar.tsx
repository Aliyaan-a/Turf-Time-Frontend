import { Ionicons } from '@expo/vector-icons';
import { usePathname, useRouter } from 'expo-router';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const tabs = [
  { id: 'index', name: 'Home', icon: 'home', iconOutline: 'home-outline' },
  { id: 'explore', name: 'Explore', icon: 'search', iconOutline: 'search-outline' },
  { id: 'match', name: 'Match', icon: 'football', iconOutline: 'football-outline' },
  { id: 'tv', name: 'TV', icon: 'tv', iconOutline: 'tv-outline' },
  { id: 'clubs', name: 'Clubs', icon: 'people', iconOutline: 'people-outline' },
  { id: 'profile', name: 'Me', icon: 'person', iconOutline: 'person-outline' },
] as const;

export default function CustomTabBar() {
  const router = useRouter();
  const pathname = usePathname();

  const getIsActive = (tabId: string) => {
    if (tabId === 'index') {
      return pathname === '/' || pathname === '/(tabs)' || pathname === '/(tabs)/';
    }
    return pathname.includes(tabId);
  };

  const handleTabPress = (tabId: string) => {
    const routes: Record<string, any> = {
      'index': '/(tabs)',
      'explore': '/(tabs)/explore',
      'match': '/(tabs)/match',
      'tv': '/(tabs)/tv',
      'clubs': '/(tabs)/clubs',
      'profile': '/(tabs)/profile',
    };
    router.push(routes[tabId]);
  };

  return (
    <View style={styles.container}>
      <View style={styles.tabBar}>
        {tabs.map((tab) => {
          const isActive = getIsActive(tab.id);
          return (
            <TouchableOpacity
              key={tab.id}
              style={[styles.tabButton, isActive && styles.tabButtonActive]}
              onPress={() => handleTabPress(tab.id)}
              activeOpacity={0.7}
            >
              <Ionicons
                name={isActive ? tab.icon : tab.iconOutline}
                size={20}
                color={isActive ? '#020617' : '#64748b'}
              />
              {isActive && (
                <Text style={styles.tabLabel}>{tab.name.toUpperCase()}</Text>
              )}
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    paddingHorizontal: 16,
    paddingBottom: 24,
    zIndex: 100,
  },
  tabBar: {
    flexDirection: 'row',
    backgroundColor: 'rgba(15, 23, 42, 0.9)',
    borderRadius: 40,
    paddingVertical: 6,
    paddingHorizontal: 6,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 20 },
    shadowOpacity: 0.4,
    shadowRadius: 30,
    elevation: 20,
  },
  tabButton: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    borderRadius: 28,
    gap: 2,
  },
  tabButtonActive: {
    backgroundColor: '#a3e635',
  },
  tabLabel: {
    fontSize: 8,
    fontWeight: '900',
    color: '#020617',
    letterSpacing: 0.5,
    marginTop: 2,
  },
});