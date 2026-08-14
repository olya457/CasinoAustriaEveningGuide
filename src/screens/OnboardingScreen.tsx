import React, {useRef, useState} from 'react';
import {
  Animated,
  Dimensions,
  FlatList,
  Image,
  NativeScrollEvent,
  NativeSyntheticEvent,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import {NativeStackScreenProps} from '@react-navigation/native-stack';
import {onboardingSlides} from '../data/content';
import {RootStackParamList} from '../types';

type Props = NativeStackScreenProps<RootStackParamList, 'Onboarding'>;

const {width, height} = Dimensions.get('window');

export function OnboardingScreen({navigation}: Props) {
  const [index, setIndex] = useState(0);
  const fade = useRef(new Animated.Value(1)).current;
  const listRef = useRef<FlatList<(typeof onboardingSlides)[number]>>(null);

  const onScrollEnd = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    const nextIndex = Math.round(event.nativeEvent.contentOffset.x / width);
    setIndex(nextIndex);
    Animated.sequence([
      Animated.timing(fade, {toValue: 0.85, duration: 120, useNativeDriver: true}),
      Animated.timing(fade, {toValue: 1, duration: 220, useNativeDriver: true}),
    ]).start();
  };

  const handleNext = () => {
    if (index === onboardingSlides.length - 1) {
      navigation.replace('MainTabs');
      return;
    }
    listRef.current?.scrollToIndex({index: index + 1, animated: true});
    setIndex(current => current + 1);
  };

  return (
    <View style={styles.container}>
      <Animated.View style={{flex: 1, opacity: fade}}>
        <FlatList
          ref={listRef}
          data={onboardingSlides}
          keyExtractor={item => item.id}
          horizontal
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          onMomentumScrollEnd={onScrollEnd}
          renderItem={({item}) => (
            <View style={styles.slide}>
              <Image source={item.image} style={styles.image} />
              <View style={styles.card}>
                <View style={styles.line} />
                <Text style={styles.title}>{item.title}</Text>
                <Text style={styles.description}>{item.description}</Text>
                <Pressable onPress={handleNext} style={styles.button}>
                  <Text style={styles.buttonText}>Get Started</Text>
                </Pressable>
              </View>
            </View>
          )}
        />
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#050505',
  },
  slide: {
    width,
    paddingTop: 48,
    paddingHorizontal: 14,
    paddingBottom: 24,
  },
  image: {
    width: '100%',
    height: Math.min(height * 0.5, 420),
    borderTopLeftRadius: 8,
    borderTopRightRadius: 8,
  },
  card: {
    flex: 1,
    backgroundColor: '#0a0a0a',
    paddingHorizontal: 20,
    paddingTop: 18,
    paddingBottom: 22,
  },
  line: {
    width: 32,
    height: 2,
    backgroundColor: '#df1f26',
    marginBottom: 18,
  },
  title: {
    color: '#f3efe8',
    fontSize: width < 360 ? 34 : 38,
    lineHeight: width < 360 ? 38 : 42,
    fontWeight: '600',
    marginBottom: 18,
  },
  description: {
    color: '#8d8b8a',
    fontSize: 15,
    lineHeight: 28,
    flex: 1,
  },
  button: {
    backgroundColor: '#e11922',
    borderRadius: 10,
    height: 56,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '700',
  },
});
