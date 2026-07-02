import { ImagePlaceholder } from '@/assets/Icons/images';
import { moderateScale, Screen, Sizes, verticalScale } from '@/theme';
import { forwardRef, useCallback, useEffect, useRef, useState } from 'react';
import { Animated, Image, ImageProps, ImageSourcePropType } from 'react-native';
export interface AppImageProps extends ImageProps {
  radius?: Extract<keyof typeof Sizes, 'sm' | 'md' | 'lg' | 'xl'> | number;
  fallbackSource?: ImageSourcePropType;
  enableFade?: boolean;
  fadeDuration?: number;
}
const AnimatedImage = Animated.createAnimatedComponent(Image);
export const AppImage = forwardRef<Image, AppImageProps>(
  (
    {
      radius = 'md',
      fallbackSource = ImagePlaceholder,
      fadeDuration = 250,
      enableFade = true,
      style,
      ...props
    },
    ref,
  ) => {
    const [currentSource, setCurrentSource] = useState(
      props.source ?? fallbackSource,
    );

    useEffect(() => {
      setCurrentSource(props.source ?? fallbackSource);
    }, [props.source, fallbackSource]);

    const onError = useCallback<NonNullable<ImageProps['onError']>>(
      event => {
        if (currentSource !== fallbackSource) {
          setCurrentSource(fallbackSource);
        }

        props.onError?.(event);
      },
      [currentSource, fallbackSource, props.onError],
    );

    const resolvedRadius =
      typeof radius === 'number' ? moderateScale(radius) : moderateScale(Sizes[radius]);
    const opacity = useRef(new Animated.Value(enableFade ? 0 : 1)).current;

    const onLoad = useCallback<NonNullable<ImageProps['onLoad']>>(
      event => {
        if (enableFade) {
          Animated.timing(opacity, {
            toValue: 1,
            duration: fadeDuration,
            useNativeDriver: true,
          }).start();
        }

        props.onLoad?.(event);
      },
      [opacity, props.onLoad, fadeDuration, enableFade],
    );
    return (
      <AnimatedImage
        ref={ref}
        source={props.source ?? fallbackSource}
        style={[
          {
            width: '100%',
            height: verticalScale(Screen.height * 0.20),
            borderRadius: resolvedRadius,
          },
          style,
          { opacity },
        ]}
        onLoad={onLoad}
        onError={onError}
        {...props}
      />
    );
  },
);
AppImage.displayName = 'AppImage';
