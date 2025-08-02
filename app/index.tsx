// Page.js
import { StyleSheet, Text, View } from "react-native";
import React from "react";
import CustomHeader from "../components/CustomHeader";

const Page = () => {
	return (
		<View style={{ flex: 1 }}>
			<View style={styles.container}>
				<Text>Page Content</Text>
			</View>
		</View>
	);
};

export default Page;

const styles = StyleSheet.create({
	container: {
		flex: 1,
		padding: 16,
	},
});
