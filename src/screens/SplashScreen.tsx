import React, {useEffect, useRef} from 'react';
import {
  Animated,
  Easing,
  ImageBackground,
  StyleSheet,
  View,
} from 'react-native';
import {NativeStackScreenProps} from '@react-navigation/native-stack';
import {splashBackground} from '../data/content';
import {RootStackParamList} from '../types';

type Props = NativeStackScreenProps<RootStackParamList, 'Splash'>;

export function SplashScreen({navigation}: Props) {
  const boxOne = useRef(new Animated.Value(0.2)).current;
  const boxTwo = useRef(new Animated.Value(0.2)).current;
  const boxThree = useRef(new Animated.Value(0.2)).current;
  const values = [boxOne, boxTwo, boxThree];

  useEffect(() => {
    const animations = values.map((value, index) =>
      Animated.loop(
        Animated.sequence([
          Animated.delay(index * 250),
          Animated.timing(value, {
            toValue: 1,
            duration: 700,
            easing: Easing.inOut(Easing.ease),
            useNativeDriver: true,
          }),
          Animated.timing(value, {
            toValue: 0.2,
            duration: 700,
            easing: Easing.inOut(Easing.ease),
            useNativeDriver: true,
          }),
        ]),
      ),
    );

    animations.forEach(animation => animation.start());
    const timer = setTimeout(() => navigation.replace('Onboarding'), 4000);

    return () => {
      animations.forEach(animation => animation.stop());
      clearTimeout(timer);
    };
  }, [navigation, values]);

  return (
    <ImageBackground source={splashBackground} resizeMode="cover" style={styles.background}>
      <View style={styles.overlay} />
      <View style={styles.loaderWrap}>
        <View style={styles.loader}>
          {values.map((value, index) => (
            <Animated.View
              key={index}
              style={[
                styles.box,
                {
                  opacity: value,
                  transform: [
                    {
                      scale: value.interpolate({
                        inputRange: [0.2, 1],
                        outputRange: [0.96, 1.06],
                      }),
                    },
                  ],
                },
              ]}
            />
          ))}
        </View>
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
    backgroundColor: '#000000',
    justifyContent: 'flex-end',
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.18)',
  },
  loaderWrap: {
    paddingBottom: 40,
    alignItems: 'center',
  },
  loader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginLeft: -13,
  },
  box: {
    marginLeft: 13,
    backgroundColor: '#111111',
    shadowColor: '#000000',
    shadowOpacity: 0.6,
    shadowRadius: 3,
    shadowOffset: {width: 0, height: 2},
    borderRadius: 99,
    height: 16,
    width: 32,
  },
});
