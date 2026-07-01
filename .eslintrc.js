module.exports = {
  root: true,
  extends: '@react-native',
  rules: {
    'no-restricted-imports': [
      'error',
      {
        patterns: [
          {
            group: ['@/theme/colors'],
            message: 'Import Colors from "@/theme" instead.',
          },
          {
            group: ['@/theme/typography'],
            message: 'Import Typography from "@/theme" instead.',
          },
          {
            group: ['@/theme/responsive'],
            message: 'Import responsive utilities from "@/theme" instead.',
          },
          {
            group: ['@/theme/sizes'],
            message: 'Import Sizes from "@/theme" instead.',
          },
          {
            group: ['@/theme/components/button'],
            message: 'Import Button from "@/theme" instead.',
          },
          {
            group: ['@/components/atoms/AppIcon'],
            message: 'Import AppIcon from "@/components/atoms" instead.',
          },
          {
            group: ['@/components/atoms/AppText'],
            message: 'Import AppText from "@/components/atoms" instead.',
          },
          {
            group: ['@/components/atoms/AppButton'],
            message: 'Import AppButton from "@/components/atoms" instead.',
          }
        ],
      },
    ],
  },
};
