import React, {useMemo, useState} from 'react';
import {
  Image,
  ImageBackground,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import {CompositeScreenProps, useNavigation} from '@react-navigation/native';
import {BottomTabScreenProps} from '@react-navigation/bottom-tabs';
import {NativeStackScreenProps} from '@react-navigation/native-stack';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {casinoMapImage, venues} from '../data/content';
import {RootStackParamList, TabParamList} from '../types';

type Props = CompositeScreenProps<
  BottomTabScreenProps<TabParamList, 'Map'>,
  NativeStackScreenProps<RootStackParamList>
>;

export function MapScreen({}: Props) {
  const navigation = useNavigation<NativeStackScreenProps<RootStackParamList>['navigation']>();
  const insets = useSafeAreaInsets();
  const [selectedId, setSelectedId] = useState(venues[0].id);
  const [sheetVisible, setSheetVisible] = useState(true);
  const selectedVenue = useMemo(
    () => venues.find(item => item.id === selectedId) ?? venues[0],
    [selectedId],
  );

  return (
    <View style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{paddingTop: insets.top + 10, paddingBottom: insets.bottom + 120}}>
        <View style={styles.content}>
          <Text style={styles.kicker}>GRAND PALACE</Text>
          <Text style={styles.title}>Casino Map</Text>
          <View style={styles.mapWrap}>
            <ImageBackground source={casinoMapImage} style={styles.map} imageStyle={styles.mapImage}>
              {venues.map(venue => (
                <Pressable
                  key={venue.id}
                  onPress={() => {
                    setSelectedId(venue.id);
                    setSheetVisible(true);
                  }}
                  style={[
                    styles.marker,
                    venue.marker,
                    venue.id === selectedId && styles.markerActive,
                  ]}>
                  <Text style={styles.markerEmoji}>📍</Text>
                </Pressable>
              ))}
            </ImageBackground>
          </View>

          {sheetVisible ? (
            <View style={styles.sheet}>
              <View style={styles.sheetHeader}>
                <Text style={styles.label}>VENUE</Text>
                <Pressable
                  hitSlop={10}
                  onPress={() => setSheetVisible(false)}
                  style={styles.closeButton}>
                  <Text style={styles.close}>×</Text>
                </Pressable>
              </View>
              <View style={styles.sheetBody}>
                <Image source={selectedVenue.image} style={styles.thumb} />
                <View style={styles.sheetInfo}>
                  <Text style={styles.sheetTitle}>{selectedVenue.title}</Text>
                  <Text style={styles.sheetHours}>{selectedVenue.hours}</Text>
                  <Text style={styles.sheetSub}>{selectedVenue.shortDescription}</Text>
                </View>
              </View>
              <Pressable
                onPress={() => navigation.navigate('VenueDetails', {venueId: selectedVenue.id})}
                style={styles.openButton}>
                <Text style={styles.openText}>Open</Text>
              </Pressable>
            </View>
          ) : (
            <Pressable onPress={() => setSheetVisible(true)} style={styles.reopenButton}>
              <Text style={styles.reopenText}>{selectedVenue.title} · tap to open</Text>
            </Pressable>
          )}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {flex: 1, backgroundColor: '#050505'},
  content: {paddingHorizontal: 24},
  kicker: {color: '#848281', letterSpacing: 4, fontSize: 12, marginBottom: 8},
  title: {color: '#f2eee7', fontSize: 28, fontWeight: '600', marginBottom: 18},
  mapWrap: {overflow: 'hidden', borderRadius: 4},
  map: {width: '100%', height: 610, justifyContent: 'flex-start'},
  mapImage: {borderRadius: 4},
  marker: {
    position: 'absolute',
    width: 38,
    height: 38,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 19,
  },
  markerActive: {
    backgroundColor: 'rgba(226,28,35,0.18)',
  },
  markerEmoji: {fontSize: 30},
  sheet: {
    backgroundColor: '#151515',
    borderRadius: 16,
    padding: 16,
    marginTop: -6,
  },
  sheetHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  label: {color: '#817f7e', fontSize: 12, letterSpacing: 3},
  closeButton: {
    width: 30,
    height: 30,
    alignItems: 'center',
    justifyContent: 'center',
  },
  close: {color: '#8d8b8a', fontSize: 24, lineHeight: 24},
  sheetBody: {flexDirection: 'row', marginBottom: 14},
  thumb: {width: 86, height: 68, borderRadius: 6, marginRight: 12},
  sheetInfo: {flex: 1},
  sheetTitle: {color: '#f5f5f5', fontSize: 26, fontWeight: '600', marginBottom: 4},
  sheetHours: {color: '#afadac', fontSize: 15, marginBottom: 4},
  sheetSub: {color: '#8d8c8b', fontSize: 15},
  openButton: {
    alignSelf: 'flex-start',
    backgroundColor: '#e21c23',
    borderRadius: 8,
    paddingHorizontal: 18,
    paddingVertical: 9,
    marginLeft: 98,
  },
  openText: {color: '#ffffff', fontSize: 15, fontWeight: '700'},
  reopenButton: {
    backgroundColor: '#151515',
    borderRadius: 16,
    paddingVertical: 16,
    paddingHorizontal: 18,
    marginTop: -6,
  },
  reopenText: {
    color: '#f2eee7',
    fontSize: 16,
  },
});
