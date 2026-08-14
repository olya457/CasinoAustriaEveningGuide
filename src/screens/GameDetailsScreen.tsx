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
import {gameGuides} from '../data/content';
import {RootStackParamList} from '../types';

type Props = NativeStackScreenProps<RootStackParamList, 'GameDetails'>;

export function GameDetailsScreen({navigation, route}: Props) {
  const insets = useSafeAreaInsets();
  const game = gameGuides.find(item => item.id === route.params.gameId) ?? gameGuides[0];

  return (
    <View style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{paddingBottom: insets.bottom + 40}}>
        <View style={[styles.header, {paddingTop: insets.top + 6}]}>
          <Pressable onPress={() => navigation.goBack()}>
            <Text style={styles.back}>‹</Text>
          </Pressable>
          <Text style={styles.headerTitle}>{game.title}</Text>
        </View>
        <Image source={game.image} style={styles.image} />
        <View style={styles.content}>
          <View style={styles.line} />
          <Text style={styles.title}>{game.title}</Text>
          <Text style={styles.sub}>{game.beginnerLabel}</Text>
          {game.sections.map(section => (
            <View key={section.title} style={styles.section}>
              <View style={styles.separator} />
              <Text style={styles.sectionTitle}>{section.title}</Text>
              <Text style={styles.body}>{section.body}</Text>
            </View>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {flex: 1, backgroundColor: '#050505'},
  header: {paddingHorizontal: 24, flexDirection: 'row', alignItems: 'center', marginBottom: 14},
  back: {color: '#ffffff', fontSize: 26, width: 24},
  headerTitle: {color: '#f4efe8', fontSize: 18, fontWeight: '600', marginLeft: 10},
  image: {width: '100%', height: 236},
  content: {paddingHorizontal: 24, paddingTop: 18},
  line: {width: 30, height: 2, backgroundColor: '#df2027', marginBottom: 18},
  title: {color: '#f4efe8', fontSize: 26, fontWeight: '600', marginBottom: 4},
  sub: {color: '#8d8c8b', fontSize: 16, marginBottom: 10},
  section: {marginBottom: 8},
  separator: {height: 1, backgroundColor: '#252525', marginVertical: 16},
  sectionTitle: {color: '#f7f7f7', fontSize: 18, fontWeight: '600', marginBottom: 12},
  body: {color: '#9a9998', fontSize: 16, lineHeight: 32},
});
