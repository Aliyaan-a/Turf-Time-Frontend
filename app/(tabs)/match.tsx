import CustomTabBar from '@/components/CustomTabBar';
import { Ionicons } from '@expo/vector-icons';
import React, { useEffect, useState } from 'react';
import { Image, SafeAreaView, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

import { MOCK_USER } from '../../constants/mockData';

const LOBBIES = [
  { title: 'Kickoff Clifton 5v5', players: '8/10', distance: '1.2km', type: 'Football', emoji: '⚽' },
  { title: 'Pavilion Gulshan', players: '14/22', distance: '3.5km', type: 'Cricket', emoji: '🏏' },
  { title: 'DHA P6 Futsal', players: '4/10', distance: '0.8km', type: 'Futsal', emoji: '🥅' },
];

export default function MatchScreen() {
  const [isInQueue, setIsInQueue] = useState(false);
  const [queueTime, setQueueTime] = useState(0);
  const [status, setStatus] = useState('Syncing G-GPS...');

  useEffect(() => {
    let interval: ReturnType<typeof setInterval>;
    if (isInQueue) {
      interval = setInterval(() => {
        setQueueTime((prev) => prev + 1);

        const statuses = [
          'Analyzing H3 Cells...',
          'ML Matchmaking Active...',
          'Finding Ballers...',
          'Optimizing Lobbies...',
          'Checking Reliability...',
        ];
        if (queueTime % 3 === 0) {
          setStatus(statuses[Math.floor(Math.random() * statuses.length)]);
        }
      }, 1000);
    } else {
      setQueueTime(0);
      setStatus('Syncing G-GPS...');
    }
    return () => clearInterval(interval);
  }, [isInQueue, queueTime]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <SafeAreaView style={styles.container}>
      <CustomTabBar/>
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.title}>
              SQUAD{'\n'}
              <Text style={styles.titleAccent}>MATCH.</Text>
            </Text>
            <Text style={styles.subtitle}>ML MATCHING ENGINE V2.4</Text>
          </View>
          <View style={styles.onlineBadge}>
            <View style={styles.onlineDot} />
            <Text style={styles.onlineText}>842 ONLINE</Text>
          </View>
        </View>

        {!isInQueue ? (
          <View style={styles.content}>
            {/* Main Card */}
            <View style={styles.mainCard}>
              <View style={styles.iconContainer}>
                <View style={[styles.pulseRing, { animationDelay: 0 }]} />
                <View style={[styles.pulseRing, { animationDelay: 500 }]} />
                <Ionicons name="people" size={48} color="#a3e635" />
              </View>
              
              <Text style={styles.cardTitle}>ENTER THE LOBBY</Text>
              <Text style={styles.cardDescription}>
                Automatically match with Grade A- players in your 5km radius. Scene on hai?
              </Text>
              
              <TouchableOpacity
                style={styles.findButton}
                onPress={() => setIsInQueue(true)}
                activeOpacity={0.8}
              >
                <Text style={styles.findButtonText}>FIND ME A SQUAD</Text>
              </TouchableOpacity>
            </View>

            {/* Nearby Lobbies */}
            <View style={styles.lobbiesSection}>
              <View style={styles.lobbiesHeader}>
                <Text style={styles.lobbiesTitle}>NEARBY LOBBIES</Text>
                <Text style={styles.viewMapText}>VIEW MAP</Text>
              </View>
              
              {LOBBIES.map((lobby, index) => (
                <TouchableOpacity key={index} style={styles.lobbyCard} activeOpacity={0.8}>
                  <View style={styles.lobbyLeft}>
                    <View style={styles.lobbyIcon}>
                      <Text style={styles.lobbyEmoji}>{lobby.emoji}</Text>
                    </View>
                    <View>
                      <Text style={styles.lobbyTitle}>{lobby.title.toUpperCase()}</Text>
                      <Text style={styles.lobbyInfo}>
                        {lobby.distance} • {lobby.type}
                      </Text>
                    </View>
                  </View>
                  <View style={styles.lobbyRight}>
                    <Text style={styles.lobbyPlayers}>{lobby.players}</Text>
                    <Text style={styles.lobbyJoin}>JOIN</Text>
                  </View>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        ) : (
          <View style={styles.queueContainer}>
            {/* Radar Animation */}
            <View style={styles.radarContainer}>
              <View style={[styles.radarCircle, styles.radarCircle1]} />
              <View style={[styles.radarCircle, styles.radarCircle2]} />
              <View style={[styles.radarCircle, styles.radarCircle3]} />
              
              <View style={styles.avatarContainer}>
                <Image source={{ uri: MOCK_USER.avatar }} style={styles.avatarImage} />
              </View>
              
              <View style={[styles.matchedDot, styles.matchedDot1]} />
              <View style={[styles.matchedDot, styles.matchedDot2]} />
            </View>
            
            <View style={styles.queueInfo}>
              <Text style={styles.queueTitle}>SEARCHING...</Text>
              <Text style={styles.queueTimer}>{formatTime(queueTime)}</Text>
              <Text style={styles.queueStatus}>{status}</Text>
            </View>

            <TouchableOpacity
              style={styles.cancelButton}
              onPress={() => setIsInQueue(false)}
              activeOpacity={0.8}
            >
              <Text style={styles.cancelButtonText}>ABANDON SEARCH</Text>
            </TouchableOpacity>
          </View>
        )}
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
    alignItems: 'flex-end',
    paddingHorizontal: 24,
    paddingTop: 24,
    paddingBottom: 32,
  },
  title: {
    fontSize: 48,
    fontWeight: '900',
    color: '#ffffff',
    fontStyle: 'italic',
    letterSpacing: -2,
    lineHeight: 40,
  },
  titleAccent: {
    color: '#a3e635',
  },
  subtitle: {
    fontSize: 10,
    fontWeight: '900',
    color: '#64748b',
    letterSpacing: 2,
    marginTop: 8,
  },
  onlineBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 16,
    gap: 8,
  },
  onlineDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#a3e635',
  },
  onlineText: {
    fontSize: 10,
    fontWeight: '900',
    color: '#cbd5e1',
  },
  content: {
    paddingHorizontal: 24,
    gap: 32,
  },
  mainCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 40,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
    padding: 32,
    alignItems: 'center',
  },
  iconContainer: {
    width: 96,
    height: 96,
    backgroundColor: 'rgba(163, 230, 53, 0.1)',
    borderRadius: 48,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 24,
    position: 'relative',
  },
  pulseRing: {
    position: 'absolute',
    width: 96,
    height: 96,
    borderRadius: 48,
    borderWidth: 2,
    borderColor: '#a3e635',
    opacity: 0.3,
  },
  cardTitle: {
    fontSize: 24,
    fontWeight: '900',
    color: '#ffffff',
    fontStyle: 'italic',
    letterSpacing: -1,
    marginBottom: 8,
  },
  cardDescription: {
    fontSize: 12,
    color: '#94a3b8',
    textAlign: 'center',
    lineHeight: 18,
    marginBottom: 24,
    paddingHorizontal: 16,
  },
  findButton: {
    width: '100%',
    backgroundColor: '#a3e635',
    paddingVertical: 20,
    borderRadius: 24,
    alignItems: 'center',
    shadowColor: '#a3e635',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.3,
    shadowRadius: 20,
    elevation: 10,
  },
  findButtonText: {
    fontSize: 14,
    fontWeight: '900',
    color: '#020617',
    letterSpacing: 2,
  },
  lobbiesSection: {
    gap: 12,
  },
  lobbiesHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 8,
    marginBottom: 4,
  },
  lobbiesTitle: {
    fontSize: 10,
    fontWeight: '900',
    color: '#64748b',
    letterSpacing: 2,
  },
  viewMapText: {
    fontSize: 10,
    fontWeight: '700',
    color: '#a3e635',
  },
  lobbyCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 32,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.05)',
    padding: 20,
  },
  lobbyLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    flex: 1,
  },
  lobbyIcon: {
    width: 48,
    height: 48,
    backgroundColor: '#1e293b',
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  lobbyEmoji: {
    fontSize: 24,
  },
  lobbyTitle: {
    fontSize: 14,
    fontWeight: '900',
    color: '#ffffff',
    fontStyle: 'italic',
    letterSpacing: -1,
  },
  lobbyInfo: {
    fontSize: 10,
    fontWeight: '900',
    color: '#64748b',
    letterSpacing: 2,
    marginTop: 2,
  },
  lobbyRight: {
    alignItems: 'flex-end',
  },
  lobbyPlayers: {
    fontSize: 12,
    fontWeight: '900',
    color: '#ffffff',
  },
  lobbyJoin: {
    fontSize: 9,
    fontWeight: '700',
    color: '#a3e635',
    marginTop: 2,
  },
  queueContainer: {
    alignItems: 'center',
    paddingVertical: 48,
    gap: 48,
  },
  radarContainer: {
    width: 256,
    height: 256,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  radarCircle: {
    position: 'absolute',
    borderWidth: 1,
    borderRadius: 200,
  },
  radarCircle1: {
    width: 256,
    height: 256,
    borderColor: 'rgba(163, 230, 53, 0.2)',
  },
  radarCircle2: {
    width: 180,
    height: 180,
    borderColor: 'rgba(163, 230, 53, 0.1)',
  },
  radarCircle3: {
    width: 100,
    height: 100,
    borderColor: 'rgba(163, 230, 53, 0.05)',
  },
  avatarContainer: {
    width: 160,
    height: 160,
    borderRadius: 80,
    borderWidth: 4,
    borderColor: 'rgba(163, 230, 53, 0.5)',
    padding: 4,
    backgroundColor: '#020617',
    shadowColor: '#a3e635',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.5,
    shadowRadius: 30,
    elevation: 20,
  },
  avatarImage: {
    width: '100%',
    height: '100%',
    borderRadius: 76,
  },
  matchedDot: {
    position: 'absolute',
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#a3e635',
    shadowColor: '#a3e635',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 1,
    shadowRadius: 10,
    elevation: 10,
  },
  matchedDot1: {
    top: 40,
    right: 40,
  },
  matchedDot2: {
    bottom: 80,
    left: 16,
    opacity: 0.4,
  },
  queueInfo: {
    alignItems: 'center',
    gap: 12,
  },
  queueTitle: {
    fontSize: 28,
    fontWeight: '900',
    color: '#ffffff',
    fontStyle: 'italic',
    letterSpacing: -1,
  },
  queueTimer: {
    fontSize: 48,
    fontWeight: '900',
    color: '#a3e635',
    fontFamily: 'monospace',
    letterSpacing: -2,
  },
  queueStatus: {
    fontSize: 10,
    fontWeight: '900',
    color: '#64748b',
    letterSpacing: 3,
  },
  cancelButton: {
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    paddingHorizontal: 40,
    paddingVertical: 16,
    borderRadius: 24,
  },
  cancelButtonText: {
    fontSize: 10,
    fontWeight: '900',
    color: '#ef4444',
    letterSpacing: 2,
  },
});