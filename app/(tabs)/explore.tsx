import CustomTabBar from '@/components/CustomTabBar';
import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import { Image, SafeAreaView, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { MOCK_TURFS } from '../../constants/mockData';

type SportType = 'Football' | 'Cricket' | 'Basketball' | 'Tennis';

export default function ExploreScreen() {
  const [selectedSport, setSelectedSport] = useState<SportType | 'All'>('All');
  const [searchText, setSearchText] = useState('');

  const sports: (SportType | 'All')[] = ['All', 'Football', 'Cricket', 'Basketball', 'Tennis'];

  const handleTurfPress = (turfId: string) => {
    // TODO: Navigate to turf details (Phase 2)
    console.log('Selected turf:', turfId);
  };

  return (
    <SafeAreaView style={styles.container}>
      <CustomTabBar/>
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>FIND TURFS</Text>
          
          {/* Search Bar */}
          <View style={styles.searchContainer}>
            <Ionicons name="search" size={20} color="#64748b" />
            <TextInput
              style={styles.searchInput}
              placeholder="Area or turf name..."
              placeholderTextColor="#475569"
              value={searchText}
              onChangeText={setSearchText}
            />
          </View>
        </View>

        {/* Sport Filter */}
        <ScrollView 
          horizontal 
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.filterScrollContent}
          style={styles.filterContainer}
        >
          {sports.map((sport) => (
            <TouchableOpacity
              key={sport}
              style={[
                styles.filterButton,
                selectedSport === sport && styles.filterButtonActive
              ]}
              onPress={() => setSelectedSport(sport)}
              activeOpacity={0.7}
            >
              <Text style={[
                styles.filterText,
                selectedSport === sport && styles.filterTextActive
              ]}>
                {sport.toUpperCase()}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Turf List */}
        <View style={styles.turfList}>
          {MOCK_TURFS.map((turf) => (
            <TouchableOpacity
              key={turf.id}
              style={styles.turfCard}
              onPress={() => handleTurfPress(turf.id)}
              activeOpacity={0.9}
            >
              <Image source={{ uri: turf.image }} style={styles.turfImage} />
              
              <View style={styles.turfInfo}>
                <View style={styles.badges}>
                  <View style={styles.sportBadge}>
                    <Text style={styles.sportBadgeText}>FOOTBALL</Text>
                  </View>
                  <View style={styles.hotBadge}>
                    <Text style={styles.hotBadgeText}>HOT</Text>
                  </View>
                </View>
                
                <Text style={styles.turfName} numberOfLines={1}>
                  {turf.name.toUpperCase()}
                </Text>
                <Text style={styles.turfLocation} numberOfLines={1}>
                  {turf.location}
                </Text>
                
                <View style={styles.turfFooter}>
                  <Text style={styles.turfPrice}>Rs. {turf.price}</Text>
                  <View style={styles.ratingContainer}>
                    <Ionicons name="star" size={16} color="#a3e635" />
                    <Text style={styles.ratingText}>{turf.rating}</Text>
                  </View>
                </View>
              </View>
            </TouchableOpacity>
          ))}
        </View>

        {/* Footer Note */}
        <View style={styles.footerNote}>
          <Text style={styles.footerText}>
            FRIDAY JUMMAH BREAK: 1PM - 3PM
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#020617',
  },
  scrollContent: {
    paddingBottom: 100,
  },
  header: {
    paddingHorizontal: 24,
    paddingTop: 24,
    paddingBottom: 16,
  },
  title: {
    fontSize: 28,
    fontWeight: '900',
    color: '#ffffff',
    fontStyle: 'italic',
    letterSpacing: -1,
    marginBottom: 16,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 20,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
    paddingHorizontal: 16,
    paddingVertical: 12,
    gap: 12,
  },
  searchInput: {
    flex: 1,
    color: '#ffffff',
    fontSize: 14,
    fontWeight: '700',
  },
  filterContainer: {
    marginBottom: 24,
  },
  filterScrollContent: {
    paddingHorizontal: 24,
    gap: 8,
  },
  filterButton: {
    paddingHorizontal: 24,
    paddingVertical: 10,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.05)',
  },
  filterButtonActive: {
    backgroundColor: '#a3e635',
    borderColor: '#a3e635',
  },
  filterText: {
    fontSize: 10,
    fontWeight: '900',
    color: '#64748b',
    letterSpacing: 2,
  },
  filterTextActive: {
    color: '#020617',
  },
  turfList: {
    paddingHorizontal: 24,
    gap: 16,
  },
  turfCard: {
    flexDirection: 'row',
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 32,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.05)',
    padding: 12,
    gap: 16,
  },
  turfImage: {
    width: 96,
    height: 96,
    borderRadius: 24,
  },
  turfInfo: {
    flex: 1,
    justifyContent: 'space-between',
  },
  badges: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 4,
  },
  sportBadge: {
    backgroundColor: 'rgba(59, 130, 246, 0.2)',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 12,
  },
  sportBadgeText: {
    fontSize: 8,
    fontWeight: '900',
    color: '#60a5fa',
    letterSpacing: 1,
  },
  hotBadge: {
    backgroundColor: 'rgba(239, 68, 68, 0.2)',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 12,
  },
  hotBadgeText: {
    fontSize: 8,
    fontWeight: '900',
    color: '#ef4444',
    letterSpacing: 1,
  },
  turfName: {
    fontSize: 16,
    fontWeight: '900',
    color: '#ffffff',
    fontStyle: 'italic',
    letterSpacing: -1,
  },
  turfLocation: {
    fontSize: 10,
    fontWeight: '900',
    color: '#64748b',
    letterSpacing: 2,
    marginTop: 4,
  },
  turfFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 8,
  },
  turfPrice: {
    fontSize: 14,
    fontWeight: '900',
    color: '#ffffff',
    fontStyle: 'italic',
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  ratingText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#ffffff',
  },
  footerNote: {
    marginTop: 32,
    marginHorizontal: 24,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 24,
    padding: 24,
    alignItems: 'center',
  },
  footerText: {
    fontSize: 10,
    fontWeight: '900',
    color: '#64748b',
    letterSpacing: 2,
  },
});