import {
	Button,
	FlatList,
	ListRenderItem,
	StyleSheet,
	Text,
	TouchableOpacity,
	View,
} from "react-native";
import BouncyCheckbox from "react-native-bouncy-checkbox";
import Colors from "../../constants/Colors";
import { useNavigation } from "expo-router";
import categories from "../../assets/data/filter.json";
import { Ionicons } from "@expo/vector-icons";
import { useEffect, useState } from "react";
import Animated, {
	useAnimatedStyle,
	useSharedValue,
	withTiming,
} from "react-native-reanimated";

interface Category {
	name: string;
	count: number;
	checked?: boolean;
}

const ItemBox = () => (
	<>
		<View style={styles.itemsContainer}>
			<TouchableOpacity style={styles.item}>
				<Ionicons name="arrow-down-outline" size={20} color={Colors.medium} />
				<Text style={{ flex: 1 }}>Sort</Text>
				<Ionicons name="chevron-forward" size={22} color={Colors.primary} />
			</TouchableOpacity>
			<TouchableOpacity style={styles.item}>
				<Ionicons name="fast-food-outline" size={20} color={Colors.medium} />
				<Text style={{ flex: 1 }}>Higien rating</Text>
				<Ionicons name="chevron-forward" size={22} color={Colors.primary} />
			</TouchableOpacity>
			<TouchableOpacity style={styles.item}>
				<Ionicons name="pricetag-outline" size={20} color={Colors.medium} />
				<Text style={{ flex: 1 }}>Offers</Text>
				<Ionicons name="chevron-forward" size={22} color={Colors.primary} />
			</TouchableOpacity>
			<TouchableOpacity style={styles.item}>
				<Ionicons name="nutrition-outline" size={20} color={Colors.medium} />
				<Text style={{ flex: 1 }}>Dietary</Text>
				<Ionicons name="chevron-forward" size={22} color={Colors.primary} />
			</TouchableOpacity>
		</View>
		<Text style={styles.header}>Categories</Text>
	</>
);

const Filter = () => {
	const navigate = useNavigation();
	const [items, setItems] = useState<Category[]>(categories);
	const [selected, setSelected] = useState<Category[]>([]);
	const flexWidth = useSharedValue(0);
	const scale = useSharedValue(0);

	useEffect(() => {
		const hasSelected = selected.length > 0;
		const selectedItems = items.filter(item => item.checked);
		const newSelected = selectedItems.length > 0;

		if (hasSelected !== newSelected) {
			flexWidth.value = withTiming(newSelected ? 150 : 0);
			scale.value = withTiming(newSelected ? 1 : 0);
		}

		setSelected(selectedItems);
	}, [items]);

	const handleClear = () => {
		const updatedItems = items.map((item, i) => ({
			...item,
			checked: false,
		}));
		setItems(updatedItems);
	};

	const animatedStyles = useAnimatedStyle(() => {
		return {
			width: flexWidth.value,
			opacity: flexWidth.value > 0 ? 1 : 0,
		};
	});

	const anumatedText = useAnimatedStyle(() => {
		return {
			transform: [{ scale: scale.value }],
		};
	});

	const renderItems: ListRenderItem<Category> = ({ item, index }) => (
		<View style={styles.row}>
			<Text style={styles.itemText}>
				{item.name} ({item.count})
			</Text>
			<View>
				<BouncyCheckbox
					size={25}
					useBuiltInState={false}
					fillColor={Colors.primary}
					unFillColor="#FFFFFF"
					iconStyle={{
						borderColor: Colors.primary,
						borderRadius: 4,
						borderWidth: 2,
					}}
					onPress={() => {
						const isChecked = items[index].checked;
						const updatedItems = items.map((item, i) =>
							i === index ? { ...item, checked: !isChecked } : item
						);
						setItems(updatedItems);
					}}
					innerIconStyle={{ borderColor: Colors.primary, borderRadius: 4 }}
					isChecked={items[index].checked}
				/>
			</View>
		</View>
	);

	return (
		<View style={styles.container}>
			<FlatList
				data={categories}
				renderItem={renderItems}
				ListHeaderComponent={<ItemBox />}
			/>
			<View style={{ height: 50 }}></View>
			<View style={styles.footer}>
				<View style={styles.btnContainer}>
					<Animated.View style={[animatedStyles, styles.outlineButton]}>
						<TouchableOpacity onPress={() => handleClear()}>
							<Animated.Text style={[anumatedText, styles.outlineButtonText]}>
								Clear All
							</Animated.Text>
						</TouchableOpacity>
					</Animated.View>
					<TouchableOpacity
						style={styles.fullButton}
						onPress={() => navigate.goBack()}
					>
						<Text style={styles.footerText}>Done</Text>
					</TouchableOpacity>
				</View>
			</View>
		</View>
	);
};

export default Filter;

const styles = StyleSheet.create({
	container: {
		backgroundColor: Colors.lightGrey,
		flex: 1,
		padding: 24,
	},
	footer: {
		position: "absolute",
		bottom: 0,
		left: 0,
		right: 0,
		backgroundColor: "#fff",
		padding: 10,
		elevation: 10,
		shadowColor: "#000",
		shadowOpacity: 0.1,
		shadowRadius: 10,
		shadowOffset: {
			width: 0,
			height: -10,
		},
	},
	fullButton: {
		backgroundColor: Colors.primary,
		padding: 16,
		alignItems: "center",
		borderRadius: 8,
		flex: 1,
	},
	footerText: {
		color: "#fff",
		fontWeight: "bold",
		fontSize: 16,
	},
	itemsContainer: {
		backgroundColor: "#fff",
		padding: 8,
		borderRadius: 8,
		marginBottom: 16,
	},
	header: {
		fontSize: 16,
		fontWeight: "bold",
		marginBottom: 16,
	},
	item: {
		flexDirection: "row",
		alignItems: "center",
		gap: 20,
		paddingVertical: 10,
		backgroundColor: "#fff",
		borderBottomWidth: 1,
		borderColor: Colors.grey,
	},
	itemText: {
		flex: 1,
	},
	row: {
		flexDirection: "row",
		alignItems: "center",
		padding: 10,
		backgroundColor: "#fff",
	},
	btnContainer: {
		flexDirection: "row",
		gap: 12,
		justifyContent: "center",
		height: 56,
	},

	outlineButton: {
		borderColor: Colors.primary,
		borderWidth: 0.5,
		alignItems: "center",
		justifyContent: "center",
		borderRadius: 8,
	},

	outlineButtonText: {
		color: Colors.primary,
		fontWeight: "bold",
		fontSize: 16,
	},
});
