import CustomTabBar from '@/components/CustomTabBar';
import { useRouter } from 'expo-router';
import React from 'react';
import { Image, SafeAreaView, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import StatCard from '../../components/ui/StatCard';
import TurfCard from '../../components/ui/TurfCard';
import { MOCK_TURFS, MOCK_USER } from '../../constants/mockData';

export default function HomeScreen() {
  const router = useRouter();

  const handleLogout = () => {
    router.replace('/(auth)/login');
  };

  const handleTurfPress = (turfId: string) => {
    // TODO: Navigate to turf details (Phase 2)
    console.log('Selected turf:', turfId);
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView 
        contentContainerStyle={styles.scrollContent} 
        showsVerticalScrollIndicator={false}
      >
        {/* Header with User Info */}
        <View style={styles.header}>
          <View style={styles.userInfo}>
            <View style={styles.levelContainer}>
              <View style={styles.levelBadge}>
                <Text style={styles.levelText}>LVL {MOCK_USER.level}</Text>
              </View>
              <View style={styles.progressBar}>
                <View style={[styles.progressFill, { width: '65%' }]} />
              </View>
            </View>
            <Text style={styles.greeting}>
              STRIKER, {MOCK_USER.name.split(' ')[0].toUpperCase()}! 🏆
            </Text>
          </View>
          <TouchableOpacity onPress={handleLogout} style={styles.avatar}>
            <Image source={{ uri: MOCK_USER.avatar }} style={styles.avatarImage} />
          </TouchableOpacity>
        </View>

        {/* Stats Section */}
        <View style={styles.statsSection}>
          <View style={styles.statsLeft}>
            <StatCard label="Skill Rating" value="A+" color="#fbbf24" />
            <View style={{ height: 12 }} />
            <StatCard label="Reliability" value="98%" color="#60a5fa" />
          </View>
          <View style={styles.rewardsCard}>
            <Text style={styles.rewardsLabel}>REWARDS</Text>
            <Text style={styles.rewardsValue}>1.2k</Text>
            <Text style={styles.rewardsSubtext}>XP TO LEVEL 13</Text>
          </View>
        </View>

        {/* Weekend Special Banner */}
        <View style={styles.bannerSection}>
          <Image
            source={{ uri: 'https://images.unsplash.com/photo-1431324155629-1a6eda1eedbc?w=800' }}
            style={styles.bannerImage}
          />
          <View style={styles.bannerOverlay}>
            <Text style={styles.bannerBadge}>WEEKEND SPECIAL</Text>
            <Text style={styles.bannerTitle}>
              CLASH OF{'\n'}THE KINGS.
            </Text>
            <Text style={styles.bannerSubtext}>
              JOIN 22 OTHERS • STARTS 9:00 PM
            </Text>
          </View>
        </View>

        {/* Featured Turfs */}
        <View style={styles.turfSection}>
          <View style={styles.turfHeader}>
            <Text style={styles.turfTitle}>FEATURED ARENAS</Text>
            <TouchableOpacity>
              <Text style={styles.browseLink}>BROWSE MAP</Text>
            </TouchableOpacity>
          </View>
          
          <ScrollView 
            horizontal 
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.turfScrollContent}
          >
            {MOCK_TURFS.map((turf) => (
              <TurfCard
                key={turf.id}
                name={turf.name}
                location={turf.location}
                price={turf.price}
                rating={turf.rating}
                image={turf.image}
                onPress={() => handleTurfPress(turf.id)}
              />
            ))}
          </ScrollView>
        </View>

        {/* Footer */}
        <View style={styles.footer}>
          <Text style={styles.footerText}>PHASE 1 - TURF TIME ECOSYSTEM</Text>
        </View>
      </ScrollView>
      <CustomTabBar />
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
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    paddingHorizontal: 24,
    paddingTop: 24,
    paddingBottom: 32,
  },
  userInfo: {
    flex: 1,
  },
  levelContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 8,
  },
  levelBadge: {
    backgroundColor: '#a3e635',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 8,
  },
  levelText: {
    fontSize: 10,
    fontWeight: '900',
    color: '#020617',
  },
  progressBar: {
    width: 96,
    height: 6,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 3,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#a3e635',
  },
  greeting: {
    fontSize: 28,
    fontWeight: '900',
    color: '#ffffff',
    letterSpacing: -1,
    fontStyle: 'italic',
  },
  avatar: {
    width: 56,
    height: 56,
    borderRadius: 16,
    borderWidth: 2,
    borderColor: 'rgba(163, 230, 53, 0.5)',
    padding: 4,
    backgroundColor: '#1e293b',
    transform: [{ rotate: '6deg' }],
  },
  avatarImage: {
    width: '100%',
    height: '100%',
    borderRadius: 12,
  },
  statsSection: {
    flexDirection: 'row',
    gap: 12,
    paddingHorizontal: 24,
    marginBottom: 32,
  },
  statsLeft: {
    flex: 1,
  },
  rewardsCard: {
    flex: 1,
    backgroundColor: 'rgba(163, 230, 53, 0.1)',
    borderRadius: 32,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.05)',
    padding: 20,
    justifyContent: 'space-between',
  },
  rewardsLabel: {
    fontSize: 9,
    fontWeight: '900',
    color: '#64748b',
    letterSpacing: 2,
  },
  rewardsValue: {
    fontSize: 36,
    fontWeight: '900',
    color: '#ffffff',
    fontStyle: 'italic',
    letterSpacing: -2,
  },
  rewardsSubtext: {
    fontSize: 9,
    fontWeight: '900',
    color: '#a3e635',
  },
  bannerSection: {
    height: 240,
    marginHorizontal: 24,
    borderRadius: 40,
    overflow: 'hidden',
    marginBottom: 32,
  },
  bannerImage: {
    width: '100%',
    height: '100%',
    position: 'absolute',
  },
  bannerOverlay: {
    flex: 1,
    backgroundColor: 'rgba(2, 6, 23, 0.6)',
    padding: 24,
    justifyContent: 'flex-end',
  },
  bannerBadge: {
    fontSize: 10,
    fontWeight: '900',
    color: '#a3e635',
    letterSpacing: 4,
    marginBottom: 8,
  },
  bannerTitle: {
    fontSize: 36,
    fontWeight: '900',
    color: '#ffffff',
    letterSpacing: -2,
    fontStyle: 'italic',
    lineHeight: 36,
  },
  bannerSubtext: {
    fontSize: 10,
    fontWeight: '900',
    color: '#64748b',
    letterSpacing: 2,
    marginTop: 12,
  },
  turfSection: {
    marginBottom: 32,
  },
  turfHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 24,
    marginBottom: 16,
  },
  turfTitle: {
    fontSize: 12,
    fontWeight: '900',
    color: '#ffffff',
    letterSpacing: 3,
    fontStyle: 'italic',
  },
  browseLink: {
    fontSize: 10,
    fontWeight: '900',
    color: '#a3e635',
    letterSpacing: 2,
    textDecorationLine: 'underline',
  },
  turfScrollContent: {
    paddingLeft: 24,
    paddingRight: 8,
  },
  footer: {
    alignItems: 'center',
    paddingVertical: 24,
  },
  footerText: {
    fontSize: 8,
    fontWeight: '900',
    color: '#1e293b',
    letterSpacing: 2,
  },
});