import React, {useEffect, useMemo, useState} from 'react';
import {
  Alert,
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import {BottomTabScreenProps} from '@react-navigation/bottom-tabs';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {launchImageLibrary} from 'react-native-image-picker';
import {useAppContext} from '../context/AppContext';
import {parkingCarImage} from '../data/content';
import {TabParamList} from '../types';

type Props = BottomTabScreenProps<TabParamList, 'Parking'>;

const levels = [1, 2, 3];
const zones = ['A', 'B', 'C'];
const spots = ['1', '2', '3', '4', '5', '6'];

export function ParkingScreen({}: Props) {
  const insets = useSafeAreaInsets();
  const {parking, selectParkingSpot, setParkingPhoto, saveParking} = useAppContext();
  const [duration, setDuration] = useState('0h 00m');

  useEffect(() => {
    const updateDuration = () => {
      if (!parking.savedAt) {
        setDuration('0h 00m');
        return;
      }
      const diff = Math.max(0, Date.now() - parking.savedAt);
      const totalMinutes = Math.floor(diff / 60000);
      const hours = Math.floor(totalMinutes / 60);
      const minutes = totalMinutes % 60;
      setDuration(`${hours}h ${String(minutes).padStart(2, '0')}m`);
    };

    updateDuration();
    const timer = setInterval(updateDuration, 60000);
    return () => clearInterval(timer);
  }, [parking.savedAt]);

  const selectedSpotText = useMemo(
    () => `Zone ${parking.zone} · Spot ${parking.spot}`,
    [parking.spot, parking.zone],
  );

  const pickPhoto = async () => {
    const result = await launchImageLibrary({
      mediaType: 'photo',
      selectionLimit: 1,
      quality: 0.8,
    });

    if (result.didCancel) {
      return;
    }

    if (result.errorCode) {
      Alert.alert(
        'Gallery unavailable',
        result.errorMessage || 'Please allow photo access and try again.',
      );
      return;
    }

    const uri = result.assets?.[0]?.uri ?? null;
    if (!uri) {
      Alert.alert('Photo not added', 'Please choose a photo from your gallery.');
      return;
    }

    setParkingPhoto(uri);
  };

  return (
    <View style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{paddingTop: insets.top + 10, paddingBottom: insets.bottom + 120}}>
        <View style={styles.content}>
          <Text style={styles.kicker}>GRAND PALACE CASINO</Text>
          <Text style={styles.title}>Parking</Text>
          <View style={styles.tabs}>
            {levels.map(level => (
              <Pressable
                key={level}
                onPress={() => selectParkingSpot(level, parking.zone, parking.spot)}
                style={[styles.levelTab, parking.level === level && styles.levelTabActive]}>
                <Text style={[styles.levelText, parking.level === level && styles.levelTextActive]}>
                  Level {level}
                </Text>
              </Pressable>
            ))}
          </View>
          {zones.map(zone => (
            <View key={zone} style={styles.zoneBlock}>
              <Text style={styles.zoneLabel}>ZONE {zone}</Text>
              <View style={styles.spotRow}>
                {spots.map(spot => {
                  const spotCode = `${zone}${spot}`;
                  const active = parking.zone === zone && parking.spot === spotCode;
                  return (
                    <Pressable
                      key={spotCode}
                      onPress={() => selectParkingSpot(parking.level, zone, spotCode)}
                      style={[styles.spot, active && styles.spotActive]}>
                      <Text style={[styles.spotText, active && styles.spotTextActive]}>
                        {spotCode}
                      </Text>
                      {parking.savedAt && active ? <Text style={styles.carMark}>▱</Text> : null}
                    </Pressable>
                  );
                })}
              </View>
            </View>
          ))}

          <View style={styles.legend}>
            <View style={styles.legendItem}>
              <View style={[styles.legendDot, {backgroundColor: '#1c1c1c'}]} />
              <Text style={styles.legendText}>Available</Text>
            </View>
            <View style={styles.legendItem}>
              <View style={[styles.legendDot, {backgroundColor: '#2f2f2f'}]} />
              <Text style={styles.legendText}>Occupied</Text>
            </View>
            <View style={styles.legendItem}>
              <View style={[styles.legendDot, {backgroundColor: '#e21c23'}]} />
              <Text style={styles.legendText}>My Car</Text>
            </View>
          </View>

          <Text style={styles.selected}>Selected: {selectedSpotText}</Text>

          {parking.photoUri ? (
            <Pressable onPress={pickPhoto}>
              <Image source={{uri: parking.photoUri}} style={styles.photo} />
            </Pressable>
          ) : (
            <Pressable onPress={pickPhoto} style={styles.photoPlaceholder}>
              <Text style={styles.photoEmoji}>📷</Text>
              <Text style={styles.photoTitle}>Add a parking photo</Text>
              <Text style={styles.photoSub}>
                Save a quick image from your gallery so the spot is easier to find later.
              </Text>
            </Pressable>
          )}

          <View style={styles.actions}>
            <Pressable onPress={pickPhoto} style={styles.secondaryButton}>
              <Text style={styles.secondaryText}>
                {parking.photoUri ? 'Change Photo' : 'Add Photo from Gallery'}
              </Text>
            </Pressable>
            <Pressable
              onPress={() => {
                saveParking();
                Alert.alert(
                  'Spot saved',
                  `${selectedSpotText}${parking.photoUri ? ' with photo attached.' : ' without photo.'}`,
                );
              }}
              style={styles.primaryButton}>
              <Text style={styles.primaryText}>Save This Spot</Text>
            </Pressable>
          </View>

          {parking.savedAt ? (
            <View style={styles.summary}>
              <View style={styles.summaryRow}>
                <View>
                  <Text style={styles.summaryLabel}>LEVEL</Text>
                  <Text style={styles.summaryValue}>{parking.level}</Text>
                </View>
                <View>
                  <Text style={styles.summaryLabel}>ZONE</Text>
                  <Text style={styles.summaryValue}>{parking.zone}</Text>
                </View>
                <View>
                  <Text style={styles.summaryLabel}>SPOT</Text>
                  <Text style={styles.summaryValue}>{parking.spot}</Text>
                </View>
                <View>
                  <Text style={styles.summaryLabel}>DURATION</Text>
                  <Text style={styles.summaryValue}>{duration}</Text>
                </View>
              </View>
              <Pressable style={styles.findButton}>
                <Text style={styles.findText}>My Spot</Text>
              </Pressable>
            </View>
          ) : null}

          <Image source={parkingCarImage} style={styles.carImage} resizeMode="contain" />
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
  tabs: {
    flexDirection: 'row',
    borderWidth: 1,
    borderColor: '#3a3a3a',
    borderRadius: 10,
    overflow: 'hidden',
    marginBottom: 20,
  },
  levelTab: {flex: 1, height: 42, alignItems: 'center', justifyContent: 'center', backgroundColor: '#161616'},
  levelTabActive: {backgroundColor: '#e21c23'},
  levelText: {color: '#8c8b8a', fontSize: 16},
  levelTextActive: {color: '#ffffff', fontWeight: '700'},
  zoneBlock: {marginBottom: 14},
  zoneLabel: {color: '#8b8988', fontSize: 12, letterSpacing: 3, marginBottom: 10},
  spotRow: {flexDirection: 'row', justifyContent: 'space-between'},
  spot: {
    width: 52,
    height: 36,
    borderRadius: 4,
    backgroundColor: '#2a2a2a',
    alignItems: 'center',
    justifyContent: 'center',
  },
  spotActive: {backgroundColor: '#991318', borderWidth: 1, borderColor: '#f02d34'},
  spotText: {color: '#676767', fontSize: 12},
  spotTextActive: {color: '#ffffff'},
  carMark: {color: '#ffffff', fontSize: 9, marginTop: 1},
  legend: {flexDirection: 'row', marginTop: 8, marginBottom: 18},
  legendItem: {flexDirection: 'row', alignItems: 'center', marginRight: 18},
  legendDot: {width: 12, height: 12, borderRadius: 2, marginRight: 8},
  legendText: {color: '#7d7d7d', fontSize: 14},
  selected: {color: '#d7d7d7', fontSize: 16, marginBottom: 16},
  photo: {width: '100%', height: 106, borderRadius: 8, marginBottom: 12},
  photoPlaceholder: {
    height: 126,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#2d2d2d',
    backgroundColor: '#111111',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 22,
    marginBottom: 12,
  },
  photoEmoji: {
    fontSize: 28,
    marginBottom: 10,
  },
  photoTitle: {
    color: '#f2eee7',
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 8,
  },
  photoSub: {
    color: '#8b8988',
    fontSize: 14,
    lineHeight: 22,
    textAlign: 'center',
  },
  actions: {flexDirection: 'row', marginBottom: 20},
  secondaryButton: {
    flex: 1,
    height: 46,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#3a3a3a',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  secondaryText: {color: '#9a9897', fontSize: 16},
  primaryButton: {
    flex: 1,
    height: 46,
    borderRadius: 10,
    backgroundColor: '#e21c23',
    alignItems: 'center',
    justifyContent: 'center',
  },
  primaryText: {color: '#ffffff', fontSize: 16, fontWeight: '700'},
  summary: {
    borderWidth: 1,
    borderColor: '#571418',
    borderRadius: 12,
    padding: 16,
    backgroundColor: '#121212',
    marginBottom: 20,
  },
  summaryRow: {flexDirection: 'row', justifyContent: 'space-between', marginBottom: 18},
  summaryLabel: {color: '#8b8988', fontSize: 12, letterSpacing: 3, marginBottom: 6},
  summaryValue: {color: '#f3f3f3', fontSize: 16, fontWeight: '600'},
  findButton: {
    height: 44,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#c7252d',
    alignItems: 'center',
    justifyContent: 'center',
  },
  findText: {color: '#e0212a', fontSize: 16, fontWeight: '700'},
  carImage: {width: '100%', height: 130},
});
