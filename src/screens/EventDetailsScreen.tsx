import React from 'react';
import {
  Alert,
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
import {events} from '../data/content';
import {RootStackParamList} from '../types';

type Props = NativeStackScreenProps<RootStackParamList, 'EventDetails'>;

export function EventDetailsScreen({navigation, route}: Props) {
  const insets = useSafeAreaInsets();
  const {reminders, setReminder} = useAppContext();
  const event = events.find(item => item.id === route.params.eventId) ?? events[0];
  const activeReminder = reminders[event.id];
  const hasReminder = activeReminder !== null && activeReminder !== undefined;

  return (
    <View style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{paddingBottom: insets.bottom + 80}}>
        <View style={[styles.header, {paddingTop: insets.top + 6}]}>
          <Pressable onPress={() => navigation.goBack()}>
            <Text style={styles.back}>‹</Text>
          </Pressable>
          <Text style={styles.headerTitle}>Event Details</Text>
        </View>
        <Image source={event.image} style={styles.image} />
        <View style={styles.content}>
          <Text style={styles.title}>{event.title}</Text>
          <Text style={styles.sub}>{event.location}</Text>
          <View style={styles.infoRow}>
            <View style={styles.infoCell}>
              <Text style={styles.label}>DATE</Text>
              <Text style={styles.value}>{event.date}</Text>
            </View>
            <View style={styles.divider} />
            <View style={styles.infoCell}>
              <Text style={styles.label}>STARTS</Text>
              <Text style={styles.value}>{event.time}</Text>
            </View>
            <View style={styles.divider} />
            <View style={styles.infoCell}>
              <Text style={styles.label}>DRESS CODE</Text>
              <Text style={styles.value}>{event.dressCode}</Text>
            </View>
          </View>
          <View style={styles.line} />
          <Text style={styles.description}>{event.fullDescription}</Text>
          <View style={styles.card}>
            <Text style={styles.label}>LOCATION</Text>
            <Text style={styles.cardTitle}>{event.location}</Text>
            <Text style={styles.cardSub}>{event.venue}</Text>
          </View>
          <Pressable
            onPress={() => {
              const nextValue = hasReminder ? null : 15;
              setReminder(event.id, nextValue);
              Alert.alert(
                hasReminder ? 'Reminder removed' : 'Reminder added',
                hasReminder
                  ? `${event.title} no longer has a reminder.`
                  : `${event.title} will remind you ${nextValue} minutes before start.`,
              );
            }}
            style={[styles.primaryButton, hasReminder && styles.primaryButtonActive]}>
            <Text style={styles.primaryText}>
              {hasReminder ? `Reminder Added · ${activeReminder} min` : 'Add 15 min reminder'}
            </Text>
          </Pressable>
          {hasReminder ? (
            <Text style={styles.helperText}>Tap again to remove reminder</Text>
          ) : null}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {flex: 1, backgroundColor: '#050505'},
  header: {
    paddingHorizontal: 24,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 14,
  },
  back: {color: '#ffffff', fontSize: 26, width: 24},
  headerTitle: {
    color: '#f4efe8',
    fontSize: 18,
    fontWeight: '600',
    marginLeft: 10,
  },
  image: {width: '100%', height: 244},
  content: {paddingHorizontal: 24, paddingTop: 20},
  title: {color: '#f2ede6', fontSize: 24, fontWeight: '600', marginBottom: 6},
  sub: {color: '#858382', fontSize: 16, marginBottom: 20},
  infoRow: {flexDirection: 'row', alignItems: 'stretch', marginBottom: 20},
  infoCell: {flex: 1},
  divider: {width: 1, backgroundColor: '#2a2a2a', marginHorizontal: 14},
  label: {color: '#8a8887', fontSize: 12, letterSpacing: 3, marginBottom: 10},
  value: {color: '#ffffff', fontSize: 14, lineHeight: 20},
  line: {height: 1, backgroundColor: '#252525', marginBottom: 18},
  description: {color: '#9c9b9a', fontSize: 16, lineHeight: 32, marginBottom: 20},
  card: {
    backgroundColor: '#171717',
    borderRadius: 12,
    padding: 18,
    marginBottom: 20,
  },
  cardTitle: {color: '#ffffff', fontSize: 22, fontWeight: '600', marginBottom: 4},
  cardSub: {color: '#777675', fontSize: 14},
  primaryButton: {
    backgroundColor: '#e21c23',
    borderRadius: 12,
    paddingVertical: 18,
    alignItems: 'center',
  },
  primaryButtonActive: {
    backgroundColor: '#0f6d36',
  },
  primaryText: {color: '#ffffff', fontSize: 16, fontWeight: '700'},
  helperText: {
    color: '#7f9b87',
    fontSize: 13,
    textAlign: 'center',
    marginTop: 10,
  },
});
