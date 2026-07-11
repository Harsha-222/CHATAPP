import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { Image, Text, TouchableOpacity, View } from "react-native";
import { RootStack } from "../../App";
import { useNavigation } from "@react-navigation/native";
import { useContext, useLayoutEffect, useState } from "react";
import { useTheme } from "../theme/ThemeProvider";
import { SafeAreaView } from "react-native-safe-area-context";
import { Feather } from "@expo/vector-icons";
import * as ImagePicker from 'expo-image-picker';
import { useUserProfile } from "../socket/UseUserProfile";
import { uploadProfileImage } from "../api/UserService";
import { AuthContext } from "../components/AuthProvider";

type ProfileScreenProps = NativeStackNavigationProp<RootStack, "ProfileScreen">;

export default function ProfileScreen() {

    const navigation = useNavigation<ProfileScreenProps>();

    const { applied } = useTheme();

    const userProfile = useUserProfile();

    useLayoutEffect(() => {

        navigation.setOptions({
            title: "My Profile",
            headerStyle: {
                backgroundColor: applied === "dark" ? "black" : "white",

            },
            headerTintColor: applied === "dark" ? "white" : "black"
        });

    }, [navigation]);

    const [image, setImage] = useState<string | null>(null);

    const auth = useContext(AuthContext);

    const pickImage = async () => {
        let result = await ImagePicker.launchImageLibraryAsync({
            mediaTypes: ["images"],
            allowsEditing: true,
            aspect: [4, 3],
            quality: 1
        });

        if (!result.canceled) {
            setImage(result.assets[0].uri);
            uploadProfileImage(String(auth ? auth.userId : 0), result.assets[0].uri)
        }
    };

    return (
        <SafeAreaView className="flex-1 items-center justify-center bg-white">
            <View className="flex-1 mt-2 w-full p-5">
                <View className="items-center">
                    {image ? (
                        <Image className="w-40 h-40 rounded-full border-2 border-gray-300" source={{ uri: image }} />
                    ) : (
                        <Image className="w-40 h-40 rounded-full border-2 border-gray-300" source={require("../../assets/avatar/avatar_1.png")} />
                    )}

                </View>
                <View>
                    <TouchableOpacity className="justify-center items-center h-12" onPress={() => {
                        pickImage();
                    }}>
                        <Text className="font-bold text-green-600 text-lg">Edit</Text>
                    </TouchableOpacity>
                </View>
                <View className="bg-white  justify-start flex-col gap-y-2 my-3">
                    <View className="flex-row items-center gap-x-3 ">
                        <Feather name="user" size={24} color="black" />
                        <Text className="font-bold text-lg">Name</Text>
                    </View>
                    <Text className="font-bold text-lg">Anjana Dilhara</Text>
                </View>
                <View className="bg-white justify-start flex-col gap-y-2 my-2">
                    <View className="flex-row items-center gap-x-3 ">
                        <Feather name="phone" size={24} color="black" />
                        <Text className="font-bold text-lg">Phone</Text>
                    </View>
                    <Text className="font-bold text-lg">+94 771234567</Text>
                </View>
            </View>
        </SafeAreaView>
    );
}