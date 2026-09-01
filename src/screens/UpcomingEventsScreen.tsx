import React from 'react';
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
import {events} from '../data/content';
import {RootStackParamList} from '../types';

type Props = NativeStackScreenProps<RootStackParamList, 'UpcomingEvents'>;

export function UpcomingEventsScreen({navigation}: Props) {
  const insets = useSafeAreaInsets();

  return (
    <View style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{paddingTop: insets.top + 10, paddingBottom: insets.bottom + 80}}>
        <View style={styles.content}>
          <View style={styles.header}>
            <Pressable onPress={() => navigation.goBack()}>
              <Text style={styles.back}>‹</Text>
            </Pressable>
            <Text style={styles.title}>Upcoming Events</Text>
            <View style={{width: 24}} />
          </View>

          {events.map(event => (
            <Pressable
              key={event.id}
              onPress={() => navigation.navigate('EventDetails', {eventId: event.id})}
              style={styles.card}>
              <Image source={event.image} style={styles.image} />
              <View style={styles.cardBody}>
                <Text style={styles.cardTitle}>{event.title}</Text>
                <Text style={styles.cardSubtitle}>{event.shortDescription}</Text>
                <View style={styles.row}>
                  <Text style={styles.meta}>
                    {event.dateLabel} · {event.time}
                  </Text>
                  <Text style={styles.link}>Tap to open →</Text>
                </View>
              </View>
            </Pressable>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#050505',
  },
  content: {
    paddingHorizontal: 24,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 18,
  },
  back: {
    color: '#ffffff',
    fontSize: 26,
    width: 24,
  },
  title: {
    flex: 1,
    textAlign: 'center',
    color: '#f4efe8',
    fontSize: 18,
    fontWeight: '600',
  },
  card: {
    backgroundColor: '#151515',
    borderRadius: 10,
    overflow: 'hidden',
    marginBottom: 18,
  },
  image: {
    width: '100%',
    height: 148,
  },
  cardBody: {
    padding: 16,
  },
  cardTitle: {
    color: '#f4f4f4',
    fontSize: 18,
    marginBottom: 8,
  },
  cardSubtitle: {
    color: '#9c9b9a',
    fontSize: 14,
    lineHeight: 20,
    marginBottom: 14,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  meta: {
    color: '#828282',
    fontSize: 14,
  },
  link: {
    color: '#ef2f38',
    fontSize: 13,
  },
});
