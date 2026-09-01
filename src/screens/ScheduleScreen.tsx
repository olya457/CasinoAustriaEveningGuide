import React, {useState} from 'react';
import {
  Image,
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
import {useAppContext} from '../context/AppContext';
import {events, weekDays} from '../data/content';
import {RootStackParamList, TabParamList} from '../types';

type Props = CompositeScreenProps<
  BottomTabScreenProps<TabParamList, 'Schedule'>,
  NativeStackScreenProps<RootStackParamList>
>;

export function ScheduleScreen({}: Props) {
  const navigation = useNavigation<NativeStackScreenProps<RootStackParamList>['navigation']>();
  const insets = useSafeAreaInsets();
  const {reminders, setReminder} = useAppContext();
  const [selectedDayIndex, setSelectedDayIndex] = useState(4);
  const selectedEvent = events[selectedDayIndex] ?? events[0];

  return (
    <View style={styles.container}>
      <ScrollView
        contentContainerStyle={{
          paddingTop: insets.top + 10,
          paddingBottom: insets.bottom + 160,
        }}
        showsVerticalScrollIndicator={false}>
        <View style={styles.content}>
          <Text style={styles.kicker}>AUGUST 2026</Text>
          <Text style={styles.title}>Evening Schedule</Text>

          <View style={styles.daysRow}>
            {weekDays.map((day, index) => {
              const isActive = index === selectedDayIndex;
              return (
                <Pressable
                  key={day.day}
                  onPress={() => setSelectedDayIndex(index)}
                  style={[styles.dayCard, isActive && styles.dayCardActive]}>
                  <Text style={[styles.dayLabel, isActive && styles.dayActiveText]}>
                    {day.label}
                  </Text>
                  <Text style={[styles.dayNumber, isActive && styles.dayActiveNumber]}>
                    {day.day}
                  </Text>
                  {isActive ? <View style={styles.dayDot} /> : null}
                </Pressable>
              );
            })}
          </View>

          <Text style={styles.sectionLabel}>
            {selectedDayIndex === 4
              ? 'TODAY&apos;S SCHEDULE'
              : `${weekDays[selectedDayIndex]?.label.toUpperCase() || ''} SCHEDULE`}
          </Text>

          <Pressable
            style={styles.featureCard}
            onPress={() => navigation.navigate('EventDetails', {eventId: selectedEvent.id})}>
            <Image source={selectedEvent.image} style={styles.featureImage} />
            {selectedEvent.stops.map((stop, index) => {
              const activeReminder = reminders[selectedEvent.id];
              const isHighlighted = stop.id === 'casino-floor-experience' || index === 4;
              return (
                <View key={stop.id} style={styles.timelineRow}>
                  <View style={styles.timelineWrap}>
                    <View
                      style={[
                        styles.timelineDot,
                        isHighlighted && {backgroundColor: '#e21c23'},
                      ]}
                    />
                    {index !== selectedEvent.stops.length - 1 ? (
                      <View style={styles.timelineLine} />
                    ) : null}
                  </View>
                  <View style={styles.timelineInfo}>
                    <Text style={styles.timeText}>{stop.time}</Text>
                    <Text style={styles.stopTitle}>{stop.title}</Text>
                    <Text style={styles.stopLocation}>{stop.location}</Text>
                  </View>
                  <Pressable
                    onPress={() =>
                      setReminder(
                        selectedEvent.id,
                        activeReminder === 15 ? 30 : activeReminder === 30 ? 60 : activeReminder === 60 ? null : 15,
                      )
                    }
                    style={[
                      styles.reminderButton,
                      isHighlighted && activeReminder ? styles.reminderButtonActive : null,
                    ]}>
                    <Text
                      style={[
                        styles.reminderText,
                        isHighlighted && activeReminder ? styles.reminderTextActive : null,
                      ]}>
                      {activeReminder ? `🔔 ${activeReminder} min` : '🔔 No'}
                    </Text>
                  </Pressable>
                </View>
              );
            })}
          </Pressable>

          <Pressable
            onPress={() => navigation.navigate('UpcomingEvents')}
            style={styles.linkCard}>
            <View>
              <Text style={styles.linkTitle}>Upcoming Events</Text>
              <Text style={styles.linkSubtitle}>Browse all scheduled events</Text>
            </View>
            <Text style={styles.linkArrow}>›</Text>
          </Pressable>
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
  kicker: {
    color: '#838180',
    letterSpacing: 4,
    fontSize: 12,
    marginBottom: 10,
  },
  title: {
    color: '#f3efe8',
    fontSize: 28,
    fontWeight: '600',
    marginBottom: 22,
  },
  daysRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 24,
  },
  dayCard: {
    width: 42,
    height: 64,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  dayCardActive: {
    backgroundColor: '#160304',
  },
  dayLabel: {
    color: '#8c8a89',
    fontSize: 11,
    marginBottom: 8,
  },
  dayNumber: {
    color: '#ffffff',
    fontSize: 24,
  },
  dayActiveText: {
    color: '#f0d0d0',
  },
  dayActiveNumber: {
    color: '#e31d24',
  },
  dayDot: {
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: '#e31d24',
    marginTop: 4,
  },
  sectionLabel: {
    color: '#838180',
    letterSpacing: 4,
    fontSize: 12,
    marginBottom: 10,
  },
  featureCard: {
    marginBottom: 22,
  },
  featureImage: {
    width: '100%',
    height: 150,
    borderRadius: 4,
    marginBottom: 8,
  },
  timelineRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    minHeight: 78,
  },
  timelineWrap: {
    width: 18,
    alignItems: 'center',
  },
  timelineDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#393939',
    marginTop: 8,
  },
  timelineLine: {
    width: 1,
    flex: 1,
    backgroundColor: '#292929',
    marginTop: 5,
  },
  timelineInfo: {
    flex: 1,
    paddingLeft: 12,
  },
  timeText: {
    color: '#6f6e6d',
    fontSize: 14,
    marginBottom: 5,
  },
  stopTitle: {
    color: '#ffffff',
    fontSize: 17,
    marginBottom: 5,
  },
  stopLocation: {
    color: '#888786',
    fontSize: 15,
  },
  reminderButton: {
    backgroundColor: '#cbcbcb',
    borderRadius: 6,
    paddingHorizontal: 10,
    paddingVertical: 6,
    marginTop: 12,
  },
  reminderButtonActive: {
    backgroundColor: '#2b0608',
  },
  reminderText: {
    color: '#333333',
    fontSize: 12,
    fontWeight: '600',
  },
  reminderTextActive: {
    color: '#ff5458',
  },
  linkCard: {
    backgroundColor: '#121212',
    borderRadius: 14,
    paddingHorizontal: 18,
    paddingVertical: 18,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  linkTitle: {
    color: '#f6f6f6',
    fontSize: 21,
    marginBottom: 4,
  },
  linkSubtitle: {
    color: '#868585',
    fontSize: 14,
  },
  linkArrow: {
    color: '#8b8b8b',
    fontSize: 28,
  },
});
