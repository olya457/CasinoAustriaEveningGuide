import React, {useState} from 'react';
import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import {NativeStackScreenProps} from '@react-navigation/native-stack';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {useAppContext} from '../context/AppContext';
import {venues} from '../data/content';
import {RootStackParamList} from '../types';

type Props = NativeStackScreenProps<RootStackParamList, 'VenueDetails'>;

export function VenueDetailsScreen({navigation, route}: Props) {
  const insets = useSafeAreaInsets();
  const venue = venues.find(item => item.id === route.params.venueId) ?? venues[0];
  const {booking, setBooking} = useAppContext();
  const initialDate = booking?.venueId === venue.id ? booking.date : venue.bookingDates[2];
  const initialTime = booking?.venueId === venue.id ? booking.time : venue.bookingTimes[2];
  const [date, setDate] = useState(initialDate);
  const [time, setTime] = useState(initialTime);
  const isConfirmed = booking?.venueId === venue.id && booking.date === date && booking.time === time;

  return (
    <View style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{paddingBottom: insets.bottom + 40}}>
        <View style={[styles.header, {paddingTop: insets.top + 6}]}>
          <Pressable onPress={() => navigation.goBack()}>
            <Text style={styles.back}>‹</Text>
          </Pressable>
          <Text style={styles.title}>{venue.title}</Text>
        </View>
        <Image source={venue.image} style={styles.image} />
        <View style={styles.content}>
          <View style={styles.rowTop}>
            <Text style={styles.name}>{venue.title}</Text>
            <Text style={styles.hours}>{venue.hours}</Text>
          </View>
          <Text style={styles.description}>{venue.fullDescription}</Text>
          <View style={styles.line} />
          <Text style={styles.sectionTitle}>Reserve a Session</Text>
          <Text style={styles.label}>DATE</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.horizontal}>
            {venue.bookingDates.map(item => (
              <Pressable
                key={item}
                onPress={() => setDate(item)}
                style={[styles.option, date === item && styles.optionActive]}>
                <Text style={[styles.optionText, date === item && styles.optionTextActive]}>
                  {item}
                </Text>
              </Pressable>
            ))}
          </ScrollView>
          <Text style={styles.label}>TIME</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.horizontal}>
            {venue.bookingTimes.map(item => (
              <Pressable
                key={item}
                onPress={() => setTime(item)}
                style={[styles.option, time === item && styles.optionActive]}>
                <Text style={[styles.optionText, time === item && styles.optionTextActive]}>
                  {item}
                </Text>
              </Pressable>
            ))}
          </ScrollView>
          {isConfirmed ? (
            <View style={styles.successBox}>
              <Text style={styles.successTitle}>Booking Confirmed</Text>
              <Text style={styles.successSub}>
                {date} · {time}
              </Text>
            </View>
          ) : (
            <Pressable
              onPress={() => setBooking({venueId: venue.id, date, time})}
              style={styles.button}>
              <Text style={styles.buttonText}>Confirm Booking</Text>
            </Pressable>
          )}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {flex: 1, backgroundColor: '#050505'},
  header: {paddingHorizontal: 24, flexDirection: 'row', alignItems: 'center', marginBottom: 14},
  back: {color: '#ffffff', fontSize: 26, width: 24},
  title: {color: '#f4efe8', fontSize: 18, fontWeight: '600', marginLeft: 10},
  image: {width: '100%', height: 244},
  content: {paddingHorizontal: 24, paddingTop: 20},
  rowTop: {flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14},
  name: {color: '#f4efe8', fontSize: 24, fontWeight: '600'},
  hours: {color: '#898786', fontSize: 16},
  description: {color: '#9e9d9c', fontSize: 16, lineHeight: 34, marginBottom: 18},
  line: {height: 1, backgroundColor: '#252525', marginBottom: 18},
  sectionTitle: {color: '#ffffff', fontSize: 18, fontWeight: '600', marginBottom: 16},
  label: {color: '#8b8988', fontSize: 12, letterSpacing: 3, marginBottom: 10},
  horizontal: {marginBottom: 18},
  option: {
    minWidth: 74,
    height: 48,
    borderRadius: 6,
    backgroundColor: '#212121',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
    paddingHorizontal: 14,
  },
  optionActive: {backgroundColor: '#e21c23'},
  optionText: {color: '#8f8d8c', fontSize: 16},
  optionTextActive: {color: '#ffffff', fontWeight: '700'},
  button: {
    backgroundColor: '#e21c23',
    borderRadius: 12,
    paddingVertical: 18,
    alignItems: 'center',
    marginTop: 8,
  },
  buttonText: {color: '#ffffff', fontSize: 16, fontWeight: '700'},
  successBox: {
    backgroundColor: '#0d2f17',
    borderWidth: 1,
    borderColor: '#246838',
    borderRadius: 12,
    paddingVertical: 18,
    alignItems: 'center',
    marginTop: 8,
  },
  successTitle: {color: '#72c584', fontSize: 16, fontWeight: '700', marginBottom: 6},
  successSub: {color: '#99bca3', fontSize: 15},
});
