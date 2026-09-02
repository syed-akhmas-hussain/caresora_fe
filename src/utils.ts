import { RefObject } from 'react';
import { FieldErrors, FieldPath, FieldValues } from 'react-hook-form';
import { Platform } from 'react-native';
import { Asset, launchImageLibrary } from 'react-native-image-picker';
import { Media } from './types/types';
import { KeyboardAwareScrollViewRef } from 'react-native-keyboard-controller';
import { FileConfig } from './components/molecules/inputs/special';

export const isIos = Platform.OS === 'ios';
export const isAndroid = Platform.OS === 'android';
export const currentDateAndTime = (): string => new Date().toLocaleString();
export const currentTimeInUtc = (): string => new Date().toISOString();
export const formatDateTime = (
  mode: 'date' | 'time' | 'datetime',
  date: Date,
) => {
  return mode === 'date'
    ? date.toLocaleDateString()
    : mode === 'time'
    ? date.toLocaleTimeString()
    : date.toLocaleString();
};
export const formatFieldLabel = (name: string): string => {
  return name
    .replace(/([a-z])([A-Z])/g, '$1 $2') // camelCase
    .replace(/[_-]+/g, ' ') // snake_case / kebab-case
    .replace(/\s+/g, ' ') // multiple spaces
    .trim()
    .replace(/\b\w/g, char => char.toUpperCase());
};
export const onErrorGeneral = <TFieldValues extends FieldValues>(
  errors: FieldErrors<TFieldValues>,
  fieldPositions: RefObject<Record<string, number>>,
  scrollRef: RefObject<KeyboardAwareScrollViewRef | null>,
) => {
  const firstError = Object.keys(errors)[0] as FieldPath<TFieldValues>;
  if (!firstError) return;
  const y = fieldPositions.current[firstError];

  if (!y) return;
  scrollRef.current?.scrollTo({
    y,
    animated: true,
  });
};

const DEFAULT_ALLOWED_MIME_TYPES = ['image/jpeg', 'image/png', 'image/webp'];

export const extractMediaProperties = (asset: Asset) => {
  const {
    uri,
    type: mimeType,
    fileName: name,
    fileSize: size,
    width,
    height,
  } = asset;
  if (!uri) return { error: `${name ?? 'File'} has an invalid URI.` };
  return {
    file: {
      uri,
      mimeType,
      name,
      size,
      width,
      height,
    },
  };
};
export type FileInputItem = {
  file?: Media;
  error?: string;
};
export const normalizeMedia = (assets: Asset[]) =>
  assets.map(asset => extractMediaProperties(asset));

export const validateFileSize = (
  file: Media,
  allowedSize: number = 5 * 1024 * 1024,
): string | undefined => {
  if (file?.size === null) {
    return 'Invalid file size';
  }
  if (file.size && file.size > allowedSize) {
    return `${file.name ?? 'File'} is larger than the allowed size.`;
  }

  return undefined;
};

export const validateFileMimeType = (
  file: Media,
  allowedMimeTypes: string[] = DEFAULT_ALLOWED_MIME_TYPES,
): string | undefined => {
  if (!file.mimeType) {
    return 'Invalid file type';
  }

  if (!allowedMimeTypes.includes(file.mimeType)) {
    return `${file.name ?? 'File'} ${
      file.mimeType
    } is not a supported file type.`;
  }

  return undefined;
};

export const validateFile = (
  item: Media | FileInputItem,
  config: FileConfig,
): FileInputItem => {
  const file = isMedia(item) ? item : item.file;

  if (!file) {
    return {
      error: 'Invalid file',
    };
  }

  const sizeError = validateFileSize(file, config.maxSize);

  if (sizeError) {
    return { file, error: sizeError };
  }

  const mimeTypeError = validateFileMimeType(file, config.acceptedTypes);

  if (mimeTypeError) {
    return { file, error: mimeTypeError };
  }

  return { file };
};
export const onUploadPress = async (
  config: FileConfig,
): Promise<FileInputItem[] | undefined> => {
  const result = await launchImageLibrary({
    mediaType: 'photo',
    selectionLimit: config.maxFiles,
  });
  const { didCancel, assets } = result;
  if (didCancel) return;
  if (!assets) return [{ error: 'No file is present' }];
  if (assets.length > (config.maxFiles ?? 1)) {
    return [
      {
        error: `maximum no. of files allowed ${config.maxFiles ?? 1}`,
      },
    ];
  }
  const normalizedAsset = normalizeMedia(assets);

  return normalizedAsset.map(file => validateFile(file, config));
};
const isMedia = (item: Media | FileInputItem): item is Media => {
  return 'uri' in item;
};
export const filterFilesAndErrors = (assest: FileInputItem[]) => {
  const files = assest.filter(item => !!item.file).map(item => item.file);
  const errors = assest
    .filter(err => !!err.error)
    .map(item => item.error)
    .join('\n');
  return {
    files,
    errors,
  };
};
