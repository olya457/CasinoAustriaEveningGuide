import React, {useMemo, useState} from 'react';
import {
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import {BottomTabScreenProps} from '@react-navigation/bottom-tabs';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {useAppContext} from '../context/AppContext';
import {TabParamList} from '../types';

type Props = BottomTabScreenProps<TabParamList, 'MyEvening'>;

export function MyEveningScreen({}: Props) {
  const insets = useSafeAreaInsets();
  const {myEvening, addActivity, toggleActivity} = useAppContext();
  const [visible, setVisible] = useState(false);
  const [title, setTitle] = useState('');
  const [time, setTime] = useState('');

  const sorted = useMemo(
    () => [...myEvening].sort((a, b) => a.time.localeCompare(b.time)),
    [myEvening],
  );

  return (
    <View style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{paddingTop: insets.top + 10, paddingBottom: insets.bottom + 120}}>
        <View style={styles.content}>
          <Text style={styles.kicker}>FRIDAY</Text>
          <Text style={styles.title}>My Evening</Text>
          <Text style={styles.date}>August 14, 2026</Text>
          <View style={styles.timeline}>
            {sorted.map((item, index) => (
              <Pressable key={item.id} onPress={() => toggleActivity(item.id)} style={styles.row}>
                <View style={styles.left}>
                  <View
                    style={[
                      styles.dot,
                      item.status === 'done' && styles.dotDone,
                      item.status === 'highlight' && styles.dotHighlight,
                    ]}
                  />
                  {index !== sorted.length - 1 ? <View style={styles.line} /> : null}
                </View>
                <View style={styles.info}>
                  <Text style={styles.time}>{item.time}</Text>
                  <Text style={styles.itemTitle}>{item.title}</Text>
                  {item.reminderLabel ? <Text style={styles.reminder}>{item.reminderLabel}</Text> : null}
                </View>
              </Pressable>
            ))}
          </View>

          <Pressable onPress={() => setVisible(true)} style={styles.addButton}>
            <Text style={styles.addText}>＋ Add Activity</Text>
          </Pressable>
        </View>
      </ScrollView>

      <Modal visible={visible} animationType="slide" transparent onRequestClose={() => setVisible(false)}>
        <View style={styles.modalOverlay}>
          <View style={[styles.sheet, {paddingBottom: Math.max(insets.bottom, 24)}]}>
            <Text style={styles.sheetTitle}>Add Activity</Text>
            <Text style={styles.inputLabel}>TITLE</Text>
            <TextInput
              value={title}
              onChangeText={setTitle}
              placeholder="e.g. Private Game Session"
              placeholderTextColor="#6d6c6b"
              style={styles.input}
            />
            <Text style={styles.inputLabel}>TIME</Text>
            <TextInput
              value={time}
              onChangeText={setTime}
              placeholder="e.g. 22:00"
              placeholderTextColor="#6d6c6b"
              style={styles.input}
            />
            <View style={styles.sheetActions}>
              <Pressable onPress={() => setVisible(false)} style={styles.ghostButton}>
                <Text style={styles.ghostText}>Cancel</Text>
              </Pressable>
              <Pressable
                onPress={() => {
                  if (title.trim() && time.trim()) {
                    addActivity(title.trim(), time.trim());
                    setTitle('');
                    setTime('');
                    setVisible(false);
                  }
                }}
                style={styles.primaryButton}>
                <Text style={styles.primaryText}>Add</Text>
              </Pressable>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {flex: 1, backgroundColor: '#050505'},
  content: {paddingHorizontal: 24},
  kicker: {color: '#848281', letterSpacing: 4, fontSize: 12, marginBottom: 8},
  title: {color: '#f2eee7', fontSize: 28, fontWeight: '600', marginBottom: 6},
  date: {color: '#8b8a89', fontSize: 16, marginBottom: 24},
  timeline: {marginBottom: 28},
  row: {flexDirection: 'row', minHeight: 88},
  left: {width: 22, alignItems: 'center'},
  dot: {
    width: 18,
    height: 18,
    borderRadius: 9,
    borderWidth: 1,
    borderColor: '#444444',
    backgroundColor: '#050505',
    marginTop: 4,
  },
  dotDone: {backgroundColor: '#2d2d2d', borderColor: '#2d2d2d'},
  dotHighlight: {backgroundColor: '#050505', borderColor: '#050505'},
  line: {width: 1, flex: 1, backgroundColor: '#282828', marginTop: 6},
  info: {flex: 1, paddingLeft: 14},
  time: {color: '#7e7c7b', fontSize: 16, marginBottom: 6},
  itemTitle: {color: '#f7f7f7', fontSize: 18, marginBottom: 6},
  reminder: {color: '#df242a', fontSize: 14},
  addButton: {
    borderWidth: 1,
    borderColor: '#3b3b3b',
    borderRadius: 12,
    height: 54,
    alignItems: 'center',
    justifyContent: 'center',
  },
  addText: {color: '#b9b8b7', fontSize: 18},
  modalOverlay: {flex: 1, justifyContent: 'flex-end', backgroundColor: 'rgba(0,0,0,0.62)'},
  sheet: {
    backgroundColor: '#151515',
    borderTopLeftRadius: 22,
    borderTopRightRadius: 22,
    paddingHorizontal: 24,
    paddingTop: 24,
  },
  sheetTitle: {color: '#f5f5f5', fontSize: 20, fontWeight: '600', marginBottom: 24},
  inputLabel: {color: '#8b8988', fontSize: 12, letterSpacing: 3, marginBottom: 10},
  input: {
    height: 48,
    backgroundColor: '#242424',
    borderRadius: 8,
    paddingHorizontal: 14,
    color: '#ffffff',
    fontSize: 16,
    marginBottom: 18,
  },
  sheetActions: {flexDirection: 'row', justifyContent: 'space-between', marginTop: 8},
  ghostButton: {
    flex: 1,
    height: 52,
    borderWidth: 1,
    borderColor: '#404040',
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  ghostText: {color: '#a2a1a0', fontSize: 18},
  primaryButton: {
    flex: 1,
    height: 52,
    backgroundColor: '#e21c23',
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  primaryText: {color: '#ffffff', fontSize: 18, fontWeight: '700'},
});
