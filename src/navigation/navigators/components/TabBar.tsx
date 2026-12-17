import { StyleSheet, View } from 'react-native';
import { useLinkBuilder, useTheme } from '@react-navigation/native';
import { Text, PlatformPressable } from '@react-navigation/elements';
import { BottomTabBarProps } from '@react-navigation/bottom-tabs';
import { IconName } from '@/assets/Icons/svg';
import { AppIcon } from '@/components/atoms';
import { Sizes, verticalScale } from '@/theme';
import { Colors, moderateScale } from '@/theme';
import { appendOpacity } from '@/utils/utils';
import { BlurView } from '@react-native-community/blur';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export const TabBar = ({
  state,
  descriptors,
  navigation,
}: BottomTabBarProps) => {
  const { colors } = useTheme();
  const { buildHref } = useLinkBuilder();
  const { bottom } = useSafeAreaInsets();
  const iconMap: Record<string, IconName> = {
    LogBook: 'Log',
    Inventory: 'Inventory',
    Staff: 'Staff',
    Finance: 'Finance',
    Settings: 'Settings',
  };

  return (
    <View style={[styles.parent, { bottom }]}>
      <BlurView
        style={styles.absolute}
        blurType="light"
        blurAmount={5}
        reducedTransparencyFallbackColor="white"
      />
      <View style={styles.child}>
        {state.routes.map((route, index) => {
          const { options } = descriptors[route.key];
          const label =
            options.tabBarLabel !== undefined &&
            typeof options.tabBarLabel === 'string'
              ? options.tabBarLabel
              : options?.title ?? route?.name;

          const isFocused = state.index === index;

          const iconName = iconMap[route.name] || 'Log';

          const onPress = () => {
            const event = navigation.emit({
              type: 'tabPress',
              target: route.key,
              canPreventDefault: true,
            });

            if (!isFocused && !event.defaultPrevented) {
              navigation.navigate(route.name, route.params);
            }
          };

          const onLongPress = () => {
            navigation.emit({
              type: 'tabLongPress',
              target: route.key,
            });
          };

          return (
            <PlatformPressable
              key={route.key}
              href={buildHref(route.name, route.params)}
              accessibilityState={isFocused ? { selected: true } : {}}
              accessibilityLabel={options.tabBarAccessibilityLabel}
              testID={options.tabBarButtonTestID}
              onPress={onPress}
              onLongPress={onLongPress}
              style={styles.tabView}
            >
              <AppIcon
                name={iconName}
                size={Sizes.xl}
                color={isFocused ? colors.background : colors.text}
              />
              <Text
                style={{ color: isFocused ? colors.background : colors.text }}
              >
                {label}
              </Text>
            </PlatformPressable>
          );
        })}
      </View>
    </View>
  );
};
const styles = StyleSheet.create({
  parent: {
    position: 'absolute',
    left: moderateScale(Sizes._2xs),
    right: moderateScale(Sizes._2xs),
    borderRadius: moderateScale(Sizes._3xl),
    overflow: 'hidden',
  },
  child: {
    flexDirection: 'row',
    backgroundColor: appendOpacity(Colors.primary, 0.45),
    padding: moderateScale(Sizes.sm),
    borderRadius: moderateScale(Sizes._3xl),
    minHeight: verticalScale(Sizes._7xl),
  },
  tabView: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  absolute: StyleSheet.absoluteFill,
});
