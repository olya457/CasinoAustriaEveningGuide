import React from 'react';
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
import {gameGuides} from '../data/content';
import {RootStackParamList, TabParamList} from '../types';

type Props = CompositeScreenProps<
  BottomTabScreenProps<TabParamList, 'Games'>,
  NativeStackScreenProps<RootStackParamList>
>;

export function GamesScreen({}: Props) {
  const navigation = useNavigation<NativeStackScreenProps<RootStackParamList>['navigation']>();
  const insets = useSafeAreaInsets();
  const featured = gameGuides[0];
  const others = gameGuides.slice(1);

  return (
    <View style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{paddingTop: insets.top + 10, paddingBottom: insets.bottom + 160}}>
        <View style={styles.content}>
          <Text style={styles.kicker}>BEGINNER FRIENDLY</Text>
          <Text style={styles.title}>Game Guide</Text>
          <Text style={styles.label}>FEATURED GUIDE</Text>
          <View style={styles.card}>
            <Image source={featured.image} style={styles.hero} />
            <View style={styles.line} />
            <Text style={styles.cardTitle}>{featured.title}</Text>
            <Text style={styles.cardText}>{featured.shortDescription}</Text>
            <Pressable
              onPress={() => navigation.navigate('GameDetails', {gameId: featured.id})}
              style={styles.button}>
              <Text style={styles.buttonText}>Read Guide</Text>
            </Pressable>
          </View>

          {others.map(game => (
            <Pressable
              key={game.id}
              onPress={() => navigation.navigate('GameDetails', {gameId: game.id})}
              style={styles.listCard}>
              <Image source={game.image} style={styles.listImage} />
              <View style={styles.listBody}>
                <Text style={styles.listTitle}>{game.title}</Text>
                <Text style={styles.listSub}>{game.beginnerLabel}</Text>
              </View>
            </Pressable>
          ))}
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
  label: {color: '#8b8988', fontSize: 12, letterSpacing: 3, marginBottom: 12},
  card: {backgroundColor: '#171717', borderRadius: 10, paddingBottom: 18, marginBottom: 18, overflow: 'hidden'},
  hero: {width: '100%', height: 220},
  line: {width: 28, height: 2, backgroundColor: '#df2027', marginTop: 16, marginLeft: 20, marginBottom: 16},
  cardTitle: {color: '#f4efe8', fontSize: 30, fontWeight: '600', marginHorizontal: 20, marginBottom: 12},
  cardText: {color: '#8b8a89', fontSize: 16, lineHeight: 30, marginHorizontal: 20, marginBottom: 20},
  button: {
    backgroundColor: '#e21c23',
    borderRadius: 10,
    height: 54,
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: 20,
  },
  buttonText: {color: '#ffffff', fontSize: 16, fontWeight: '700'},
  listCard: {backgroundColor: '#171717', borderRadius: 10, overflow: 'hidden', marginBottom: 14},
  listImage: {width: '100%', height: 120},
  listBody: {padding: 16},
  listTitle: {color: '#f4efe8', fontSize: 20, fontWeight: '600', marginBottom: 4},
  listSub: {color: '#8d8c8b', fontSize: 14},
});
