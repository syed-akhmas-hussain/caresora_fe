import { ImagePlaceholder } from '@/assets/Icons/images';
import { Colors, moderateScale, Screen, Sizes, verticalScale } from '@/theme';
import {
  forwardRef,
  ReactNode,
  useCallback,
  useEffect,
  useRef,
  useState,
} from 'react';
import {
  Animated,
  Image,
  ImageProps,
  ImageSourcePropType,
  StyleSheet,
  View,
} from 'react-native';
export interface AppImageProps extends ImageProps {
  radius?: Extract<keyof typeof Sizes, 'sm' | 'md' | 'lg' | 'xl'> | number;
  fallbackSource?: ImageSourcePropType;
  fallbackComponent?: ReactNode;
  enableFade?: boolean;
  fadeDuration?: number;
}
const AnimatedImage = Animated.createAnimatedComponent(Image);
export const AppImage = forwardRef<Image, AppImageProps>(
  (
    {
      radius = 'md',
      fallbackSource = ImagePlaceholder,
      fallbackComponent,
      fadeDuration = 250,
      enableFade = true,
      style,
      resizeMode = 'contain',
      ...props
    },
    ref,
  ) => {
    const [hasError, setHasError] = useState(false);
    const { onError: propsOnError, onLoad: propsOnLoad, source } = props;
    const hasSource = Boolean(source);
    console.log('props.source:', JSON.stringify(props.source));
    useEffect(() => {
      setHasError(false);
    }, [source]);
    const displaySource = hasError ? fallbackSource : source ?? fallbackSource;
    const onError = useCallback<NonNullable<ImageProps['onError']>>(
      event => {
        setHasError(true);
        propsOnError?.(event);
      },
      [propsOnError],
    );

    const resolvedRadius =
      typeof radius === 'number'
        ? moderateScale(radius)
        : moderateScale(Sizes[radius]);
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

        propsOnLoad?.(event);
      },
      [opacity, propsOnLoad, fadeDuration, enableFade],
    );
    return (
      <View
        style={[
          styles.container,
          {
            borderRadius: resolvedRadius,
          },
          style,
        ]}
      >
        {fallbackComponent && !hasSource ? (
          <View style={styles.children}>{fallbackComponent}</View>
        ) : (
          <AnimatedImage
            ref={ref}
            {...props}
            source={displaySource}
            style={[
              styles.image,
              { opacity },
              hasSource && {
                resizeMode,
              },
            ]}
            onLoad={onLoad}
            onError={onError}
          />
        )}
      </View>
    );
  },
);
AppImage.displayName = 'AppImage';
const styles = StyleSheet.create({
  container: {
    width: '100%',
    height: verticalScale(Screen.height * 0.2),
    borderColor: Colors.semantic.border,
    borderWidth: 1,
    borderStyle: 'dashed',
    overflow: 'hidden',
  },
  image: {
    width: '100%',
    height: '100%',
    borderWidth: 0,
  },
  children: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
