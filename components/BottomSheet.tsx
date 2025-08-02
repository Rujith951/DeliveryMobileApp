import { Button, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import React, { forwardRef, useCallback, useMemo } from "react";
import {
	BottomSheetBackdrop,
	BottomSheetModal,
	useBottomSheet,
	useBottomSheetModal,
} from "@gorhom/bottom-sheet";
import Colors from "../constants/Colors";
import { Link } from "expo-router";
import { Ionicons } from "@expo/vector-icons";

export type Ref = BottomSheetModal;

const BottomSheet = forwardRef<Ref>((props, ref) => {
	const snapPoints = useMemo(() => ["50%"], []);
	const renderBackdrop = useCallback(
		(props: any) => (
			<BottomSheetBackdrop
				appearsOnIndex={0}
				disappearsOnIndex={-1}
				{...props}
			/>
		),
		[]
	);
	const { dismiss } = useBottomSheetModal();

	return (
		<BottomSheetModal
			handleIndicatorStyle={{ display: "none" }}
			backgroundStyle={{ backgroundColor: Colors.lightGrey, borderRadius: 0 }}
			ref={ref}
			enablePanDownToClose={false}
			enableContentPanningGesture={false}
			enableHandlePanningGesture={false}
			snapPoints={snapPoints}
			backdropComponent={renderBackdrop}
		>
			<View style={styles.contentContainer}>
				<View style={styles.toggle}>
					<TouchableOpacity style={styles.toggleActive}>
						<Text style={styles.activeText}>Delivery</Text>
					</TouchableOpacity>
					<TouchableOpacity style={styles.toggleInActive}>
						<Text style={styles.inActiveText}>Pickup</Text>
					</TouchableOpacity>
				</View>
				<Text style={styles.subHeader}>Your Location</Text>
				<Link href="/" asChild>
					<TouchableOpacity>
						<View style={styles.item}>
							<Ionicons
								name="location-outline"
								size={20}
								color={Colors.medium}
							/>
							<Text style={{ flex: 1 }}>Current Location</Text>
							<Ionicons
								name="chevron-forward"
								size={20}
								color={Colors.primary}
							/>
						</View>
					</TouchableOpacity>
				</Link>
				<Text style={styles.subHeader}>Arrival Time</Text>
				<Link href="/" asChild>
					<TouchableOpacity>
						<View style={styles.item}>
							<Ionicons
								name="stopwatch-outline"
								size={20}
								color={Colors.medium}
							/>
							<Text style={{ flex: 1 }}>Now</Text>
							<Ionicons
								name="chevron-forward"
								size={20}
								color={Colors.primary}
							/>
						</View>
					</TouchableOpacity>
				</Link>
				<TouchableOpacity style={styles.button} onPress={() => dismiss()}>
					{/* <Button title="Dismss"/> */}
					<Text style={styles.buttonText}>Confrim</Text>
				</TouchableOpacity>
			</View>
		</BottomSheetModal>
	);
});

export default BottomSheet;

const styles = StyleSheet.create({
	contentContainer: {
		flex: 1,
	},
	toggle: {
		flexDirection: "row",
		justifyContent: "center",
		gap: 10,
		marginBottom: 32,
	},
	toggleActive: {
		backgroundColor: Colors.primary,
		padding: 8,
		borderRadius: 32,
		paddingHorizontal: 30,
	},
	toggleInActive: {
		padding: 8,
		borderRadius: 32,
		paddingHorizontal: 30,
	},
	activeText: {
		color: "#fff",
		fontWeight: "700",
	},
	inActiveText: {
		color: Colors.primary,
		fontWeight: "700",
	},
	button: {
		backgroundColor: Colors.primary,
		padding: 16,
		borderRadius: 4,
		margin: 20,
	},
	buttonText: {
		color: "#fff",
		fontWeight: "bold",
	},
	subHeader: {
		fontSize: 16,
		fontWeight: "600",
		margin: 16,
	},
	item: {
		flexDirection: "row",
		alignItems: "center",
		gap: 8,
		padding: 16,
		backgroundColor: "#fff",
		borderWidth: 1,
		borderColor: Colors.grey,
	},
});
