import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import React, { useRef } from "react";
import { Ionicons } from "@expo/vector-icons";
import Colors from "../constants/Colors";
import { Link } from "expo-router";
import { TextInput } from "react-native-gesture-handler";
import BottomSheet from "./BottomSheet";
import { BottomSheetModal } from "@gorhom/bottom-sheet";

const SearchBar = () => (
	<View style={styles.searchContainer}>
		<View style={styles.searchSection}>
			<View style={styles.searchField}>
				<Ionicons
					style={styles.searchIcon}
					name="search-outline"
					size={20}
					color={Colors.mediumDark}
				/>
				<TextInput
					style={styles.input}
					placeholder="Restaurants, groceries, dishes"
				/>
			</View>
			<Link href={"/(modal)/filter"} asChild>
				<TouchableOpacity style={styles.optionButton}>
					<Ionicons name="options-outline" size={20} color={Colors.primary} />
				</TouchableOpacity>
			</Link>
		</View>
	</View>
);

const CustomHeader = () => {
	const bottomSheetRef = useRef<BottomSheetModal>(null);
	const openModel = () => {
		console.log(bottomSheetRef);
		bottomSheetRef.current?.present();
	};

	return (
		<SafeAreaView style={styles.safeArea}>
			<BottomSheet ref={bottomSheetRef} />
			<View style={styles.container}>
				<TouchableOpacity onPress={openModel}>
					<Image
						style={styles.bike}
						source={require("../assets/images/bike.png")}
					/>
				</TouchableOpacity>
				<TouchableOpacity style={styles.titleContainer} onPress={openModel}>
					<Text style={styles.title}>Delivery Now</Text>
					<View style={styles.locationName}>
						<Text style={styles.subTitle}>London</Text>
						<Ionicons
							name="chevron-down-outline"
							size={20}
							color={Colors.primary}
						/>
					</View>
				</TouchableOpacity>
				<TouchableOpacity style={styles.profileButton}>
					<Ionicons name="person-outline" size={20} color={Colors.primary} />
				</TouchableOpacity>
			</View>
			<SearchBar />
		</SafeAreaView>
	);
};

export default CustomHeader;

const styles = StyleSheet.create({
	safeArea: {
		backgroundColor: "#fff",
	},
	container: {
		backgroundColor: "#fff",
		height: 60,
		flexDirection: "row",
		alignItems: "center",
		justifyContent: "space-between",
		paddingHorizontal: 20,
		gap: 20,
	},
	bike: {
		height: 30,
		width: 30,
	},
	profileButton: {
		backgroundColor: Colors.lightGrey,
		padding: 10,
		borderRadius: 50,
	},
	titleContainer: {
		flex: 1,
	},
	title: {
		fontSize: 14,
		color: Colors.medium,
	},
	locationName: { flexDirection: "row", alignItems: "center" },
	subTitle: {
		fontSize: 18,
		fontWeight: "bold",
	},

	searchContainer: {
		height: 60,
	},
	searchSection: {
		height: "100%",
		display: "flex",
		flexDirection: "row",
		alignItems: "center",
		paddingHorizontal: 20,
	},
	searchField: {
		flexDirection: "row",
		alignItems: "center",
		flex: 1,
		backgroundColor: Colors.lightGrey,
		borderRadius: 20,
	},
	input: {
		padding: 10,
		color: Colors.mediumDark,
	},
	optionButton: {
		padding: 10,
	},
	searchIcon: {
		paddingLeft: 10,
	},
});
