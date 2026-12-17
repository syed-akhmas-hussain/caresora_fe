import { NativeStackHeaderProps } from '@react-navigation/native-stack';
import {
  AppColumn,
  AppIconButton,
  AppImage,
  AppPressableProps,
  AppRow,
  AppText,
} from '../atoms';
import { Colors, moderateScale, scale, Sizes, verticalScale } from '@/theme';
import { StyleSheet } from 'react-native';
import { CareSora } from '@/assets/Icons/images';
import { ReactNode } from 'react';
import { BottomTabHeaderProps } from '@react-navigation/bottom-tabs';

export type AppHeaderBaseProps = {
  headerRight?: ReactNode;
  headerFooter?: ReactNode;
  onPressOfBack?: AppPressableProps['onPress'];
};

const AppHeader = ({
  headerRight,
  headerFooter,
  onPressOfBack,
}: AppHeaderBaseProps) => {
  return (
    <AppColumn columnStyle={styles.container}>
      <AppRow justifyContent="space-between">
        <AppRow>
          {onPressOfBack && (
            <AppIconButton
              iconName="ChevronLeft"
              iconSize={24}
              onPress={onPressOfBack}
              borderless
            />
          )}
          <AppImage source={CareSora} style={styles.appIcon} />
          <AppText.LargeHeading>Care Sora</AppText.LargeHeading>
        </AppRow>
        {/* righticon */}
        <AppRow>{headerRight}</AppRow>
      </AppRow>
      {headerFooter && <AppColumn>{headerFooter}</AppColumn>}
    </AppColumn>
  );
};

type StackAppHeaderProps = AppHeaderBaseProps & NativeStackHeaderProps;

export const StackAppHeader = ({
  navigation,
  ...props
}: StackAppHeaderProps) => {
  const onPress = () => navigation.goBack();
  return <AppHeader {...props} onPressOfBack={props?.back && onPress} />;
};

type TabAppHeaderProps = AppHeaderBaseProps & BottomTabHeaderProps;

export const TabAppHeader = (props: TabAppHeaderProps) => {
  return <AppHeader {...props} />;
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.surface,
    alignItems: 'flex-start',
    paddingHorizontal: scale(Sizes._2xs),
    paddingVertical: verticalScale(Sizes.sm),
    borderBottomLeftRadius: moderateScale(Sizes.lg),
    borderBottomRightRadius: moderateScale(Sizes.lg),
  },
  appIcon: {
    height: 56,
    width: 56,
  },
});
