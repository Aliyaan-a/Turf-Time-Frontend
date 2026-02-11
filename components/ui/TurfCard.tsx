import React from 'react';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

interface TurfCardProps {
  name: string;
  location: string;
  price: number;
  rating: number;
  image: string;
  onPress: () => void;
}

export default function TurfCard({ name, location, price, rating, image, onPress }: TurfCardProps) {
  return (
    <TouchableOpacity style={styles.container} onPress={onPress} activeOpacity={0.9}>
      <View style={styles.imageContainer}>
        <Image source={{ uri: image }} style={styles.image} />
        <View style={styles.ratingBadge}>
          <Text style={styles.ratingText}>⭐ {rating}</Text>
        </View>
      </View>
      <View style={styles.content}>
        <Text style={styles.name}>{name.toUpperCase()}</Text>
        <Text style={styles.location}>{location}</Text>
        <View style={styles.footer}>
          <Text style={styles.price}>PKR {price}</Text>
          <View style={styles.bookButton}>
            <Text style={styles.bookText}>BOOK NOW</Text>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    width: 280,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 32,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.05)',
    overflow: 'hidden',
    marginRight: 16,
  },
  imageContainer: {
    height: 160,
    position: 'relative',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  ratingBadge: {
    position: 'absolute',
    top: 12,
    right: 12,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
  },
  ratingText: {
    fontSize: 12,
    fontWeight: '900',
    color: '#ffffff',
    fontStyle: 'italic',
  },
  content: {
    padding: 20,
  },
  name: {
    fontSize: 18,
    fontWeight: '900',
    color: '#ffffff',
    letterSpacing: -1,
    fontStyle: 'italic',
  },
  location: {
    fontSize: 10,
    fontWeight: '900',
    color: '#64748b',
    letterSpacing: 2,
    marginTop: 4,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 16,
  },
  price: {
    fontSize: 20,
    fontWeight: '900',
    color: '#ffffff',
    fontStyle: 'italic',
  },
  bookButton: {
    backgroundColor: '#a3e635',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 16,
  },
  bookText: {
    fontSize: 10,
    fontWeight: '900',
    color: '#020617',
    letterSpacing: 2,
  },
});