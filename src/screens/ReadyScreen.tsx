import React from 'react';
import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import {BottomTabScreenProps} from '@react-navigation/bottom-tabs';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {useAppContext} from '../context/AppContext';
import {readyChecklist, readyLooks} from '../data/content';
import {TabParamList} from '../types';

type Props = BottomTabScreenProps<TabParamList, 'Ready'>;

const orderedLookIds = [
  'casual',
  'dinner',
  'show',
  'date',
  'vip',
  'celebration',
];

export function ReadyScreen({}: Props) {
  const insets = useSafeAreaInsets();
  const {readyLook, readyItems, setReadyLook, toggleReadyItem} = useAppContext();
  const look = readyLooks.find(item => item.id === readyLook) ?? readyLooks[0];
  const orderedLooks = orderedLookIds
    .map(id => readyLooks.find(item => item.id === id))
    .filter(Boolean);

  return (
    <View style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{paddingTop: insets.top + 10, paddingBottom: insets.bottom + 120}}>
        <View style={styles.content}>
          <Text style={styles.title}>Evening Ready</Text>
          <Text style={styles.subtitle}>
            {readyItems.length} of {readyChecklist.length} items ready
          </Text>

          <View style={styles.tags}>
            {orderedLooks.map(item => {
              const active = item.id === readyLook;
              return (
                <Pressable
                  key={item.id}
                  onPress={() => setReadyLook(item.id)}
                  style={[styles.tag, active && styles.tagActive]}>
                  <Text style={[styles.tagText, active && styles.tagTextActive]}>
                    {item.label}
                  </Text>
                </Pressable>
              );
            })}
          </View>

          <Text style={styles.label}>SUGGESTED LOOK</Text>
          <Image source={look.image} style={styles.lookImage} resizeMode="contain" />
          <Text style={styles.caption}>{look.caption}</Text>
          <View style={styles.line} />
          <Text style={styles.sectionTitle}>Ready Checklist</Text>
          {readyChecklist.map(item => {
            const checked = readyItems.includes(item);
            return (
              <Pressable key={item} onPress={() => toggleReadyItem(item)} style={styles.checkRow}>
                <View style={[styles.checkBox, checked && styles.checkBoxActive]}>
                  {checked ? <Text style={styles.tick}>✓</Text> : null}
                </View>
                <Text style={[styles.checkText, checked && styles.checkTextActive]}>{item}</Text>
              </Pressable>
            );
          })}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {flex: 1, backgroundColor: '#050505'},
  content: {paddingHorizontal: 24},
  title: {color: '#f2eee7', fontSize: 28, fontWeight: '600', marginBottom: 6},
  subtitle: {color: '#8e8c8b', fontSize: 16, marginBottom: 18},
  tags: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 18,
  },
  tag: {
    width: '31%',
    minHeight: 46,
    borderRadius: 23,
    backgroundColor: '#202020',
    paddingHorizontal: 10,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
  },
  tagActive: {backgroundColor: '#e21c23'},
  tagText: {color: '#8d8b8a', fontSize: 15, textAlign: 'center'},
  tagTextActive: {color: '#ffffff', fontWeight: '700'},
  label: {color: '#8b8988', fontSize: 12, letterSpacing: 3, marginBottom: 12},
  lookImage: {
    width: '100%',
    height: 204,
    borderRadius: 10,
    backgroundColor: '#ebebeb',
    marginBottom: 8,
  },
  caption: {color: '#9e9e9e', fontSize: 14, textAlign: 'center', marginBottom: 20},
  line: {height: 1, backgroundColor: '#252525', marginBottom: 18},
  sectionTitle: {color: '#f7f7f7', fontSize: 18, fontWeight: '600', marginBottom: 12},
  checkRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#212121',
  },
  checkBox: {
    width: 20,
    height: 20,
    borderRadius: 4,
    borderWidth: 1,
    borderColor: '#575757',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },
  checkBoxActive: {backgroundColor: '#e21c23', borderColor: '#e21c23'},
  tick: {color: '#ffffff', fontSize: 12, fontWeight: '700'},
  checkText: {color: '#8d8c8b', fontSize: 16},
  checkTextActive: {color: '#f2f2f2'},
});
