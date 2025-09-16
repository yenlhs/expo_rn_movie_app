import { icons } from "@/constants/icons";
import React from "react";
import { Image, TextInput, View } from "react-native";

type SearchBarProps = {
	onPress?: () => void;
	placeholder: string;
	onChangeText?: (text: string) => void;
	value?: string;
};

const SearchBar = ({
	onPress,
	placeholder,
	onChangeText,
	value,
}: SearchBarProps) => {
	return (
		<View className="flex flex-row items-center bg-dark-200 rounded-full px-5 py-4">
			<Image
				source={icons.search}
				className="size-5"
				resizeMode="contain"
				tintColor="#AB8BFF"
			/>
			<TextInput
				placeholder={placeholder}
				className="flex-1 ml-2 text-white text-base font-medium"
				placeholderTextColor="#A8B5DB"
				returnKeyType="search"
				onPress={onPress}
				onChangeText={onChangeText}
				value={value}
			/>
		</View>
	);
};

export default SearchBar;
