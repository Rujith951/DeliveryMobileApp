import {
	BottomSheetModal,
	BottomSheetView,
	BottomSheetModalProvider,
} from "@gorhom/bottom-sheet";
import CustomHeader from "../components/CustomHeader";
import { Stack } from "expo-router";

function RootLayoutNav() {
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
					}}
				/>
			</Stack>
		</BottomSheetModalProvider>
	);
}

export default RootLayoutNav;
