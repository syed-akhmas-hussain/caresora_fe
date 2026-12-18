import { CareSora } from '@/assets/Icons/images';
import { AppImage } from '@/components/atoms';
import { moderateScale } from '@/theme';
import React, { useEffect, useRef } from 'react';
import { Animated, View, StyleSheet, Text } from 'react-native';
export type SplashScreenProps = {
  onAnimationComplete: () => void;
};
export const SplashScreen = ({ onAnimationComplete }: SplashScreenProps) => {
  const opacity = useRef(new Animated.Value(0)).current;
  const scale = useRef(new Animated.Value(0.85)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(opacity, {
        toValue: 1,
        duration: 1800,
        useNativeDriver: true,
      }),
      Animated.spring(scale, {
        toValue: 1,
        useNativeDriver: true,
      }),
    ]).start(({ finished }) => {
      if (finished) onAnimationComplete();
    });
  }, [opacity, scale, onAnimationComplete]);

  return (
    <View style={styles.container}>
      <Animated.View
        style={{
          opacity,
          transform: [{ scale }],
        }}
      >
        <AppImage source={CareSora} style={styles.logo} />
        <Text style={styles.subtitle}>Care that feels like home.</Text>
      </Animated.View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#E2E8F0',
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 30,
    fontWeight: '700',
    color: '#183B56',
    marginTop: 16,
  },
  subtitle: {
    fontSize: 14,
    color: '#526779',
    marginTop: 8,
  },
  logo: {
    height: moderateScale(100),
    width: moderateScale(100),
  },
  animatedView: {
    alignItems: 'center',
  },
});
