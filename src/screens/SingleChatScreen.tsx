import { useNavigation, useRoute } from "@react-navigation/native";
import { NativeStackNavigationProp, NativeStackScreenProps } from "@react-navigation/native-stack";
import { FlatList, Image, KeyboardAvoidingView, Platform, StatusBar, Text, TextInput, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { RootStack } from "../../App";
import { useLayoutEffect, useState } from "react";
import { Ionicons } from "@expo/vector-icons";
import { useSingleChat } from "../socket/useSingleChat";
import { Chat } from "../socket/chat";
import { formatChatTime } from "../util/DateFormatter";
import { useSendChat } from "../socket/UseSendChat";

type SingleChatScreenProps = NativeStackScreenProps<RootStack, "SingleChatScreen">

export default function SingleChatScreen({ route, navigation }: SingleChatScreenProps) {

    const { chatId, friendName, lastSeenTime, profileImage } = route.params;

    const singleChat = useSingleChat(chatId); //chatId == friendId

    const messages = singleChat.messages;

    const friend = singleChat.friend;

    const [input, setInput] = useState("");

    const sendMessage = useSendChat();

    useLayoutEffect(() => {
        navigation.setOptions({
            title: "",
            headerLeft: () =>
                <View className="flex-row items-center gap-2">

                    <TouchableOpacity className="flex-row items-center gap-2" onPress={() => {
                        navigation.navigate("HomeScreen");
                    }}>
                        <Ionicons name="arrow-back-sharp" size={24} color="black" />
                    </TouchableOpacity>

                    <TouchableOpacity className="h-14 w-14 rounded-full border-1 border-geay-300 justify-center items-center bg-gray-300">
                            <Image source={{ uri: profileImage }} className="h-14 w-14 rounded-full" />
                    </TouchableOpacity>
                    
                    <View className="space-y-2">
                        <Text className="font-bold text-xl">{friend?friend.firstName + " " + friend.lastName: friendName}</Text>
                        <Text className="italic text-m font-bold text-gray-500">{friend?.status === "ONLINE" ? "Online" : `Last Seen at ${formatChatTime(friend?.updatedAt ?? "")}`}</Text>
                    </View>
                </View>,
            headerRight: () =>
                <TouchableOpacity>
                    <Ionicons name="ellipsis-vertical" size={24} color="black" />
                </TouchableOpacity>,
        })
    }, [navigation, friend]);

    const renderItem = ({ item }: { item: Chat }) => {

        const isMe = item.from.id !== chatId;  //chatId == friendId

        return (
            <View className={`my-1 px-3 py-2 max-w-[75%] ${isMe ? `self-end bg-green-800 rounded-tl-xl rounded-bl-xl rounded-br-xl` : `self-start bg-gray-600 rounded-tr-xl rounded-bl-xl rounded-br-xl`
                }`}>

                <Text className={`text-white text-base`}>{item.message}</Text>

                <View className="flex-row justify-end items-center mt-1">

                    <Text className={`text-gray-800 font-bold text-sm me-2`}>{formatChatTime(item.createdAt)}</Text>
                    {isMe && <Ionicons name={item.status === "READ" ? "checkmark-done-sharp" : item.status === "DELIVERED" ? "checkmark-done-sharp" : "checkmark"} size={16} color={item.status === "READ" ? "#0284c7" : "#9ca3af"} />}
                </View>

            </View>
        );
    };

    const handleSendChat = () => {
        if (!input.trim()) {
            return;
        }
        sendMessage(chatId, input);
        setInput("");
    }

    return (
        <SafeAreaView className="flex-1 bg-white" edges={['right', 'left', 'bottom']}>
            <StatusBar hidden={false} />
            <KeyboardAvoidingView className="flex-1" behavior={Platform.OS === "android" ? "padding" : "height"} >

                <FlatList data={messages} renderItem={renderItem} className="px-3 flex-1" contentContainerStyle={{ paddingBottom: 60 }} keyExtractor={(_, index) => index.toString()} inverted />

                <View className="flex-row items-end p-2 bg-white">

                    <TextInput value={input} onChangeText={(text) => setInput(text)} multiline placeholder="Type a Message" className="flex-1 min-h-14 h-auto max-h-32 px-5 py-2 bg-gray-200 rounded-3xl text-base" />

                    <TouchableOpacity className="bg-green-600 w-14 h-14 items-center justify-center rounded-full" onPress={handleSendChat}>
                        <Ionicons name="send" size={24} color="white" />
                    </TouchableOpacity>

                </View>

            </KeyboardAvoidingView>
        </SafeAreaView>
    );
}