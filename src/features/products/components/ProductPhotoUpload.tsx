
import React from 'react';
import {
  View,
  Image,
  Pressable,
  Alert,
} from 'react-native';

import * as ImagePicker from 'expo-image-picker';

import { AppText } from '../../../components/ui';
import { Camera, ImagePlus, Pencil } from 'lucide-react-native';

interface Props {
  imageUri?: string;
  onImageSelected: (uri: string) => void;
}

export default function ProductPhotoUpload({
  imageUri,
  onImageSelected,
}: Props) {
  const pickImage = async () => {
    const permission =
      await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (!permission.granted) {
      Alert.alert(
        'Permission required',
        'Allow access to your photos to select a product image.',
      );
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.8,
    });

    if (!result.canceled && result.assets[0]) {
      onImageSelected(result.assets[0].uri);
    }
  };

  return (
    <View className="rounded-2xl bg-white p-4 gap-4">
      <View className="flex-row items-center justify-between">
        <View className="flex-row items-center gap-3">
          <View className="h-9 w-9 items-center justify-center rounded-xl bg-green-100">
            <Camera size={19} color="#14532D" />
          </View>

          <AppText variant="titleMd">
            Product Photo
          </AppText>
        </View>

        <AppText variant="bodySm" color="textSecondary">
          Optional
        </AppText>
      </View>

      <Pressable
        onPress={pickImage}
        className="h-40 overflow-hidden items-center justify-center rounded-xl bg-[#F1F5F0]"
      >
        {imageUri ? (
          <>
            <Image
              source={{ uri: imageUri }}
              className="h-full w-full"
              resizeMode="cover"
            />

            <View className="absolute bottom-2 right-2 flex-row items-center gap-2 rounded-full bg-white px-3 py-2">
              <Pencil size={14} color="#14532D" />
              <AppText variant="labelSm" color="primary">
                Change
              </AppText>
            </View>
          </>
        ) : (
          <View className="items-center gap-2">
            <View className="h-12 w-12 items-center justify-center rounded-full bg-white">
              <ImagePlus size={23} color="#14532D" />
            </View>

            <AppText variant="labelLg" color="primary">
              Tap to upload photo
            </AppText>

            <AppText variant="bodySm" color="textSecondary">
              PNG or JPG
            </AppText>
          </View>
        )}
      </Pressable>
    </View>
  );
}
