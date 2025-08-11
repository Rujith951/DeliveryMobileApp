import { BottomSheetModalProvider } from "@gorhom/bottom-sheet";
import CustomHeader from "../components/CustomHeader";
import { Stack, useNavigation } from "expo-router";
import Colors from "../constants/Colors";
import { TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";

function RootLayoutNav() {
	const navigate = useNavigation();
	return (
		<BottomSheetModalProvider>
			<Stack>
				<Stack.Screen
					name="index"
					options={{
						header: () => <CustomHeader />,
					}}
				/>
				<Stack.Screen
					name="(modal)/filter"
					options={{
						presentation: "modal",
						title: "Filter",
						animation: "slide_from_bottom",
						headerShadowVisible: false,
						headerTitleAlign: "center",
						headerStyle: {
							backgroundColor: Colors.lightGrey,
						},
						headerLeft: () => (
							<TouchableOpacity onPress={() => navigate.goBack()}>
								<Ionicons
									name="close-outline"
									size={28}
									color={Colors.primary}
								/>
							</TouchableOpacity>
						),
					}}
				/>
			</Stack>
		</BottomSheetModalProvider>
	);
}

export default RootLayoutNav;
